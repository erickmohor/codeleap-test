import { toast } from 'sonner'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { CreatePostSchema } from '@/app/_validations/post'
import { postService } from '@/app/_services/post/postService'

interface UseUpdatePostProps {
  onSuccess?: () => void
  onError?: (error: unknown) => void
}

export function useUpdatePost({ onSuccess, onError }: UseUpdatePostProps) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: ['update-post'],
    mutationFn: async ({
      id,
      data,
    }: {
      id: number
      data: CreatePostSchema
    }) => {
      const post = await postService.updatePost({
        id,
        title: data.title,
        content: data.content,
      })

      return post
    },
    onSuccess: () => {
      if (onSuccess) onSuccess()

      queryClient.invalidateQueries({ queryKey: ['posts'] })
      toast.success('Post updated successfully!')
    },

    onError: (error) => {
      // console.error('Error updating post:', error)
      if (onError) onError(error)

      toast.error('Failed to update post. Please try again.')
    },
  })
}
