import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { Input } from './ui/input'
import { IPost } from '../_@types/post'
import { Textarea } from './ui/textarea'
import { createPostSchema, CreatePostSchema } from '../_validations/post'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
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

  async function handleUpdatePost(formData: CreatePostSchema) {
    console.log('Updated data: ', formData)
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="mb-2">
            Edit item - {data?.title}
          </AlertDialogTitle>
          <AlertDialogDescription className="space-y-6">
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
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            onClick={onCancel}
            className="border-gray-370 h-8 cursor-pointer px-8 hover:bg-gray-100"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleSubmit(handleUpdatePost)}
            className="bg-green-450 h-8 cursor-pointer px-8 text-white hover:bg-green-400"
            disabled={!isValid}
          >
            Salvar
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
