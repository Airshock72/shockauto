import { cn } from 'src/core/lib/utils'
import useSegmentedSwitch from 'src/core/hooks/switchers/useSegmentedSwitch.ts'
import type { SegmentedSwitchProps } from 'src/core/types/switch.ts'

const SegmentedSwitch = <T extends string>({
  name,
  label,
  value,
  options,
  disabled = false,
  className,
  onValueChange
}: SegmentedSwitchProps<T>) => {
  const { activeIndex, handleKeyDown } = useSegmentedSwitch({ value, options, onValueChange })

  return (
    <div
      role='radiogroup'
      aria-label={label}
      aria-disabled={disabled}
      onKeyDown={handleKeyDown}
      className={cn(
        'relative flex h-11 shrink-0 items-center rounded-lg border border-input bg-muted/40 p-1 short:h-10',
        'transition-[border-color,box-shadow] duration-300 ease-fluid focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/15',
        disabled ? 'cursor-not-allowed bg-muted opacity-60' : 'hover:border-primary/40',
        className
      )}
    >
      <input type='hidden' name={name} value={value} />

      <span
        aria-hidden='true'
        className='absolute inset-y-1 left-1 rounded-md bg-primary shadow-glow transition-transform duration-400 ease-spring'
        style={{ width: `calc((100% - 0.5rem) / ${options.length})`, transform: `translateX(${activeIndex * 100}%)` }}
      />

      {options.map((option, index) => {
        const isChecked = index === activeIndex

        return (
          <button
            key={option.value}
            type='button'
            role='radio'
            data-value={option.value}
            aria-checked={isChecked}
            aria-label={option.title}
            title={option.title}
            tabIndex={isChecked ? 0 : -1}
            disabled={disabled}
            onClick={() => onValueChange(option.value)}
            className={cn(
              'relative z-10 flex h-full min-w-10 flex-1 items-center justify-center rounded-md px-2.5 text-sm font-semibold outline-none',
              'transition-colors duration-300 disabled:cursor-not-allowed',
              isChecked ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export default SegmentedSwitch
