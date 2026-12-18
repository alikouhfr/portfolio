#!/usr/bin/env python3
"""Build the GeoSphere-derived 3D globe (GLB), static SVG fallbacks and the
featured-country facts for the portfolio's 3D moment.

Source data: the GeoSphere project's country dataset (REST Countries baked
facts + Natural Earth boundaries). Run from the repo root:

    python3 scripts/build-geo.py --geo /path/to/geosphere/public/data/countries.geo.json \
        --baked /path/to/geosphere/src/assets/data/countries.baked.json
"""
import argparse
import json
import math
import struct
from pathlib import Path

FEATURED = ['IRN', 'DEU', 'JPN', 'BRA', 'ZAF']

LOCALIZED = {
    'IRN': {'de': ('Iran', 'Teheran', 'Asien'), 'fa': ('ایران', 'تهران', 'آسیا')},
    'DEU': {'de': ('Deutschland', 'Berlin', 'Europa'), 'fa': ('آلمان', 'برلین', 'اروپا')},
    'JPN': {'de': ('Japan', 'Tokio', 'Asien'), 'fa': ('ژاپن', 'توکیو', 'آسیا')},
    'BRA': {'de': ('Brasilien', 'Brasília', 'Amerika'), 'fa': ('برزیل', 'برازیلیا', 'قاره آمریکا')},
    'ZAF': {'de': ('Südafrika', 'Pretoria', 'Afrika'), 'fa': ('آفریقای جنوبی', 'پرتوریا', 'آفریقا')},
}
REGION = {'en': {'Africa': 'Africa', 'Americas': 'Americas', 'Asia': 'Asia', 'Europe': 'Europe', 'Oceania': 'Oceania'}}


def rdp(points, tol):
    if len(points) < 3:
        return points
    keep = [False] * len(points)
    keep[0] = keep[-1] = True
    stack = [(0, len(points) - 1)]
    while stack:
        a, b = stack.pop()
        if b <= a + 1:
            continue
        ax, ay = points[a]
        bx, by = points[b]
        dx, dy = bx - ax, by - ay
        norm = math.hypot(dx, dy)
        far, idx = -1.0, -1
        for i in range(a + 1, b):
            px, py = points[i]
            if norm == 0:
                d = math.hypot(px - ax, py - ay)
            else:
                d = abs(dy * px - dx * py + bx * ay - by * ax) / norm
            if d > far:
                far, idx = d, i
        if far > tol:
            keep[idx] = True
            stack.append((a, idx))
            stack.append((idx, b))
    return [p for p, k in zip(points, keep) if k]


def rings_of(geom):
    if geom['type'] == 'Polygon':
        polys = [geom['coordinates']]
    else:
        polys = geom['coordinates']
    return [[(float(x), float(y)) for x, y in poly[0]] for poly in polys]


def ring_area(ring):
    s = 0.0
    for i in range(len(ring) - 1):
        s += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1]
    return abs(s) / 2


def lonlat_to_xyz(lon, lat, radius=1.0):
    lam, phi = math.radians(lon), math.radians(lat)
    return (radius * math.cos(phi) * math.sin(lam), radius * math.sin(phi), radius * math.cos(phi) * math.cos(lam))


def segments_from_rings(rings, radius):
    verts = []
    for ring in rings:
        for i in range(len(ring) - 1):
            (x1, y1), (x2, y2) = ring[i], ring[i + 1]
            if abs(x2 - x1) > 180:  # dateline jump: skip the wrap segment
                continue
            verts.extend(lonlat_to_xyz(x1, y1, radius))
            verts.extend(lonlat_to_xyz(x2, y2, radius))
    return verts


def simplify_rings(rings, tol, min_area, min_span):
    out = []
    for ring in rings:
        span = max(max(p[0] for p in ring) - min(p[0] for p in ring), max(p[1] for p in ring) - min(p[1] for p in ring))
        if ring_area(ring) < min_area or span < min_span:
            continue
        simp = rdp(ring, tol)
        if len(simp) >= 4:
            out.append(simp)
    return out


def graticule_segments(radius, step=30):
    verts = []
    lat = -60
    while lat <= 60:
        ring = [(lon, lat) for lon in range(-180, 181, 4)]
        verts.extend(segments_from_rings([ring], radius))
        lat += step
    for lon in range(-180, 180, step):
        ring = [(lon, lat) for lat in range(-84, 85, 4)]
        verts.extend(segments_from_rings([ring], radius))
    return verts


def sphere_mesh(radius, rings=28, sectors=44):
    pos, idx = [], []
    for r in range(rings + 1):
        phi = math.pi * r / rings
        for s in range(sectors + 1):
            theta = 2 * math.pi * s / sectors
            pos.extend((radius * math.sin(phi) * math.cos(theta), radius * math.cos(phi), radius * math.sin(phi) * math.sin(theta)))
    for r in range(rings):
        for s in range(sectors):
            a = r * (sectors + 1) + s
            b = a + sectors + 1
            idx.extend((a, b, a + 1, b, b + 1, a + 1))
    return pos, idx


def centroid_of(rings):
    # mean direction of the largest ring on the unit sphere
    big = max(rings, key=ring_area)
    cx = cy = cz = 0.0
    for lon, lat in big[:-1]:
        x, y, z = lonlat_to_xyz(lon, lat)
        cx, cy, cz = cx + x, cy + y, cz + z
    n = math.sqrt(cx * cx + cy * cy + cz * cz) or 1
    lat = math.degrees(math.asin(cy / n))
    lon = math.degrees(math.atan2(cx, cz))
    return [round(lon, 2), round(lat, 2)]


def equirect(lon, lat, w=1000, h=500):
    return ((lon + 180) / 360 * w, (90 - lat) / 180 * h)


def path_d(rings, proj, close=True, precision=1):
    parts = []
    for ring in rings:
        started = False
        seg = []
        for i, (lon, lat) in enumerate(ring):
            if i and abs(ring[i][0] - ring[i - 1][0]) > 180:
                if seg:
                    parts.append('M' + 'L'.join(seg))
                seg, started = [], False
            x, y = proj(lon, lat)
            seg.append(f'{x:.{precision}f} {y:.{precision}f}')
            if not started:
                started = True
        if seg:
            parts.append('M' + 'L'.join(seg) + ('Z' if close else ''))
    return ''.join(parts)


def ortho_proj(lon0=32.0, lat0=20.0, cx=300, cy=300, r=286):
    l0, p0 = math.radians(lon0), math.radians(lat0)

    def proj(lon, lat):
        l, p = math.radians(lon), math.radians(lat)
        cosc = math.sin(p0) * math.sin(p) + math.cos(p0) * math.cos(p) * math.cos(l - l0)
        x = math.cos(p) * math.sin(l - l0)
        y = math.cos(p0) * math.sin(p) - math.sin(p0) * math.cos(p) * math.cos(l - l0)
        if cosc < -0.02:
            return (None, None)
        return (cx + r * x, cy - r * y)

    return proj


def path_d_ortho(rings, proj, precision=1):
    out = []
    for ring in rings:
        seg = []
        for i, (lon, lat) in enumerate(ring):
            if i and abs(ring[i][0] - ring[i - 1][0]) > 180:
                if len(seg) > 1:
                    out.append('M' + 'L'.join(seg))
                seg = []
            x, y = proj(lon, lat)
            if x is None:
                if len(seg) > 1:
                    out.append('M' + 'L'.join(seg))
                seg = []
            else:
                seg.append(f'{x:.{precision}f} {y:.{precision}f}')
        if len(seg) > 1:
            out.append('M' + 'L'.join(seg))
    return ''.join(out)


def build_glb(parts, path):
    """parts: list of {name, verts (flat xyz), indices?, material}"""
    materials = [
        {'name': 'globe', 'pbrMetallicRoughness': {'baseColorFactor': [0.078, 0.145, 0.267, 1.0], 'metallicFactor': 0, 'roughnessFactor': 1}, 'extensions': {'KHR_materials_unlit': {}}},
        {'name': 'world', 'pbrMetallicRoughness': {'baseColorFactor': [0.435, 0.553, 0.827, 1.0], 'metallicFactor': 0, 'roughnessFactor': 1}, 'extensions': {'KHR_materials_unlit': {}}},
        {'name': 'graticule', 'pbrMetallicRoughness': {'baseColorFactor': [0.137, 0.212, 0.373, 1.0], 'metallicFactor': 0, 'roughnessFactor': 1}, 'extensions': {'KHR_materials_unlit': {}}},
        {'name': 'highlight', 'pbrMetallicRoughness': {'baseColorFactor': [0.949, 0.69, 0.29, 1.0], 'metallicFactor': 0, 'roughnessFactor': 1}, 'extensions': {'KHR_materials_unlit': {}}},
    ]
    mat_index = {'globe': 0, 'world': 1, 'graticule': 2, 'highlight': 3}

    bin_parts = []
    buffer_views, accessors, meshes, nodes = [], [], [], []
    offset = 0

    def add_view(raw, target):
        nonlocal offset
        pad = (-len(raw)) % 4
        raw = raw + b'\x00' * pad
        buffer_views.append({'buffer': 0, 'byteOffset': offset, 'byteLength': len(raw) - pad, 'target': target})
        offset += len(raw)
        bin_parts.append(raw)
        return len(buffer_views) - 1

    for part in parts:
        verts = part['verts']
        count = len(verts) // 3
        raw = struct.pack(f'<{len(verts)}f', *verts)
        view = add_view(raw, 34962)
        mn = [min(verts[i::3]) for i in range(3)]
        mx = [max(verts[i::3]) for i in range(3)]
        acc = {'bufferView': view, 'componentType': 5126, 'count': count, 'type': 'VEC3', 'min': mn, 'max': mx}
        accessors.append(acc)
        primitive = {'attributes': {'POSITION': len(accessors) - 1}, 'material': mat_index[part['material']]}
        if part.get('indices'):
            idx = part['indices']
            raw_i = struct.pack(f'<{len(idx)}H', *idx) if count < 65535 else struct.pack(f'<{len(idx)}I', *idx)
            iv = add_view(raw_i, 34963)
            accessors.append({'bufferView': iv, 'componentType': 5123 if count < 65535 else 5125, 'count': len(idx), 'type': 'SCALAR'})
            primitive['indices'] = len(accessors) - 1
            primitive['mode'] = 4
        else:
            primitive['mode'] = 1
        meshes.append({'name': part['name'], 'primitives': [primitive]})
        nodes.append({'name': part['name'], 'mesh': len(meshes) - 1})

    blob = b''.join(bin_parts)
    gltf = {
        'asset': {'version': '2.0', 'generator': 'portfolio/build-geo.py'},
        'extensionsUsed': ['KHR_materials_unlit'],
        'scene': 0,
        'scenes': [{'name': 'GeoSphere', 'nodes': list(range(len(nodes)))}],
        'nodes': nodes,
        'meshes': meshes,
        'materials': materials,
        'accessors': accessors,
        'bufferViews': buffer_views,
        'buffers': [{'byteLength': len(blob)}],
    }
    json_blob = json.dumps(gltf, separators=(',', ':')).encode('utf-8')
    json_blob += b' ' * ((-len(json_blob)) % 4)
    total = 12 + 8 + len(json_blob) + 8 + len(blob)
    with open(path, 'wb') as fh:
        fh.write(struct.pack('<4sII', b'glTF', 2, total))
        fh.write(struct.pack('<I4s', len(json_blob), b'JSON'))
        fh.write(json_blob)
        fh.write(struct.pack('<I4s', len(blob), b'BIN\x00'))
        fh.write(blob)
    return total


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--geo', required=True)
    ap.add_argument('--baked', required=True)
    ap.add_argument('--root', default='.')
    args = ap.parse_args()
    root = Path(args.root)
    geo = json.loads(Path(args.geo).read_text())
    baked = {c['cca3']: c for c in json.loads(Path(args.baked).read_text())}
    feats = {f['properties']['cca3']: f for f in geo['features']}
    missing = [c for c in FEATURED if c not in feats]
    if missing:
        raise SystemExit(f'featured countries missing from boundaries: {missing}')

    # --- world boundaries: simplify, drop speck islands ---
    world_rings = []
    for f in geo['features']:
        if f['properties']['cca3'] in FEATURED:
            continue
        world_rings.extend(simplify_rings(rings_of(f['geometry']), tol=0.42, min_area=0.55, min_span=1.1))
    world_verts = segments_from_rings(world_rings, 1.002)

    # --- featured outlines: lighter simplification, kept at full fidelity ---
    hi_parts = []
    featured_out = {}
    for code in FEATURED:
        rings = simplify_rings(rings_of(feats[code]['geometry']), tol=0.1, min_area=0.12, min_span=0.35)
        hi_parts.append({'name': f'hi-{code}', 'verts': segments_from_rings(rings, 1.006), 'material': 'highlight'})
        featured_out[code] = rings

    gratic = graticule_segments(0.998)
    s_pos, s_idx = sphere_mesh(0.99)

    parts = [
        {'name': 'sphere', 'verts': s_pos, 'indices': s_idx, 'material': 'globe'},
        {'name': 'graticule', 'verts': gratic, 'material': 'graticule'},
        {'name': 'world', 'verts': world_verts, 'material': 'world'},
        *hi_parts,
    ]
    models = root / 'public' / 'models'
    models.mkdir(parents=True, exist_ok=True)
    glb_size = build_glb(parts, models / 'globe.glb')

    # --- static SVG fallbacks ---
    geo_dir = root / 'public' / 'geo'
    geo_dir.mkdir(parents=True, exist_ok=True)
    all_rings = world_rings + [r for rs in featured_out.values() for r in rs]

    proj2d = lambda lon, lat: equirect(lon, lat)
    map_d = path_d(all_rings, proj2d, close=False, precision=1)
    graticule_2d = []
    for lat in range(-60, 61, 30):
        graticule_2d.append(f'M{equirect(-180, lat)[0]:.0f} {equirect(-180, lat)[1]:.0f}H{equirect(180, lat)[0]:.0f}')
    for lon in range(-180, 181, 30):
        graticule_2d.append(f'M{equirect(lon, -84)[0]:.0f} {equirect(lon, -84)[1]:.0f}V{equirect(lon, 84)[1]:.0f}')
    world_svg = (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" role="img" aria-label="World map, country boundaries">'
        '<rect width="1000" height="500" fill="#0f1c31"/>'
        f'<path d="{"".join(graticule_2d)}" fill="none" stroke="#22365a" stroke-width="1"/>'
        f'<path d="{map_d}" fill="none" stroke="#5d7eb9" stroke-width="1.1" stroke-linejoin="round"/>'
        '</svg>'
    )
    (geo_dir / 'world-2d.svg').write_text(world_svg)

    ortho = ortho_proj()
    still_d = path_d_ortho(all_rings, ortho, precision=1)
    circle = ''.join(
        f'M{300 + 286 * math.cos(math.radians(a)):.1f} {300 + 286 * math.sin(math.radians(a)):.1f}'
        for a in range(0, 361, 4)
    )
    still_gratic = []
    for lat in range(-60, 61, 30):
        still_gratic.append(path_d_ortho([[(lon, lat) for lon in range(-180, 181, 4)]], ortho))
    for lon in range(-180, 180, 30):
        still_gratic.append(path_d_ortho([[(lon, lat) for lat in range(-84, 85, 4)]], ortho))
    still_svg = (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" role="img" aria-label="Orthographic view of the globe, country boundaries">'
        '<defs><clipPath id="disc"><path d="M' + circle + 'Z"/></clipPath></defs>'
        '<rect width="600" height="600" fill="none"/>'
        '<g clip-path="url(#disc)">'
        '<path d="M' + circle + 'Z" fill="#0f1c31"/>'
        f'<path d="{"".join(still_gratic)}" fill="none" stroke="#22365a" stroke-width="1"/>'
        f'<path d="{still_d}" fill="none" stroke="#5d7eb9" stroke-width="1.2" stroke-linejoin="round"/>'
        '</g>'
        '<path d="M' + circle + 'Z" fill="none" stroke="#3d5785" stroke-width="1.5"/>'
        '</svg>'
    )
    (geo_dir / 'globe-still.svg').write_text(still_svg)

    # --- featured facts + 2D highlight paths ---
    content_geo = root / 'content' / 'geo'
    content_geo.mkdir(parents=True, exist_ok=True)
    highlights, facts = {}, []
    for code in FEATURED:
        b = baked[code]
        rings = featured_out[code]
        hi_d = path_d(rings, proj2d, close=True, precision=1)
        centroid = centroid_of(rings)
        highlights[code] = {'d': hi_d, 'centroid': centroid}
        loc = LOCALIZED[code]
        facts.append({
            'code': code,
            'name': {'en': b['name'], 'de': loc['de'][0], 'fa': loc['fa'][0]},
            'capital': {'en': b['capital'][0], 'de': loc['de'][1], 'fa': loc['fa'][1]},
            'region': {'en': REGION['en'].get(b['region'], b['region']), 'de': loc['de'][2], 'fa': loc['fa'][2]},
            'population': b['population'],
            'area': b['area'],
            'borders': len(b.get('borders', [])),
            'centroid': centroid,
        })
    (content_geo / 'highlights.json').write_text(json.dumps(highlights, ensure_ascii=False, separators=(',', ':')) + '\n')
    (content_geo / 'featured.json').write_text(json.dumps({
        'source': 'GeoSphere country dataset (REST Countries v5 facts, Natural Earth boundaries)',
        'countries': facts,
    }, ensure_ascii=False, indent=2) + '\n')

    print(json.dumps({
        'glb': {'bytes': glb_size, 'world_segments': len(world_verts) // 6, 'rings': len(world_rings)},
        'world_2d_svg': len(world_svg),
        'globe_still_svg': len(still_svg),
        'highlights_bytes': sum(len(v['d']) for v in highlights.values()),
        'featured': [c for c in facts[0]['name'].keys()],
    }, indent=2))


if __name__ == '__main__':
    main()
