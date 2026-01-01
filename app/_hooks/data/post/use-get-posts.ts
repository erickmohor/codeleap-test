import { useInfiniteQuery } from '@tanstack/react-query'

import { postService } from '@/app/_services/post/postService'

interface useGetPostsProps {
  limit?: number
  offset?: number
}

export function useGetPosts({ limit = 10, offset = 0 }: useGetPostsProps = {}) {
  return useInfiniteQuery({
    queryKey: ['posts'],
    queryFn: async ({ pageParam = offset }) => {
      const { results, next } = await postService.getPosts({
        offset: pageParam,
        limit,
      })

      let nextPage = null
      if (next) {
        const url = new URL(next)
        nextPage = Number(url.searchParams.get('offset'))
      }

      return { posts: results, nextPage }
    },
    getNextPageParam: (lastPage) => {
      return lastPage.nextPage
    },
    initialPageParam: offset,
  })
}
