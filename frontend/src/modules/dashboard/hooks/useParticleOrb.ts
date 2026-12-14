import useThreeStage from 'src/core/hooks/three/useThreeStage.ts'
import { prefersReducedMotion } from 'src/core/helpers/languageSwitcher.ts'
import { createParticleOrb } from 'src/modules/dashboard/helpers/particleOrb.ts'

const useParticleOrb = () => {
  const { containerRef } = useThreeStage(
    (stage, contextSafe) => createParticleOrb(stage, contextSafe, prefersReducedMotion()),
    { fov: 35, maxPixelRatio: 2 }
  )

  return containerRef
}

export default useParticleOrb
