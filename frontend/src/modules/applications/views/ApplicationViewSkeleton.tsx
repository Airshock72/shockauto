import { Skeleton } from 'src/core/components/ui/skeleton.tsx'
import {
  viewHighlightPlaceholderCount,
  viewSpecGroupPlaceholderCount,
  viewSpecRowPlaceholderCount,
  viewThumbnailPlaceholderCount
} from 'src/modules/applications/helpers/applicationView.ts'

const tileClassName = 'rounded-2xl border bg-card/50 p-4 sm:p-5'

const ApplicationViewSkeleton = () => {
  return (
    <div className='space-y-5'>
      <div className='space-y-2.5 rounded-2xl border bg-card/50 p-4 sm:p-5'>
        <Skeleton className='h-8 w-64 max-w-full rounded-lg' />
        <Skeleton className='h-4 w-80 max-w-full' />
      </div>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12'>
        <div className='space-y-2 rounded-2xl border bg-card/50 p-2 sm:col-span-2 lg:col-span-8'>
          <Skeleton className='aspect-[4/3] w-full rounded-xl sm:aspect-video' />
          <div className='flex gap-2.5 p-1'>
            {Array.from({ length: viewThumbnailPlaceholderCount }, (_, index) => (
              <Skeleton key={index} className='aspect-[4/3] w-24 shrink-0 rounded-xl sm:w-28' />
            ))}
          </div>
        </div>
        <div className='grid content-start gap-3 sm:col-span-2 sm:grid-cols-2 lg:col-span-4 lg:flex lg:flex-col'>
          <div className={`${tileClassName} space-y-4`}>
            <Skeleton className='h-3 w-16' />
            <Skeleton className='h-9 w-44 rounded-lg' />
          </div>
          <div className={`${tileClassName} space-y-3`}>
            <div className='flex items-center gap-3'>
              <Skeleton className='size-10 rounded-full' />
              <div className='flex-1 space-y-1.5'>
                <Skeleton className='h-3.5 w-1/2' />
                <Skeleton className='h-3 w-1/3' />
              </div>
            </div>
            <Skeleton className='h-9 w-full rounded-lg' />
          </div>
          <div className='grid grid-cols-2 gap-3 sm:col-span-2 sm:grid-cols-4 lg:flex-1 lg:auto-rows-fr lg:grid-cols-2'>
            <Skeleton className='col-span-2 min-h-15 rounded-2xl' />
            {Array.from({ length: viewHighlightPlaceholderCount }, (_, index) => <Skeleton key={index} className='min-h-15 rounded-2xl' />)}
          </div>
        </div>
        {Array.from({ length: viewSpecGroupPlaceholderCount }, (_, groupIndex) => (
          <div key={groupIndex} className={`${tileClassName} space-y-3.5 sm:col-span-2 lg:col-span-4`}>
            <Skeleton className='h-3 w-32' />
            {Array.from({ length: viewSpecRowPlaceholderCount }, (_, rowIndex) => (
              <div key={rowIndex} className='flex items-center justify-between gap-4'>
                <Skeleton className='h-3.5 w-2/5' />
                <Skeleton className='h-3.5 w-1/4' />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default ApplicationViewSkeleton
