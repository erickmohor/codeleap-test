import { ButtonHTMLAttributes } from 'react'
import { twMerge } from 'tailwind-merge'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string
  customClassName?: string
}

export function Button({
  label,
  customClassName,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      type="submit"
      className={twMerge(
        'bg-blue-450 text-primary-foreground hover:bg-blue-450/90 w-auto cursor-pointer rounded-md px-7 py-1.5 font-semibold transition',
        disabled && 'cursor-not-allowed opacity-50',
        customClassName,
      )}
      {...props}
    >
      {label}
    </button>
  )
}
