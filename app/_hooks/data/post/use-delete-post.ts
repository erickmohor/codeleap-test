import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { postService } from '@/app/_services/post/postService'

export function useDeletePost() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: ['deletePost'],
    mutationFn: async (id: number) => await postService.deletePost(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
      toast.success('Post deleted successfully!')
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onError: (error) => {
      // console.error('Error deleting post:', error)
      toast.error('Failed to delete post. Please try again.')
    },
  })
}
