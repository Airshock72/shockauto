import { cn } from 'src/core/lib/utils'
import useParticleOrb from 'src/modules/dashboard/hooks/useParticleOrb.ts'

interface ParticleOrbProps {
  readonly className?: string
}

const ParticleOrb = ({ className }: ParticleOrbProps) => {
  const containerRef = useParticleOrb()

  return <div ref={containerRef} aria-hidden='true' className={cn('relative', className)} />
}

export default ParticleOrb
