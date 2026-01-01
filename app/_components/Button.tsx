import { ButtonHTMLAttributes } from 'react'
import { twMerge } from 'tailwind-merge'
import { Loading } from './ui/loading'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string
  customClassName?: string
  isLoading?: boolean
}

export function Button({
  label,
  customClassName,
  disabled,
  isLoading,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={twMerge(
        'bg-blue-450 text-primary-foreground hover:bg-blue-450/90 w-auto cursor-pointer rounded-md px-8 py-1 font-semibold transition',
        disabled && 'bg-gray-350 hover:bg-gray-350 cursor-not-allowed',
        customClassName,
      )}
      {...props}
    >
      {!isLoading && label}
      {isLoading && <Loading size="xs" color="white" />}
    </button>
  )
}
