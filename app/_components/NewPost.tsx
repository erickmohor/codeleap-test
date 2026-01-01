'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { Textarea } from './ui/textarea'
import { Button } from '@/app/_components/Button'
import { Input } from '@/app/_components/ui/input'
import { createPostSchema, CreatePostSchema } from '../_validations/post'
import { useCreatePost } from '../_hooks/data/post/use-create-post'

export default function NewPost() {
  const {
    register,
    formState: { errors, isValid },
    handleSubmit,
    reset,
  } = useForm<CreatePostSchema>({
    resolver: zodResolver(createPostSchema),
  })

  const { mutate: createPost, isPending } = useCreatePost({
    onSuccess: () => {
      reset()
    },
  })

  return (
    <div className="flex items-center justify-between px-6">
      <form
        onSubmit={handleSubmit((data) => createPost(data))}
        className="border-gray-370 flex w-full flex-col gap-6 rounded-2xl border bg-white p-6"
      >
        <h1 className="text-lg font-bold text-black sm:text-xl">
          What’s on your mind?
        </h1>

        <Input
          type="text"
          label="Title"
          placeholder="Hello world"
          required
          errorMessage={errors.title?.message}
          {...register('title')}
        />

        <Textarea
          label="Content"
          placeholder="Content here"
          required
          errorMessage={errors.content?.message}
          {...register('content')}
        />

        <div className="flex justify-end">
          <Button
            type="submit"
            label="Create"
            disabled={!isValid || isPending}
            isLoading={isPending}
            customClassName="w-[115px]"
          />
        </div>
      </form>
    </div>
  )
}
