import { TriangleAlert } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const noticeKeys = ['customsClearance.notices.importDuty', 'customsClearance.notices.registration'] as const

const CustomsNotices = () => {
  const { t } = useTranslation()

  return (
    <ul className='flex flex-col gap-3'>
      {noticeKeys.map((key) => (
        <li key={key} role='note' className='flex items-start gap-3 rounded-xl border border-warning/25 bg-warning/5 p-4'>
          <TriangleAlert aria-hidden='true' className='mt-0.5 size-4.5 shrink-0 text-warning' />
          <p className='text-xs leading-relaxed text-muted-foreground sm:text-sm'>{t(key)}</p>
        </li>
      ))}
    </ul>
  )
}

export default CustomsNotices
