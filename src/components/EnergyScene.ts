import * as THREE from 'three'

export type Mode = 'day' | 'night'
export type Hot = { id: string; x: number; y: number; visible: boolean }

const C = { blue: 0x0aa8ea, green: 0x12b05e, sun: 0xf8c80a, cyan: 0x59d6ff }

export function createScene(canvas: HTMLCanvasElement, onHot: (h: Hot[]) => void) {
  const mobile = window.matchMedia('(max-width: 720px)').matches
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.25 : 1.75))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.shadowMap.enabled = !mobile
  renderer.shadowMap.type = THREE.PCFSoftShadowMap

  const scene = new THREE.Scene()
  scene.fog = new THREE.Fog(0x0b1220, 80, 170)
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200)
  const target = new THREE.Vector3(-1, 1, 1)

  // lights
  const hemi = new THREE.HemisphereLight(0xbfe6ff, 0x0b1220, 0.9)
  scene.add(hemi)
  const sunLight = new THREE.DirectionalLight(0xfff1cf, 2.2)
  sunLight.position.set(-18, 26, 12)
  sunLight.castShadow = !mobile
  sunLight.shadow.mapSize.set(1024, 1024)
  Object.assign(sunLight.shadow.camera, { left: -25, right: 25, top: 25, bottom: -25, near: 1, far: 80 })
  sunLight.shadow.bias = -0.0005
  scene.add(sunLight)
  const rim = new THREE.DirectionalLight(0x59d6ff, 0.6); rim.position.set(20, 8, -20); scene.add(rim)

  // materials
  const mGround = new THREE.MeshStandardMaterial({ color: 0x1a2a40, roughness: 0.95 })
  const mWall = new THREE.MeshStandardMaterial({ color: 0xdfe6ee, roughness: 0.7 })
  const mWallDark = new THREE.MeshStandardMaterial({ color: 0x8796ab, roughness: 0.6 })
  const mPanel = new THREE.MeshStandardMaterial({ color: 0x173a6b, roughness: 0.25, metalness: 0.6, emissive: 0x0a2a55, emissiveIntensity: 0.25 })
  const mFrame = new THREE.MeshStandardMaterial({ color: 0xb8c4d2, roughness: 0.4, metalness: 0.7 })
  const mWindow = new THREE.MeshStandardMaterial({ color: 0x223a57, roughness: 0.1, metalness: 0.4, emissive: 0xffd58a, emissiveIntensity: 0 })
  const mAsphalt = new THREE.MeshStandardMaterial({ color: 0x223048, roughness: 0.9 })
  const mLine = new THREE.MeshBasicMaterial({ color: 0x5d6f88 })
  const mCharger = new THREE.MeshStandardMaterial({ color: 0xf4f7fa, roughness: 0.4 })
  const mLed = new THREE.MeshStandardMaterial({ color: C.green, emissive: C.green, emissiveIntensity: 1.6 })

  const shadowy = (m: THREE.Mesh) => { m.castShadow = true; m.receiveShadow = true; return m }
  const box = (w: number, h: number, d: number, mat: THREE.Material, x = 0, y = 0, z = 0) => { const m = shadowy(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); m.position.set(x, y, z); scene.add(m); return m }

  // ground
  const ground = new THREE.Mesh(new THREE.CircleGeometry(60, 64), mGround); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground)
  const grid = new THREE.GridHelper(120, 60, 0x24405f, 0x1c3049); (grid.material as THREE.Material).transparent = true; (grid.material as THREE.Material).opacity = 0.35; grid.position.y = 0.01; scene.add(grid)

  // warehouse
  const W = { x: -5, z: -3, w: 16, d: 10, h: 5 }
  box(W.w, W.h, W.d, mWall, W.x, W.h / 2, W.z)
  box(W.w + 0.3, 0.3, W.d + 0.3, mWallDark, W.x, W.h + 0.15, W.z)
  for (let i = 0; i < 5; i++) box(2.2, 3, 0.1, mWallDark, W.x - 6 + i * 3, 1.5, W.z + W.d / 2 + 0.05) // dock doors
  // PV array on roof (instanced)
  const panelGeo = new THREE.BoxGeometry(1.5, 0.06, 0.95)
  const rows = 7, cols = 9
  const roofPV = new THREE.InstancedMesh(panelGeo, mPanel, rows * cols); roofPV.castShadow = true
  const dummy = new THREE.Object3D(); let k = 0
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    dummy.position.set(W.x - 6.6 + c * 1.65, W.h + 0.55, W.z - 3.6 + r * 1.2); dummy.rotation.set(-0.32, 0, 0); dummy.updateMatrix(); roofPV.setMatrixAt(k++, dummy.matrix)
  }
  scene.add(roofPV)

  // office block
  const O = { x: 7.5, z: -6 }
  box(6, 7, 5, mWall, O.x, 3.5, O.z)
  const winGeo = new THREE.BoxGeometry(0.9, 0.9, 0.05)
  for (let f = 0; f < 3; f++) for (let i = 0; i < 4; i++) { const w = new THREE.Mesh(winGeo, mWindow); w.position.set(O.x - 2.1 + i * 1.4, 1.6 + f * 2, O.z + 2.53); scene.add(w) }
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) { const p = shadowy(new THREE.Mesh(panelGeo, mPanel)); p.position.set(O.x - 1.7 + c * 1.7, 7.35, O.z - 1 + r * 1.3); p.rotation.x = -0.32; scene.add(p) }

  // battery container + inverter
  const bat = box(3.2, 1.6, 1.4, mCharger, -2, 0.8, 4.2)
  box(3.2, 0.12, 1.42, mLed, -2, 1.25, 4.2)
  box(1, 1.4, 0.8, mWallDark, 2, 0.7, 3.2) // inverter cabinet

  // grid substation
  box(2, 2, 2, mWallDark, -15, 1, 6)
  for (let i = 0; i < 3; i++) { const pole = box(0.15, 6, 0.15, mFrame, -19 - i * 6, 3, 9 + i * 2); pole.castShadow = false }

  // parking + carport (ombrière)
  const P = { x: 8, z: 5 }
  box(14, 0.04, 8, mAsphalt, P.x, 0.02, P.z)
  for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 3.4), mLine); l.position.set(P.x - 5.5 + i * 2.2, 0.06, P.z + 1.6); scene.add(l) }
  for (let i = 0; i < 4; i++) box(0.18, 3.2, 0.18, mFrame, P.x - 5 + i * 3.4, 1.6, P.z + 0.2)
  const canopy = new THREE.Group(); canopy.position.set(P.x, 3.35, P.z + 1.4); canopy.rotation.x = 0.16; scene.add(canopy)
  const beam = shadowy(new THREE.Mesh(new THREE.BoxGeometry(12.5, 0.12, 0.18), mFrame)); canopy.add(beam)
  for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) { const p = shadowy(new THREE.Mesh(panelGeo, mPanel)); p.position.set(-5.8 + c * 1.62, 0.1, -1.1 + r * 1.0); canopy.add(p) }
  // chargers
  const chargers: THREE.Vector3[] = []
  for (let i = 0; i < 5; i++) {
    const x = P.x - 5.5 + i * 2.2 + 1.1
    box(0.42, 1.3, 0.3, mCharger, x, 0.65, P.z - 0.2)
    box(0.3, 0.06, 0.02, mLed, x, 1.05, P.z - 0.04)
    chargers.push(new THREE.Vector3(x, 1.1, P.z - 0.2))
  }
  // cars
  const carColors = [0xe9eef4, 0x1e2a3a, 0x0aa8ea, 0x9aa8bc]
  const cars: THREE.Vector3[] = []
  carColors.forEach((col, i) => {
    const g = new THREE.Group(); const mat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.35, metalness: 0.5 })
    const body = shadowy(new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.55, 3), mat)); body.position.y = 0.45; g.add(body)
    const cab = shadowy(new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.45, 1.6), new THREE.MeshStandardMaterial({ color: 0x17263b, roughness: 0.1, metalness: 0.6 }))); cab.position.set(0, 0.92, 0.1); g.add(cab)
    const x = P.x - 5.5 + i * 2.2 + 1.1 + (i > 1 ? 2.2 : 0)
    g.position.set(x, 0, P.z + 1.9); scene.add(g); cars.push(new THREE.Vector3(x, 0.9, P.z + 0.6))
  })
  // trees (low poly)
  const mTree = new THREE.MeshStandardMaterial({ color: 0x1f6b4a, roughness: 0.9, flatShading: true })
  ;[[-16, -10], [-13, -12], [16, -2], [18, 2], [-10, 10], [2, -12], [15, 10]].forEach(([x, z]) => { const t = shadowy(new THREE.Mesh(new THREE.IcosahedronGeometry(1.1, 0), mTree)); t.position.set(x, 1.4, z); t.scale.y = 1.4; scene.add(t) })

  // sun / moon
  const sunOrb = new THREE.Mesh(new THREE.SphereGeometry(1.6, 24, 24), new THREE.MeshBasicMaterial({ color: 0xffe08a }))
  sunOrb.position.set(-14, 20, -22); scene.add(sunOrb)
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!; const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c) })()
  const sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffd36b, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); sunGlow.scale.set(18, 18, 1); sunGlow.position.copy(sunOrb.position); scene.add(sunGlow)

  // energy flows
  const roofC = new THREE.Vector3(W.x, W.h + 0.8, W.z)
  const canopyC = new THREE.Vector3(P.x, 3.6, P.z + 1.4)
  const batP = new THREE.Vector3(-2, 1.7, 4.2)
  const invP = new THREE.Vector3(2, 1.5, 3.2)
  const officeP = new THREE.Vector3(O.x - 2, 2.5, O.z + 2.6)
  const gridP = new THREE.Vector3(-15, 2.2, 6)
  type Flow = { curve: THREE.CatmullRomCurve3; color: number; n: number; speed: number; day: boolean; night: boolean; tube: THREE.Mesh; pts: THREE.Points; offs: Float32Array }
  const flows: Flow[] = []
  const addFlow = (pts: THREE.Vector3[], color: number, opts: { day: boolean; night: boolean; n?: number; speed?: number }) => {
    const curve = new THREE.CatmullRomCurve3(pts)
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.035, 6, false), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }))
    scene.add(tube)
    const n = Math.round((opts.n ?? 26) * (mobile ? 0.6 : 1))
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3))
    const mat = new THREE.PointsMaterial({ color, size: mobile ? 0.42 : 0.36, map: glowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
    const p = new THREE.Points(geo, mat); scene.add(p)
    const offs = new Float32Array(n); for (let i = 0; i < n; i++) offs[i] = i / n
    flows.push({ curve, color, n, speed: opts.speed ?? 0.12, day: opts.day, night: opts.night, tube, pts: p, offs })
  }
  const up = (v: THREE.Vector3, h: number) => v.clone().add(new THREE.Vector3(0, h, 0))
  const mid = (a: THREE.Vector3, b: THREE.Vector3, h: number) => a.clone().lerp(b, 0.5).add(new THREE.Vector3(0, h, 0))
  // sun -> roof & canopy (rays)
  addFlow([roofC.clone().add(new THREE.Vector3(-3, 7, -4)), roofC.clone().add(new THREE.Vector3(-1.5, 3.5, -2)), up(roofC, 0.2)], C.sun, { day: true, night: false, n: 30, speed: 0.18 })
  addFlow([canopyC.clone().add(new THREE.Vector3(-3, 7, -4)), canopyC.clone().add(new THREE.Vector3(-1.5, 3.5, -2)), up(canopyC, 0.1)], C.sun, { day: true, night: false, n: 30, speed: 0.18 })
  // roof -> inverter -> office (autoconsommation)
  addFlow([up(roofC, 0), mid(roofC, invP, 3), invP, mid(invP, officeP, 2), officeP], C.green, { day: true, night: false })
  // roof -> battery (charge)
  addFlow([up(roofC, 0), mid(roofC, batP, 2.5), batP], C.green, { day: true, night: false, n: 18 })
  // canopy -> chargers -> cars
  chargers.slice(0, 4).forEach((ch, i) => addFlow([up(canopyC, -0.3), mid(canopyC, ch, 0.6), ch, cars[i] ?? ch], C.cyan, { day: true, night: false, n: 12, speed: 0.16 }))
  // battery -> chargers (night)
  chargers.slice(0, 4).forEach((ch, i) => addFlow([batP, mid(batP, ch, 1.6), ch, cars[i] ?? ch], C.green, { day: false, night: true, n: 14, speed: 0.13 }))
  // battery -> office (night)
  addFlow([batP, mid(batP, officeP, 2.2), officeP], C.green, { day: false, night: true })
  // surplus -> grid (day) / grid -> office (night)
  addFlow([invP, mid(invP, gridP, 3), gridP, new THREE.Vector3(-31, 4, 13)], C.blue, { day: true, night: false, n: 22 })
  addFlow([new THREE.Vector3(-31, 4, 13), gridP, mid(gridP, officeP, 4), officeP], C.blue, { day: false, night: true, n: 22 })

  // hotspots
  const hotspots = [
    { id: 'pv', p: up(roofC, 1.2) },
    { id: 'ombriere', p: up(canopyC, 0.8) },
    { id: 'irve', p: chargers[2].clone().add(new THREE.Vector3(0, 0.6, 0)) },
    { id: 'stockage', p: up(batP, 0.8) },
    { id: 'reseau', p: up(gridP, 1.4) },
  ]

  let mode: Mode = 'day'
  let mix = 1 // 1 = day, 0 = night
  const dayBg = new THREE.Color(0x13304d), nightBg = new THREE.Color(0x060b14)
  const setMode = (m: Mode) => { mode = m; if (reduced) { mix = m === 'day' ? 1 : 0; apply(); render() } }
  const apply = () => {
    hemi.intensity = 0.25 + 0.65 * mix
    sunLight.intensity = 0.15 + 2.05 * mix
    rim.intensity = 0.9 - 0.3 * mix
    sunOrb.material.color.set(mix > 0.5 ? 0xffe08a : 0xdfe8ff)
    sunOrb.scale.setScalar(mix > 0.5 ? 1 : 0.6)
    ;(sunGlow.material as THREE.SpriteMaterial).color.set(mix > 0.5 ? 0xffd36b : 0x7aa6ff)
    sunGlow.scale.setScalar(6 + 12 * mix)
    mWindow.emissiveIntensity = 1.3 * (1 - mix)
    mPanel.emissiveIntensity = 0.1 + 0.25 * mix
    ;(scene.fog as THREE.Fog).color.copy(nightBg).lerp(dayBg, mix * 0.6)
    flows.forEach(f => { const a = (f.day ? mix : 0) + (f.night ? 1 - mix : 0); (f.tube.material as THREE.MeshBasicMaterial).opacity = 0.32 * a; (f.pts.material as THREE.PointsMaterial).opacity = a; f.pts.visible = a > 0.02; f.tube.visible = a > 0.02 })
  }

  // camera / interaction
  let w = 1, h = 1
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  const onMove = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2; pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2 }
  window.addEventListener('pointermove', onMove, { passive: true })
  const resize = () => {
    const r = canvas.parentElement!.getBoundingClientRect(); w = r.width; h = r.height
    renderer.setSize(w, h, false); camera.aspect = w / h
    const narrow = w < 720
    if (narrow) camera.setViewOffset(w, h, 0, -h * 0.26, w, h)
    else camera.setViewOffset(w, h, -w * 0.17, h * 0.04, w, h)
    camera.fov = narrow ? 40 : 30
    camera.updateProjectionMatrix()
  }
  resize(); window.addEventListener('resize', resize)

  const v = new THREE.Vector3()
  const pushHot = () => {
    onHot(hotspots.map(hs => { v.copy(hs.p).project(camera); return { id: hs.id, x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h, visible: v.z < 1 && v.x > -1.05 && v.x < 1.05 && v.y > -1.05 && v.y < 1.05 } }))
  }

  let t = 0, raf = 0, running = true, last = performance.now(), hotTick = 0
  const render = () => {
    const ang = 0.55 + Math.sin(t * 0.08) * 0.14 + pointer.x * 0.06
    const rad = w < 720 ? 80 : 66
    camera.position.set(target.x + Math.sin(ang) * rad, (w < 720 ? 40 : 32) + pointer.y * -1.5, target.z + Math.cos(ang) * rad)
    camera.lookAt(target)
    renderer.render(scene, camera)
  }
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick)
    if (!running) return
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now; t += dt
    pointer.x += (pointer.tx - pointer.x) * 0.04; pointer.y += (pointer.ty - pointer.y) * 0.04
    const goal = mode === 'day' ? 1 : 0
    if (Math.abs(goal - mix) > 0.001) { mix += (goal - mix) * Math.min(1, dt * 2.2); apply() }
    for (const f of flows) {
      if (!f.pts.visible) continue
      const arr = f.pts.geometry.attributes.position.array as Float32Array
      for (let i = 0; i < f.n; i++) { f.offs[i] = (f.offs[i] + dt * f.speed) % 1; const p = f.curve.getPoint(Math.min(0.999, f.offs[i])); arr[i * 3] = p.x; arr[i * 3 + 1] = p.y; arr[i * 3 + 2] = p.z }
      f.pts.geometry.attributes.position.needsUpdate = true
    }
    mLed.emissiveIntensity = 1.2 + Math.sin(t * 3) * 0.5
    render()
    if ((hotTick += dt) > 0.05) { hotTick = 0; pushHot() }
  }
  apply()
  if (reduced) {
    // static : place particles once, render a single frame
    for (const f of flows) { const arr = f.pts.geometry.attributes.position.array as Float32Array; for (let i = 0; i < f.n; i++) { const p = f.curve.getPoint(Math.min(0.999, f.offs[i])); arr[i * 3] = p.x; arr[i * 3 + 1] = p.y; arr[i * 3 + 2] = p.z } f.pts.geometry.attributes.position.needsUpdate = true }
    render(); pushHot()
  } else raf = requestAnimationFrame(tick)

  const io = new IntersectionObserver(([e]) => { running = e.isIntersecting && !document.hidden }, { threshold: 0.02 })
  io.observe(canvas)
  const vis = () => { running = !document.hidden }
  document.addEventListener('visibilitychange', vis)

  return {
    setMode,
    dispose() {
      cancelAnimationFrame(raf); io.disconnect(); document.removeEventListener('visibilitychange', vis)
      window.removeEventListener('resize', resize); window.removeEventListener('pointermove', onMove)
      scene.traverse(o => { const m = o as THREE.Mesh; m.geometry?.dispose?.(); const mat = m.material as THREE.Material | THREE.Material[] | undefined; if (Array.isArray(mat)) mat.forEach(x => x.dispose()); else mat?.dispose?.() })
      renderer.dispose()
    },
  }
}
