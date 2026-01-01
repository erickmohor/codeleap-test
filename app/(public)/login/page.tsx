'use client'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { useUserStore } from '@/app/_stores/user-store'
import { loginSchema, LoginSchema } from '../../_validations/login'

import { Input } from '@/app/_components/ui/input'
import { Button } from '@/app/_components/Button'

export default function LoginPage() {
  const { signIn } = useUserStore()
  const router = useRouter()

  const {
    register,
    formState: { errors, isValid },
    handleSubmit,
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  })

  async function handleSignIn(data: LoginSchema) {
    await signIn({ username: data.username })

    router.replace('/posts')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-200 p-3">
      <form
        onSubmit={handleSubmit(handleSignIn)}
        className="border-gray-350 flex w-full max-w-125 flex-col rounded-2xl border bg-white p-6"
      >
        <h1 className="mb-6 text-lg font-bold text-black sm:text-xl">
          Welcome to CodeLeap network!
        </h1>

        <div className="mb-4">
          <Input
            type="text"
            label="Please enter your username"
            placeholder="John doe"
            required
            errorMessage={errors.username?.message}
            {...register('username')}
          />
        </div>

        <div className="flex justify-end">
          <Button type="submit" label="ENTER" disabled={!isValid} />
        </div>
      </form>
    </div>
  )
}
