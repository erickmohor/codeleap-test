import { TextareaHTMLAttributes } from 'react'
import { twMerge } from 'tailwind-merge'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  errorMessage?: string
  customClassName?: string
}

export function Textarea({
  label,
  errorMessage,
  customClassName,
  ...props
}: TextareaProps) {
  return (
    <div>
      {label && (
        <label className="mb-2 block text-sm font-normal text-black sm:text-base">
          {label}
        </label>
      )}
      <textarea
        className={twMerge(
          'border-gray-375 focus:ring-gray-375 placeholder:text-gray-350 w-full rounded-md border px-3 py-2 text-sm font-normal text-gray-400 focus:ring focus:outline-none',
          customClassName,
        )}
        rows={5}
        cols={33}
        {...props}
      />
      {errorMessage && (
        <p className="mt-1 text-sm text-red-500">{errorMessage}</p>
      )}
    </div>
  )
}
