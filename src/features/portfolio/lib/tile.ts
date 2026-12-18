import * as THREE from 'three'

export type TileOptions = {
  reducedMotion: boolean
}

export type TileHandle = {
  rotateBy: (deltaYaw: number, deltaPitch: number) => void
  dispose: () => void
}

const PITCH_LIMIT = 1.05
const CAMERA_DISTANCE = 5.9
const AUTO_SPIN = 0.16
const OUTER = 1
const INNER = 0.7654

const clamp = (value: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, value))

const polygonShape = (points: Array<[number, number]>): THREE.Shape => {
  const shape = new THREE.Shape()
  points.forEach(([x, y], index) => {
    if (index === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  })
  shape.closePath()
  return shape
}

const starPoints = (): Array<[number, number]> =>
  Array.from({ length: 16 }, (_, k) => {
    const radius = k % 2 === 0 ? OUTER : INNER
    const angle = (k * Math.PI) / 8
    return [Math.cos(angle) * radius, Math.sin(angle) * radius]
  })

const octagonPoints = (radius: number): Array<[number, number]> =>
  Array.from({ length: 8 }, (_, k) => {
    const angle = Math.PI / 8 + (k * Math.PI) / 4
    return [Math.cos(angle) * radius, Math.sin(angle) * radius]
  })

const reliefGeometry = (
  points: Array<[number, number]>,
  depth: number,
  bevel: number,
): THREE.ExtrudeGeometry => {
  const geometry = new THREE.ExtrudeGeometry(polygonShape(points), {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 1,
  })
  geometry.translate(0, 0, -depth / 2)
  return geometry
}

/** Extruded girih rosette: octagonal plate, sixteen-point star relief, saffron inlay. */
export const mountTile = async (
  canvas: HTMLCanvasElement,
  options: TileOptions,
): Promise<TileHandle> => {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'low-power',
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
  renderer.outputColorSpace = THREE.SRGBColorSpace

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 40)
  camera.position.set(0, 0.25, CAMERA_DISTANCE)
  camera.lookAt(0, 0, 0)

  const rig = new THREE.Group()
  rig.position.y = -0.12
  const spin = new THREE.Group()
  rig.add(spin)
  scene.add(rig)

  const geometries = [
    reliefGeometry(octagonPoints(1.04), 0.18, 0),
    reliefGeometry(starPoints(), 0.3, 0.07),
    reliefGeometry(octagonPoints(INNER * 0.42), 0.16, 0.04),
  ]
  const materials = [
    new THREE.MeshStandardMaterial({ color: 0x29456f, roughness: 0.58, metalness: 0 }),
    new THREE.MeshStandardMaterial({ color: 0x315aaf, roughness: 0.46, metalness: 0 }),
    new THREE.MeshStandardMaterial({
      color: 0xf0ae45,
      roughness: 0.42,
      metalness: 0,
      emissive: 0x35240a,
    }),
  ]
  const zPositions = [-0.06, 0.12, 0.33]
  geometries.forEach((geometry, index) => {
    const mesh = new THREE.Mesh(geometry, materials[index])
    mesh.position.z = zPositions[index]
    spin.add(mesh)
  })

  const hemisphere = new THREE.HemisphereLight(0xfff3dd, 0x4a5a78, 2.8)
  scene.add(hemisphere)
  const key = new THREE.DirectionalLight(0xfff0d0, 1.7)
  key.position.set(-3.2, 3.6, 4.4)
  scene.add(key)
  const rim = new THREE.DirectionalLight(0x8fa9ee, 1.3)
  rim.position.set(3.4, -2.2, -3.2)
  scene.add(rim)
  const fill = new THREE.DirectionalLight(0xdce6ff, 1.8)
  fill.position.set(-2.6, -2.2, 5)
  scene.add(fill)

  const current = { yaw: 0.55, pitch: -0.26 }
  const target = { yaw: 0.55, pitch: -0.26 }
  const velocity = { yaw: 0, pitch: 0 }
  let dragging = false
  let raf = 0
  let lastTime = 0
  let disposed = false
  let visible = false

  const apply = (): void => {
    rig.rotation.x = current.pitch
    spin.rotation.y = current.yaw
  }

  const render = (): void => renderer.render(scene, camera)

  const frame = (now: number): void => {
    raf = 0
    if (disposed || !visible) return
    const dt = Math.min((now - lastTime) / 1000, 0.05)
    lastTime = now

    if (options.reducedMotion) {
      current.yaw = target.yaw
      current.pitch = target.pitch
    } else {
      if (!dragging) {
        target.yaw += AUTO_SPIN * dt
        velocity.yaw *= 0.92
        velocity.pitch *= 0.92
        target.yaw += velocity.yaw * dt * 6
        target.pitch = clamp(target.pitch + velocity.pitch * dt * 6, -PITCH_LIMIT, PITCH_LIMIT)
      }
      const ease = 1 - Math.exp(-dt * 7)
      current.yaw += (target.yaw - current.yaw) * ease
      current.pitch += (target.pitch - current.pitch) * ease
    }

    apply()
    render()
    raf = requestAnimationFrame(frame)
  }

  const start = (): void => {
    if (raf || disposed) return
    lastTime = performance.now()
    raf = requestAnimationFrame(frame)
  }

  const stop = (): void => {
    if (raf) cancelAnimationFrame(raf)
    raf = 0
  }

  const resize = (): void => {
    const parent = canvas.parentElement
    if (!parent) return
    const width = Math.max(parent.clientWidth, 1)
    const height = Math.max(parent.clientHeight, 1)
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.position.set(0, 0.25, CAMERA_DISTANCE / Math.min(1, camera.aspect))
    camera.updateProjectionMatrix()
    render()
  }

  const resizeObserver = new ResizeObserver(resize)
  if (canvas.parentElement) resizeObserver.observe(canvas.parentElement)

  const visibility = new IntersectionObserver(
    (entries) => {
      visible = entries.some((entry) => entry.isIntersecting)
      if (visible) start()
      else stop()
    },
    { rootMargin: '120px 0px' },
  )
  visibility.observe(canvas)

  const pointers = new Map<number, { x: number; y: number }>()

  const onPointerDown = (event: PointerEvent): void => {
    canvas.setPointerCapture(event.pointerId)
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    if (pointers.size === 1) {
      dragging = true
      canvas.dataset.dragging = 'true'
      velocity.yaw = 0
      velocity.pitch = 0
    }
  }

  const onPointerMove = (event: PointerEvent): void => {
    const last = pointers.get(event.pointerId)
    if (!last) return
    const dx = event.clientX - last.x
    const dy = event.clientY - last.y
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    if (pointers.size > 1) return

    target.yaw += dx * 0.0085
    target.pitch = clamp(target.pitch + dy * 0.0065, -PITCH_LIMIT, PITCH_LIMIT)
    velocity.yaw = dx * 0.0085
    velocity.pitch = dy * 0.0065

    if (options.reducedMotion) {
      current.yaw = target.yaw
      current.pitch = target.pitch
      apply()
      render()
    }
  }

  const onPointerUp = (event: PointerEvent): void => {
    pointers.delete(event.pointerId)
    if (pointers.size === 0) {
      dragging = false
      delete canvas.dataset.dragging
    }
  }

  const rotateBy = (deltaYaw: number, deltaPitch: number): void => {
    target.yaw += deltaYaw
    target.pitch = clamp(target.pitch + deltaPitch, -PITCH_LIMIT, PITCH_LIMIT)
    if (options.reducedMotion) {
      current.yaw = target.yaw
      current.pitch = target.pitch
      apply()
      render()
    }
  }

  canvas.addEventListener('pointerdown', onPointerDown)
  canvas.addEventListener('pointermove', onPointerMove)
  canvas.addEventListener('pointerup', onPointerUp)
  canvas.addEventListener('pointercancel', onPointerUp)

  resize()
  apply()
  render()
  if (options.reducedMotion) start()

  const dispose = (): void => {
    disposed = true
    stop()
    resizeObserver.disconnect()
    visibility.disconnect()
    canvas.removeEventListener('pointerdown', onPointerDown)
    canvas.removeEventListener('pointermove', onPointerMove)
    canvas.removeEventListener('pointerup', onPointerUp)
    canvas.removeEventListener('pointercancel', onPointerUp)
    geometries.forEach((geometry) => geometry.dispose())
    materials.forEach((material) => material.dispose())
    renderer.dispose()
  }

  return { rotateBy, dispose }
}
