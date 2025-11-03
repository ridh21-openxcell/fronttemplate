import * as React from 'react'

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  onCheckedChange?: (checked: boolean) => void
}

export const Checkbox = React.forwardRef<HTMLInputElement, Props>(({ className = '', onCheckedChange, ...props }, ref) => {
  return (
    <input
      ref={ref}
      type="checkbox"
      className={`h-4 w-4 rounded border border-input text-primary focus:ring-2 focus:ring-ring ${className}`}
      onChange={(e) => onCheckedChange?.(e.target.checked)}
      {...props}
    />
  )
})
Checkbox.displayName = 'Checkbox'

