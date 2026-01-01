import { toast } from 'sonner'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useUserStore } from '@/app/_stores/user-store'
import { CreatePostSchema } from '@/app/_validations/post'
import { postService } from '@/app/_services/post/postService'

interface UseCreatePostProps {
  onSuccess?: () => void
  onError?: (error: unknown) => void
}

export function useCreatePost({ onSuccess, onError }: UseCreatePostProps) {
  const { username } = useUserStore()
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: ['create-post'],
    mutationFn: async (data: CreatePostSchema) => {
      if (!username) {
        throw new Error('Username is required to create a post')
      }

      const post = await postService.createPost({
        username,
        title: data.title,
        content: data.content,
      })

      return post
    },
    onSuccess: () => {
      if (onSuccess) onSuccess()

      queryClient.invalidateQueries({ queryKey: ['posts'] })
      toast.success('Post created successfully!')
    },

    onError: (error) => {
      if (onError) onError(error)
      // console.error('Error creating post:', error)
      toast.error('Failed to create post. Please try again.')
    },
  })
}
