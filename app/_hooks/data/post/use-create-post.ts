import { toast } from 'sonner'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useUserStore } from '@/app/_stores/user-store'
import { CreatePostSchema } from '@/app/_validations/post'
import { postService } from '@/app/_services/post/postService'

export function useCreatePost() {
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
      queryClient.invalidateQueries({ queryKey: ['posts'] })
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onError: (error) => {
      // console.error('Error creating post:', error)
      toast.error('Failed to create post. Please try again.')
    },
  })
}
