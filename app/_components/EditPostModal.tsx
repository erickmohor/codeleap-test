import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { twMerge } from 'tailwind-merge'

import { Input } from './ui/input'
import { Loading } from './ui/loading'
import { IPost } from '../_@types/post'
import { Textarea } from './ui/textarea'
import { useUpdatePost } from '../_hooks/data/post/use-update-post'
import { createPostSchema, CreatePostSchema } from '../_validations/post'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/app/_components/ui/alert-dialog'

interface EditPostModalProps {
  data: IPost | null
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  onCancel?: () => void
}

export function EditPostModal({
  data,
  isOpen,
  onOpenChange,
  onCancel,
}: EditPostModalProps) {
  const {
    register,
    formState: { errors, isValid },
    handleSubmit,
    setValue,
  } = useForm<CreatePostSchema>({
    resolver: zodResolver(createPostSchema),
  })

  useEffect(() => {
    if (data) {
      setValue('title', data.title)
      setValue('content', data.content)
    }
  }, [data, setValue])

  const { mutate: updatePost, isPending } = useUpdatePost({
    onSuccess: () => {
      onOpenChange(false)
    },
  })

  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="mb-2">
            Edit item - {data?.title}
          </AlertDialogTitle>
          <div className="space-y-6">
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
          </div>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            onClick={onCancel}
            className="border-gray-370 h-8 cursor-pointer px-8 hover:bg-gray-100"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleSubmit(
              (formData) =>
                data?.id && updatePost({ id: data.id, data: formData }),
            )}
            className={twMerge(
              'bg-green-450 h-8 cursor-pointer px-8 text-white hover:bg-green-400',
              (!isValid || isPending) &&
                'bg-gray-350 hover:bg-gray-350 cursor-not-allowed',
            )}
            disabled={!isValid || isPending}
          >
            {isPending ? <Loading size="xs" color="white" /> : 'Salvar'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
