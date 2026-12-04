import type { SVGProps } from 'react'

const WheelIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth={2.25}
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
    {...props}
  >
    <circle cx='12' cy='12' r='10' />
    <circle cx='12' cy='12' r='2.5' />
    <path d='M12 9.5V4.5' />
    <path d='M14.4 11.2l4.7-1.5' />
    <path d='M13.5 14l2.9 4' />
    <path d='M10.5 14l-2.9 4' />
    <path d='M9.6 11.2L4.9 9.7' />
  </svg>
)

export default WheelIcon
