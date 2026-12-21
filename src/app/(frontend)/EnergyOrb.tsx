import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

const image = '/revive-orb.webp'

export default function EnergyOrb() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [active, setActive] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)

  useEffect(() => {
    const node = canvas.current
    if (!node) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let cleanup = () => {}

    const setup = () => {
      cleanup()
      cleanup = () => {}
      setActive(false)
      if (motion.matches) return
      let renderer: THREE.WebGLRenderer
      try {
        renderer = new THREE.WebGLRenderer({ canvas: node, alpha: true, antialias: false, powerPreference: 'low-power' })
      } catch {
        return
      }

      const scene = new THREE.Scene()
      const camera = new THREE.OrthographicCamera(-1.34, 1.34, 1.34, -1.34, .1, 10)
      camera.position.z = 4
      const mobile = matchMedia('(max-width: 640px)').matches
      const geometry = new THREE.SphereGeometry(1, mobile ? 40 : 72, mobile ? 28 : 48)
      let disposed = false
      let loaded = false
      let inView = true
      let frame = 0
      let elapsed = 0
      let previous = 0
      const texture = new THREE.TextureLoader().load(image, () => {
        if (disposed) return
        loaded = true
        resize()
        setActive(true)
        start()
      })
      texture.colorSpace = THREE.SRGBColorSpace
      const uniforms = { art: { value: texture }, time: { value: 0 } }
      const material = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: `
          varying vec3 localPoint;
          varying vec3 viewNormal;
          void main() {
            localPoint = position;
            viewNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
          }
        `,
        fragmentShader: `
          uniform sampler2D art;
          uniform float time;
          varying vec3 localPoint;
          varying vec3 viewNormal;
          void main() {
            vec3 p = normalize(localPoint);
            vec2 uv = vec2(.500, .514) + p.xy * .374;
            uv += .004 * sin(p.yx * 12. + time * .65) * abs(p.z);
            vec3 c = texture2D(art, uv).rgb;
            float rim = pow(1. - max(0., normalize(viewNormal).z), 3.6);
            float light = clamp(.22 + viewNormal.x * .63 - viewNormal.y * .11, .05, .9);
            c += vec3(.23, .46, .026) * rim * light;
            gl_FragColor = vec4(c, 1.);
            #include <colorspace_fragment>
          }
        `,
      })
      const orb = new THREE.Mesh(geometry, material)
      scene.add(orb)
      let cursorX = 0, cursorY = 0, dragX = 0, dragY = 0, lastX = 0, lastY = 0
      let pointer: number | null = null
      const resize = () => {
        renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1 : 1.55))
        renderer.setSize(node.clientWidth, node.clientHeight, false)
        if (loaded) renderer.render(scene, camera)
      }
      function tick(now: number) {
        frame = 0
        if (!loaded || !inView || disposed) return
        if (previous) elapsed += Math.min((now - previous) / 1000, .05)
        previous = now
        uniforms.time.value = elapsed
        orb.rotation.x += (Math.sin(elapsed * .29) * .12 + cursorY + dragY - orb.rotation.x) * .065
        orb.rotation.y += (Math.sin(elapsed * .22) * .24 + cursorX + dragX - orb.rotation.y) * .065
        orb.rotation.z = elapsed * .035
        orb.position.x = cursorX * .13
        orb.position.y = Math.sin(elapsed * .65) * .019
        renderer.render(scene, camera)
        start()
      }
      function start() {
        if (!frame && inView && loaded && !disposed) frame = requestAnimationFrame(tick)
      }
      const observer = new ResizeObserver(resize)
      observer.observe(node)
      const visibility = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting
        previous = 0
        start()
      })
      visibility.observe(node)
      const move = (event: PointerEvent) => {
        const rect = node.getBoundingClientRect()
        if (event.pointerType === 'mouse') {
          cursorX = ((event.clientX - rect.left) / rect.width - .5) * .21
          cursorY = ((event.clientY - rect.top) / rect.height - .5) * .16
        }
        if (pointer !== event.pointerId) return
        dragX = THREE.MathUtils.clamp(dragX + (event.clientX - lastX) * .007, -.8, .8)
        dragY = THREE.MathUtils.clamp(dragY + (event.clientY - lastY) * .007, -.6, .6)
        lastX = event.clientX
        lastY = event.clientY
      }
      const down = (event: PointerEvent) => {
        if (!loaded || !event.isPrimary || event.button !== 0) return
        pointer = event.pointerId
        lastX = event.clientX
        lastY = event.clientY
        node.setPointerCapture(event.pointerId)
      }
      const up = (event: PointerEvent) => { if (pointer === event.pointerId) pointer = null }
      const leave = () => { cursorX = 0; cursorY = 0 }
      const lost = (event: Event) => {
        event.preventDefault()
        loaded = false
        setActive(false)
      }
      const restored = () => {
        if (!texture.image) return
        loaded = true
        previous = 0
        resize()
        setActive(true)
        start()
      }
      node.addEventListener('pointermove', move)
      node.addEventListener('pointerleave', leave)
      node.addEventListener('pointerdown', down)
      node.addEventListener('lostpointercapture', up)
      node.addEventListener('webglcontextlost', lost)
      node.addEventListener('webglcontextrestored', restored)
      cleanup = () => {
        disposed = true
        cancelAnimationFrame(frame)
        observer.disconnect()
        visibility.disconnect()
        node.removeEventListener('pointermove', move)
        node.removeEventListener('pointerleave', leave)
        node.removeEventListener('pointerdown', down)
        node.removeEventListener('lostpointercapture', up)
        node.removeEventListener('webglcontextlost', lost)
        node.removeEventListener('webglcontextrestored', restored)
        geometry.dispose()
        material.dispose()
        texture.dispose()
        renderer.dispose()
      }
    }
    setup()
    motion.addEventListener('change', setup)
    return () => {
      motion.removeEventListener('change', setup)
      cleanup()
    }
  }, [])

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <div className={`absolute inset-0 transition-opacity duration-500 ${active ? 'opacity-0' : 'opacity-100'}`}>
        {imageFailed ? (
          <div className="absolute inset-[12.5%] rounded-full border border-lime/55 bg-[radial-gradient(ellipse_at_74%_44%,#9fdf39_0%,#3f8024_14%,#163d25_31%,#08140e_60%,#040806_79%)] shadow-[inset_-8px_0_30px_#92cb3d66,0_0_60px_#72c53533]" />
        ) : (
          <Image width={1024} height={1024} sizes="(min-width: 768px) 460px, 90vw" src={image} alt="" fetchPriority="high" onError={() => setImageFailed(true)} className="size-full object-contain mix-blend-screen [mask-image:radial-gradient(circle,#000_52%,transparent_70%)]" />
        )}
      </div>
      <canvas ref={canvas} className={`absolute inset-0 size-full touch-pan-y transition-opacity duration-500 ${active ? 'cursor-grab opacity-100 active:cursor-grabbing' : 'pointer-events-none opacity-0'}`} />
    </div>
  )
}
