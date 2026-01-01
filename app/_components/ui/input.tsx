import { InputHTMLAttributes } from 'react'
import { twMerge } from 'tailwind-merge'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  errorMessage?: string
  customClassName?: string
}

export function Input({
  label,
  errorMessage,
  customClassName,
  ...props
}: InputProps) {
  return (
    <div>
      {label && (
        <label className="mb-2 block text-sm font-normal text-black sm:text-base">
          {label}
        </label>
      )}
      <input
        type="text"
        className={twMerge(
          'border-gray-375 focus:ring-gray-375 placeholder:text-gray-350 w-full rounded-md border px-3 py-2 text-sm font-normal text-gray-400 focus:ring focus:outline-none',
          customClassName,
        )}
        {...props}
      />
      {errorMessage && (
        <p className="mt-1 text-sm text-red-500">{errorMessage}</p>
      )}
    </div>
  )
}
