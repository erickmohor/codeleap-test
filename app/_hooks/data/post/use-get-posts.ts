import { useQuery } from '@tanstack/react-query'

import { postService } from '@/app/_services/post/postService'

export function useGetPosts() {
  return useQuery({
    queryKey: ['posts'],
    queryFn: async () => {
      const { results } = await postService.getPosts()

      console.log('Fetched Posts: ', results)

      return { posts: results }
    },
  })
}
