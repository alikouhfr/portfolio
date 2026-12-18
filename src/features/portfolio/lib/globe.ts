import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

export type GlobeCountry = {
  code: string
  centroid: Array<number>
}

export type GlobeOptions = {
  modelUrl: string
  initial: GlobeCountry
  reducedMotion: boolean
  onReady?: () => void
}

export type GlobeHandle = {
  select: (country: GlobeCountry) => void
  rotateBy: (deltaYaw: number, deltaPitch: number) => void
  dispose: () => void
}

const DEG = Math.PI / 180
const PITCH_LIMIT = 1.15
const CAMERA_DISTANCE = 4.15

const onSphere = (lon: number, lat: number, radius: number): [number, number, number] => {
  const lambda = lon * DEG
  const phi = lat * DEG
  return [
    radius * Math.cos(phi) * Math.sin(lambda),
    radius * Math.sin(phi),
    radius * Math.cos(phi) * Math.cos(lambda),
  ]
}

const shortestTurn = (delta: number): number => {
  let d = delta % (Math.PI * 2)
  if (d > Math.PI) d -= Math.PI * 2
  if (d < -Math.PI) d += Math.PI * 2
  return d
}

export const mountGlobe = async (
  canvas: HTMLCanvasElement,
  options: GlobeOptions,
): Promise<GlobeHandle> => {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'low-power',
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
  renderer.outputColorSpace = THREE.SRGBColorSpace

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 40)
  camera.position.set(0, 0, CAMERA_DISTANCE)

  const tilt = new THREE.Group()
  const spin = new THREE.Group()
  tilt.add(spin)
  scene.add(tilt)

  const current = { yaw: 0, pitch: 0 }
  const target = { yaw: 0, pitch: 0 }
  let dragging = false
  let raf = 0
  let lastTime = 0
  let disposed = false

  const render = () => renderer.render(scene, camera)
  const apply = () => {
    tilt.rotation.x = current.pitch
    spin.rotation.y = current.yaw
  }

  const frame = (now: number) => {
    raf = 0
    if (disposed) return
    const dt = Math.min((now - lastTime) / 1000, 0.05)
    lastTime = now
    const ease = 1 - Math.exp(-dt * 9)
    current.yaw += (target.yaw - current.yaw) * ease
    current.pitch += (target.pitch - current.pitch) * ease
    apply()
    render()
    const settled =
      Math.abs(target.yaw - current.yaw) < 0.0006 && Math.abs(target.pitch - current.pitch) < 0.0006
    if (!settled || dragging) {
      raf = requestAnimationFrame(frame)
      lastTime = performance.now()
    }
  }

  const wake = () => {
    if (raf || disposed) return
    lastTime = performance.now()
    raf = requestAnimationFrame(frame)
  }

  const loader = new GLTFLoader()
  const gltf = await loader.loadAsync(options.modelUrl)
  if (disposed) {
    renderer.dispose()
    throw new Error('globe disposed before load')
  }
  spin.add(gltf.scene)

  const highlights = new Map<string, THREE.Object3D>()
  gltf.scene.traverse((node) => {
    if (node.name.startsWith('hi-')) {
      const code = node.name.slice(3)
      node.visible = false
      highlights.set(code, node)
    }
  })

  const marker = new THREE.Mesh(
    new THREE.SphereGeometry(0.017, 14, 10),
    new THREE.MeshBasicMaterial({ color: 0xf0ae45 }),
  )
  marker.visible = false
  spin.add(marker)

  const select = (country: GlobeCountry) => {
    highlights.forEach((node, code) => {
      node.visible = code === country.code
    })
    const [lon, lat] = country.centroid
    const position = onSphere(lon, lat, 1.016)
    marker.position.set(position[0], position[1], position[2])
    marker.visible = true
    const desiredYaw = -lon * DEG
    target.yaw = current.yaw + shortestTurn(desiredYaw - current.yaw)
    target.pitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, lat * DEG))
    if (options.reducedMotion) {
      current.yaw = target.yaw
      current.pitch = target.pitch
      apply()
      render()
    } else {
      wake()
    }
  }

  const resize = () => {
    const parent = canvas.parentElement
    if (!parent) return
    const width = Math.max(parent.clientWidth, 1)
    const height = Math.max(parent.clientHeight, 1)
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.position.set(0, 0, CAMERA_DISTANCE / Math.min(1, camera.aspect))
    camera.updateProjectionMatrix()
    render()
  }

  const resizeObserver = new ResizeObserver(resize)
  if (canvas.parentElement) resizeObserver.observe(canvas.parentElement)

  const pointers = new Map<number, { x: number; y: number }>()

  const onPointerDown = (event: PointerEvent) => {
    canvas.setPointerCapture(event.pointerId)
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    if (pointers.size === 1) {
      dragging = true
      canvas.dataset.dragging = 'true'
    }
  }

  const onPointerMove = (event: PointerEvent) => {
    const last = pointers.get(event.pointerId)
    if (!last) return
    const dx = event.clientX - last.x
    const dy = event.clientY - last.y
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })

    if (pointers.size > 1) return

    target.yaw += dx * 0.0075
    target.pitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, target.pitch + dy * 0.006))

    if (options.reducedMotion) {
      current.yaw = target.yaw
      current.pitch = target.pitch
      apply()
      render()
    } else {
      wake()
    }
  }

  const onPointerUp = (event: PointerEvent) => {
    pointers.delete(event.pointerId)
    if (pointers.size === 0) {
      dragging = false
      delete canvas.dataset.dragging
    }
  }

  const rotateBy = (deltaYaw: number, deltaPitch: number) => {
    target.yaw += deltaYaw
    target.pitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, target.pitch + deltaPitch))
    if (options.reducedMotion) {
      current.yaw = target.yaw
      current.pitch = target.pitch
      apply()
      render()
    } else {
      wake()
    }
  }

  canvas.addEventListener('pointerdown', onPointerDown)
  canvas.addEventListener('pointermove', onPointerMove)
  canvas.addEventListener('pointerup', onPointerUp)
  canvas.addEventListener('pointercancel', onPointerUp)

  resize()
  select(options.initial)
  if (options.reducedMotion) {
    render()
  }
  options.onReady?.()

  const dispose = () => {
    disposed = true
    if (raf) cancelAnimationFrame(raf)
    resizeObserver.disconnect()
    canvas.removeEventListener('pointerdown', onPointerDown)
    canvas.removeEventListener('pointermove', onPointerMove)
    canvas.removeEventListener('pointerup', onPointerUp)
    canvas.removeEventListener('pointercancel', onPointerUp)
    gltf.scene.traverse((node) => {
      const mesh = node as THREE.Mesh
      if (mesh.geometry) mesh.geometry.dispose()
      const material = mesh.material as THREE.Material | Array<THREE.Material> | undefined
      if (Array.isArray(material)) material.forEach((item) => item.dispose())
      else material?.dispose()
    })
    marker.geometry.dispose()
    ;(marker.material as THREE.Material).dispose()
    renderer.dispose()
  }

  return { select, rotateBy, dispose }
}
