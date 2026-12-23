import * as THREE from 'three'
import { PROJECTS, reel } from '../data/projects'
import { reducedMotion } from '../lib/arcade'

const PIXEL = 2
const DITHER = /* glsl */ `
  uniform sampler2D map; varying vec2 vUv;
  float bayer(vec2 p) {
    vec2 a = floor(mod(p, 4.0)); vec2 lo = mod(a, 2.0); vec2 hi = floor(a / 2.0);
    float m1 = lo.x * 2.0 + lo.y * 3.0 - 4.0 * lo.x * lo.y;
    float m2 = hi.x * 2.0 + hi.y * 3.0 - 4.0 * hi.x * hi.y;
    return (m1 * 4.0 + m2 + 0.5) / 16.0;
  }
  void main() {
    vec4 c = texture2D(map, vUv);
    float l = dot(c.rgb, vec3(0.3, 0.59, 0.11));
    float on = step(bayer(gl_FragCoord.xy) * 0.86 + 0.07, l);
    gl_FragColor = vec4(mix(vec3(0.02), vec3(0.957, 0.957, 0.937), on), 1.0);
  }`

function marquee() {
  const c = document.createElement('canvas')
  c.width = 512; c.height = 112
  const g = c.getContext('2d')!
  g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 112)
  g.fillStyle = '#000'; g.font = '58px "Press Start 2P"'
  g.textAlign = 'center'; g.textBaseline = 'middle'
  g.fillText('KALES', 256, 62)
  return new THREE.CanvasTexture(c)
}

function buildCabinet(screen: THREE.Texture) {
  const cab = new THREE.Group()
  // Side profile, drawn as depth by height, then pulled out to the cabinet width.
  const side = new THREE.Shape([[-1.1, 0], [1, 0], [1, 1.75], [1.4, 2.0], [1.4, 2.2], [0.62, 2.5], [0.22, 4.15], [0.86, 4.35], [0.86, 5.05], [-1.1, 5.05]].map(([x, y]) => new THREE.Vector2(x, y)))
  const width = 2.5
  const body = new THREE.ExtrudeGeometry(side, { depth: width, bevelEnabled: false })
  body.translate(0, 0, -width / 2)
  body.rotateY(-Math.PI / 2)
  cab.add(new THREE.Mesh(body, new THREE.MeshLambertMaterial({ color: 0x6a6a6a })))
  cab.add(new THREE.LineSegments(new THREE.EdgesGeometry(body, 20), new THREE.LineBasicMaterial({ color: 0xffffff })))

  const lean = Math.atan2(0.4, 1.65)
  const bezel = new THREE.Mesh(new THREE.PlaneGeometry(2.34, 1.62), new THREE.MeshBasicMaterial({ color: 0x000000 }))
  bezel.position.set(0, 3.325, 0.44); bezel.rotation.x = -lean
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(2.14, 1.34), new THREE.MeshBasicMaterial({ map: screen }))
  glass.position.set(0, 3.325, 0.46); glass.rotation.x = -lean
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.34, 0.52), new THREE.MeshBasicMaterial({ map: marquee() }))
  sign.position.set(0, 4.7, 0.88)
  cab.add(bezel, glass, sign)

  const deck = new THREE.Group()
  deck.position.set(0, 2.36, 1.0); deck.rotation.x = Math.atan2(0.3, 0.78)
  const white = new THREE.MeshLambertMaterial({ color: 0xffffff })
  const stick = new THREE.Group()
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.42, 8), white)
  rod.position.y = 0.21
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 10), white)
  ball.position.y = 0.46
  stick.add(rod, ball); stick.position.x = -0.68
  deck.add(stick)
  const buttons = [[0.1, 0.1], [0.45, 0], [0.8, 0.1]].map(([x, z]) => {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.1, 14), white)
    b.position.set(x, 0.05, z); deck.add(b)
    return b
  })
  cab.add(deck)

  for (const x of [-0.4, 0.4]) {
    const slot = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.62), new THREE.MeshBasicMaterial({ color: 0x000000 }))
    slot.position.set(x, 1.0, 1.01)
    const line = new THREE.LineSegments(new THREE.EdgesGeometry(slot.geometry), new THREE.LineBasicMaterial({ color: 0xffffff }))
    const coin = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.22), new THREE.MeshBasicMaterial({ color: 0xffffff }))
    coin.position.z = 0.01
    slot.add(line, coin); cab.add(slot)
  }
  return { cab, stick, buttons }
}

/** Runs the hero scene. The cabinet screen plays the project reels one after another. */
export function startCabinet(canvas: HTMLCanvasElement, onReel: (index: number) => void) {
  const calm = reducedMotion()
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false })
  renderer.setPixelRatio(1)
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x000000)
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 120)
  const key = new THREE.DirectionalLight(0xffffff, 3.2)
  key.position.set(-4, 6, 7)
  scene.add(key, new THREE.AmbientLight(0xffffff, 0.35))

  const video = document.createElement('video')
  video.muted = true; video.playsInline = true
  let current = 0
  const play = (i: number) => {
    current = i % PROJECTS.length
    video.src = reel(PROJECTS[current].slug)
    if (calm) video.load(); else video.play().catch(() => {})
    onReel(current)
  }
  video.addEventListener('ended', () => play(current + 1))
  const texture = new THREE.VideoTexture(video)
  const { cab, stick, buttons } = buildCabinet(texture)
  scene.add(cab)
  play(0)

  const grid = new THREE.GridHelper(90, 24, 0x7c7c7c, 0x7c7c7c)
  scene.add(grid)
  const count = 900
  const spots = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    spots[i * 3] = (Math.random() - 0.5) * 80
    spots[i * 3 + 1] = Math.random() * 34 + 0.5
    spots[i * 3 + 2] = -Math.random() * 60 + 4
  }
  const starGeo = new THREE.BufferGeometry()
  starGeo.setAttribute('position', new THREE.BufferAttribute(spots, 3))
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false })))

  const target = new THREE.WebGLRenderTarget(1, 1, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter })
  const post = new THREE.Scene()
  const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  post.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: { map: { value: target.texture } },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: DITHER,
  })))

  const mouse = { x: 0, y: 0 }
  const move = (e: PointerEvent) => { mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = (e.clientY / innerHeight) * 2 - 1 }
  addEventListener('pointermove', move, { passive: true })

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (!w || !h) return
    renderer.setSize(Math.ceil(w / PIXEL), Math.ceil(h / PIXEL), false)
    target.setSize(Math.ceil(w / PIXEL), Math.ceil(h / PIXEL))
    camera.aspect = w / h
    const wide = camera.aspect > 1.25
    // Moves the vanishing point right so the cabinet clears the text on wide screens.
    if (wide) camera.setViewOffset(w, h, -w * 0.24, 0, w, h); else camera.clearViewOffset()
    camera.updateProjectionMatrix()
  }
  const watch = new ResizeObserver(resize)
  watch.observe(canvas)
  resize()

  let raf = 0, visible = true
  const eye = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    // The screen stops playing and downloading reels once it scrolls away.
    if (!visible) video.pause(); else if (!calm) video.play().catch(() => {})
  })
  eye.observe(canvas)
  const clock = new THREE.Clock()
  let rx = -0.42, ry = 0
  const frame = () => {
    raf = requestAnimationFrame(frame)
    if (!visible) return
    const t = clock.getElapsedTime()
    const enter = calm ? 1 : 1 - Math.pow(1 - Math.min(1, t / 1.4), 3)
    rx += (-0.42 + mouse.x * 0.5 + (calm ? 0 : Math.sin(t * 0.5) * 0.07) - rx) * 0.06
    ry += (mouse.y * 0.35 - ry) * 0.06
    cab.rotation.y = rx + (1 - enter) * 5
    cab.position.y = (1 - enter) * 7
    stick.rotation.z = -mouse.x * 0.42
    stick.rotation.x = mouse.y * 0.42
    if (!calm) {
      buttons.forEach((b, i) => { b.position.y = 0.05 - Math.max(0, Math.sin(t * 5 + i * 2.1) - 0.86) * 0.35 })
      grid.position.z = (t * 0.9) % 3.75
    }
    camera.position.set(0, 3.5 - ry, 11.4)
    camera.lookAt(0, 2.55, 0)
    renderer.setRenderTarget(target); renderer.render(scene, camera)
    renderer.setRenderTarget(null); renderer.render(post, flat)
  }
  frame()

  return () => {
    cancelAnimationFrame(raf)
    watch.disconnect(); eye.disconnect()
    removeEventListener('pointermove', move)
    video.pause(); video.removeAttribute('src'); video.load()
    texture.dispose(); target.dispose()
    scene.traverse(o => { const m = o as THREE.Mesh; m.geometry?.dispose(); (m.material as THREE.Material | undefined)?.dispose?.() })
    renderer.dispose()
  }
}
