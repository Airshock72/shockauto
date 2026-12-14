import gsap from 'gsap'
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  NormalBlending,
  Plane,
  Points,
  Raycaster,
  ShaderMaterial,
  Vector2,
  Vector3
} from 'three'
import { brandColors } from 'src/core/helpers/three.ts'
import type { ContextSafe, ThreeStage, ThreeStageController } from 'src/core/types/three.ts'

const particleCount = 2600
const orbRadius = 1.25
const idleSpin = 0.12
const tiltLimit = 0.35

export interface ParticleOrbController extends ThreeStageController {
  readonly onFrame: (delta: number) => void
  readonly dispose: () => void
}

const vertexShader =`
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec3 uPointer;
  uniform float uPointerStrength;
  uniform float uPulse;

  attribute float aRandom;

  varying float vMix;
  varying float vAlpha;

  void main() {
    vec3 direction = normalize(position);
    float wave = sin(direction.x * 3.2 + uTime * 0.9) * cos(direction.y * 2.7 - uTime * 0.7) * sin(direction.z * 2.1 + uTime * 0.5);
    float breathe = 1.0 + wave * 0.14 + uPulse * 0.35 * aRandom;
    vec3 displaced = position * breathe;

    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vec3 away = worldPosition.xyz - uPointer;
    float distanceToPointer = length(away.xy);
    float influence = smoothstep(0.85, 0.0, distanceToPointer) * uPointerStrength;
    worldPosition.xyz += normalize(away + vec3(0.0, 0.0, 0.001)) * influence * 0.45;

    vec4 viewPosition = viewMatrix * worldPosition;
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = uSize * uPixelRatio * (0.55 + aRandom * 0.9) * (1.0 + influence * 0.8) / -viewPosition.z;

    vMix = clamp(direction.y * 0.5 + 0.5 + wave * 0.4, 0.0, 1.0);
    vAlpha = smoothstep(-1.2, 0.8, direction.z) * 0.75 + 0.25 + influence * 0.4;
  }
`

const fragmentShader =`
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorHot;
  uniform float uPointerStrength;

  varying float vMix;
  varying float vAlpha;

  void main() {
    float distanceToCenter = length(gl_PointCoord - 0.5);
    float disc = smoothstep(0.5, 0.15, distanceToCenter);
    if (disc < 0.01) discard;

    vec3 color = mix(uColorA, uColorB, vMix);
    color = mix(color, uColorHot, uPointerStrength * (1.0 - vMix) * 0.25);
    gl_FragColor = vec4(color, disc * vAlpha);
  }
`

const createSphereGeometry = () => {
  const positions = new Float32Array(particleCount * 3)
  const randoms = new Float32Array(particleCount)
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))

  for (let index = 0; index < particleCount; index++) {
    const y = 1 - (index / (particleCount - 1)) * 2
    const ring = Math.sqrt(1 - y * y)
    const theta = goldenAngle * index
    const jitter = orbRadius * (0.96 + Math.random() * 0.08)

    positions[index * 3] = Math.cos(theta) * ring * jitter
    positions[index * 3 + 1] = y * jitter
    positions[index * 3 + 2] = Math.sin(theta) * ring * jitter
    randoms[index] = Math.random()
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  geometry.setAttribute('aRandom', new BufferAttribute(randoms, 1))
  return geometry
}

export const createParticleOrb = ({ renderer, scene, camera, container }: ThreeStage, contextSafe: ContextSafe, reducedMotion: boolean): ParticleOrbController => {
  camera.position.set(0, 0, 7)
  camera.lookAt(0, 0, 0)

  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    blending: NormalBlending,
    uniforms: {
      uTime: { value: 0 },
      uSize: { value: 36 },
      uPixelRatio: { value: renderer.getPixelRatio() },
      uPointer: { value: new Vector3(99, 99, 0) },
      uPointerStrength: { value: 0 },
      uPulse: { value: 0 },
      uColorA: { value: new Color(brandColors.violet) },
      uColorB: { value: new Color(brandColors.neon) },
      uColorHot: { value: new Color('#ff4d7a') }
    }
  })

  const orb = new Points(createSphereGeometry(), material)
  const tilt = new Group()
  tilt.add(orb)
  scene.add(tilt)

  const uniforms = material.uniforms
  const raycaster = new Raycaster()
  const pointerPlane = new Plane(new Vector3(0, 0, 1), 0)
  const pointerNdc = new Vector2()
  const pointerTarget = new Vector3(99, 99, 0)

  if (!reducedMotion) {
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from(orb.scale, { x: 0.2, y: 0.2, z: 0.2, duration: 1.6, ease: 'expo.out' })
      .from(uniforms.uPulse, { value: 1.4, duration: 1.8 }, 0)
      .from(orb.rotation, { y: -Math.PI, duration: 2 }, 0).then()
  }

  const tiltX = gsap.quickTo(tilt.rotation, 'x', { duration: 1.2, ease: 'power3.out' })
  const tiltY = gsap.quickTo(tilt.rotation, 'y', { duration: 1.2, ease: 'power3.out' })
  const followX = gsap.quickTo(pointerTarget, 'x', { duration: 0.5, ease: 'power3.out' })
  const followY = gsap.quickTo(pointerTarget, 'y', { duration: 0.5, ease: 'power3.out' })

  let isNear = false

  const setNear = (near: boolean) => {
    if (near === isNear) return
    isNear = near
    gsap.to(uniforms.uPointerStrength, { value: near ? 1 : 0, duration: near ? 0.5 : 0.9, ease: 'power2.out', overwrite: 'auto' }).then()
  }

  const handlePointerMove = contextSafe((event: PointerEvent) => {
    tiltY(((event.clientX / window.innerWidth) - 0.5) * tiltLimit * 2).then()
    tiltX(((event.clientY / window.innerHeight) - 0.5) * tiltLimit).then()

    const bounds = container.getBoundingClientRect()
    pointerNdc.set(
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      -((event.clientY - bounds.top) / bounds.height) * 2 + 1
    )
    raycaster.setFromCamera(pointerNdc, camera)
    const hit = raycaster.ray.intersectPlane(pointerPlane, new Vector3())
    const near = Boolean(hit) && Math.abs(pointerNdc.x) < 1.15 && Math.abs(pointerNdc.y) < 1.15
    if (hit) {
      followX(hit.x).then()
      followY(hit.y).then()
    }
    setNear(near)
  })

  const handlePointerLeaveWindow = contextSafe(() => {
    setNear(false)
    tiltX(0).then()
    tiltY(0).then()
  })

  if (!reducedMotion) {
    window.addEventListener('pointermove', handlePointerMove)
    document.documentElement.addEventListener('pointerleave', handlePointerLeaveWindow)
  }

  const onFrame = (delta: number) => {
    if (reducedMotion) return

    uniforms.uTime.value += delta
    uniforms.uPointer.value.copy(pointerTarget)
    orb.rotation.y += idleSpin * delta
  }

  const dispose = () => {
    window.removeEventListener('pointermove', handlePointerMove)
    document.documentElement.removeEventListener('pointerleave', handlePointerLeaveWindow)
    orb.geometry.dispose()
    material.dispose()
  }

  return { onFrame, dispose }
}
