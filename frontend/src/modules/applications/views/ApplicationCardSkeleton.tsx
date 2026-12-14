import { Skeleton } from 'src/core/components/ui/skeleton.tsx'

const specPlaceholderCount = 6

const ApplicationCardSkeleton = () => {
  return (
    <div className='flex flex-col overflow-hidden rounded-xl border bg-card/60 shadow-soft md:flex-row'>
      <Skeleton className='aspect-video shrink-0 rounded-none md:aspect-auto md:min-h-52 md:w-72' />
      <div className='flex flex-1 flex-col gap-4 p-4 sm:p-5'>
        <div className='flex items-center justify-between gap-3'>
          <Skeleton className='h-6 w-1/2 rounded-lg' />
          <Skeleton className='h-5 w-20 rounded-full' />
        </div>
        <div className='grid grid-cols-1 gap-x-4 gap-y-3 xs:grid-cols-2 lg:grid-cols-3'>
          {Array.from({ length: specPlaceholderCount }, (_, index) => (
            <div key={index} className='flex items-center gap-2.5'>
              <Skeleton className='size-8 shrink-0 rounded-lg' />
              <div className='flex-1 space-y-1.5'>
                <Skeleton className='h-2.5 w-1/2' />
                <Skeleton className='h-3.5 w-3/4' />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className='flex shrink-0 items-center justify-between gap-4 border-t p-4 sm:p-5 md:w-60 md:flex-col md:items-stretch md:justify-center md:border-t-0 md:border-l'>
        <div className='space-y-2'>
          <Skeleton className='h-2.5 w-12' />
          <Skeleton className='h-7 w-32 rounded-lg' />
        </div>
        <Skeleton className='h-9 w-24 rounded-lg md:w-full' />
      </div>
    </div>
  )
}

export default ApplicationCardSkeleton
