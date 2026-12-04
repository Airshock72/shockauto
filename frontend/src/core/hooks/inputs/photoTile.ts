import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import {
  Color,
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  type Texture,
  TextureLoader,
  Vector2,
  WebGLRenderer
} from 'three'
import { brandColors, isWebGLAvailable } from 'src/core/helpers/three.ts'
import { prefersReducedMotion } from 'src/core/helpers/languageSwitcher.ts'
import {
  getCoverScale,
  photoTileFragmentShader,
  photoTileVertexShader,
  tileTiltDegrees
} from 'src/core/helpers/photoTile.ts'
import type { PhotoTileHandle } from 'src/core/types/fileDropzone.ts'

gsap.registerPlugin(useGSAP)

interface UsePhotoTileParams {
  readonly previewUrl: string
  readonly onRemove: () => void
}

interface TileUniforms {
  readonly hover: { value: number }
  readonly dissolve: { value: number }
}

const usePhotoTile = ({ previewUrl, onRemove }: UsePhotoTileParams): PhotoTileHandle => {
  const tileRef = useRef<HTMLLIElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const uniformsRef = useRef<TileUniforms | null>(null)
  const renderRef = useRef<(() => void) | null>(null)
  const removalRef = useRef<gsap.core.Timeline | null>(null)
  const [hasWebGL] = useState(isWebGLAvailable)
  const [isRemoving, setIsRemoving] = useState(false)

  useGSAP(
    (_, contextSafe) => {
      const tile = tileRef.current
      const stage = stageRef.current
      if (!tile || !stage || !contextSafe || !hasWebGL) return

      let renderer: WebGLRenderer
      try {
        renderer = new WebGLRenderer({ antialias: false, alpha: true, premultipliedAlpha: false })
      } catch (error) {
        console.warn('WebGL renderer could not be created', error)
        return
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setClearColor(0x000000, 0)
      renderer.domElement.className = 'block size-full'
      stage.appendChild(renderer.domElement)

      const scene = new Scene()
      const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1)
      const uniforms = {
        uTexture: { value: null as Texture | null },
        uCover: { value: new Vector2(1, 1) },
        uMouse: { value: new Vector2(0.5, 0.5) },
        uAccent: { value: new Color(brandColors.violet) },
        uHover: { value: 0 },
        uDissolve: { value: 0 },
        uTime: { value: 0 }
      }
      const material = new ShaderMaterial({
        uniforms,
        vertexShader: photoTileVertexShader,
        fragmentShader: photoTileFragmentShader,
        transparent: true
      })
      const geometry = new PlaneGeometry(2, 2)
      scene.add(new Mesh(geometry, material))

      let imageAspect = 1
      const fit = () => {
        const { clientWidth: width, clientHeight: height } = stage
        if (!width || !height) return
        renderer.setSize(width, height, false)
        uniforms.uCover.value.copy(getCoverScale(width / height, imageAspect))
      }
      const render = () => renderer.render(scene, camera)

      const texture = new TextureLoader().load(previewUrl, (loaded) => {
        const image = loaded.image as HTMLImageElement
        imageAspect = image.naturalWidth / image.naturalHeight || 1
        fit()
        render()
      })
      uniforms.uTexture.value = texture

      const resizeObserver = new ResizeObserver(() => {
        fit()
        render()
      })
      resizeObserver.observe(stage)

      const tick = (time: number) => {
        uniforms.uTime.value = time
        render()
      }
      let isTicking = false
      const startTicking = () => {
        if (isTicking) return
        isTicking = true
        gsap.ticker.add(tick)
      }
      const stopTicking = () => {
        if (!isTicking) return
        isTicking = false
        gsap.ticker.remove(tick)
        render()
      }

      uniformsRef.current = { hover: uniforms.uHover, dissolve: uniforms.uDissolve }
      renderRef.current = startTicking

      const reducedMotion = prefersReducedMotion()
      const rotateX = gsap.quickTo(tile, 'rotationX', { duration: 0.5, ease: 'power3.out' })
      const rotateY = gsap.quickTo(tile, 'rotationY', { duration: 0.5, ease: 'power3.out' })
      gsap.set(tile, { transformPerspective: 600 }).then()

      const handleMove = contextSafe((event: PointerEvent) => {
        const bounds = tile.getBoundingClientRect()
        const x = (event.clientX - bounds.left) / bounds.width
        const y = (event.clientY - bounds.top) / bounds.height
        gsap.to(uniforms.uMouse.value, { x, y: 1 - y, duration: 0.6, ease: 'power3.out', overwrite: 'auto' }).then()
        if (reducedMotion) return
        rotateY((x - 0.5) * tileTiltDegrees).then()
        rotateX(-(y - 0.5) * tileTiltDegrees).then()
      })
      const handleEnter = contextSafe(() => {
        if (reducedMotion) return
        startTicking()
        gsap.to(uniforms.uHover, { value: 1, duration: 0.7, ease: 'power3.out', overwrite: 'auto' }).then()
        gsap.to(tile, { z: 18, duration: 0.5, ease: 'power3.out', overwrite: 'auto' }).then()
      })
      const handleLeave = contextSafe(() => {
        rotateX(0).then()
        rotateY(0).then()
        gsap.to(tile, { z: 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto' }).then()
        gsap.to(uniforms.uHover, {
          value: 0,
          duration: 0.6,
          ease: 'power2.out',
          overwrite: 'auto',
          onComplete: () => {
            if (uniforms.uDissolve.value === 0) stopTicking()
          }
        }).then()
      })

      tile.addEventListener('pointermove', handleMove)
      tile.addEventListener('pointerenter', handleEnter)
      tile.addEventListener('pointerleave', handleLeave)

      return () => {
        tile.removeEventListener('pointermove', handleMove)
        tile.removeEventListener('pointerenter', handleEnter)
        tile.removeEventListener('pointerleave', handleLeave)
        gsap.ticker.remove(tick)
        resizeObserver.disconnect()
        uniformsRef.current = null
        renderRef.current = null
        texture.dispose()
        material.dispose()
        geometry.dispose()
        renderer.dispose()
        renderer.forceContextLoss()
        renderer.domElement.remove()
      }
    },
    { scope: tileRef, dependencies: [previewUrl, hasWebGL] }
  )

  useGSAP(
    () => {
      if (!tileRef.current || prefersReducedMotion()) return
      gsap.from(tileRef.current, { opacity: 0, scale: 0.8, y: 14, duration: 0.6, ease: 'back.out(1.8)', clearProps: 'opacity' }).then()
    },
    { scope: tileRef }
  )

  useEffect(() => () => {
    removalRef.current?.kill()
  }, [])

  const remove = () => {
    const tile = tileRef.current
    if (!tile || isRemoving) return
    if (prefersReducedMotion()) {
      onRemove()
      return
    }

    setIsRemoving(true)
    const timeline = gsap.timeline({ onComplete: onRemove })
    removalRef.current = timeline
    const uniforms = uniformsRef.current

    if (uniforms) {
      renderRef.current?.()
      timeline
        .to(uniforms.hover, { value: 0, duration: 0.3, ease: 'power2.out' }, 0)
        .to(uniforms.dissolve, { value: 1, duration: 0.85, ease: 'power2.in' }, 0)
        .to(tile, { scale: 0.86, rotationZ: -4, duration: 0.85, ease: 'power2.in' }, 0)
        .to(tile, { opacity: 0, duration: 0.2, ease: 'power1.in' }, 0.7).then()
    } else {
      timeline.to(tile, { scale: 0.6, rotationZ: -8, opacity: 0, filter: 'blur(6px)', duration: 0.5, ease: 'back.in(1.6)' }).then()
    }
  }

  return { tileRef, stageRef, hasWebGL, isRemoving, remove }
}

export default usePhotoTile
