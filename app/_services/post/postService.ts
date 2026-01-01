import { api } from '@/app/_lib/api'
import {
  ICreatePost,
  IGetPostsResponse,
  IPost,
  IUpdatePost,
} from '@/app/_@types/post'

async function createPost({
  username,
  title,
  content,
}: ICreatePost): Promise<IPost> {
  const { data } = await api.post('/', { username, title, content })

  console.log('Post Service - Create Post: ', data)

  return data
}

async function getPosts({
  limit = 10,
  offset = 0,
}: {
  limit?: number
  offset?: number
}): Promise<IGetPostsResponse> {
  const { data } = await api.get('/', {
    params: {
      limit,
      offset,
    },
  })

  console.log('Post Service - Get Posts: ', data)

  return data
}

async function updatePost({ id, title, content }: IUpdatePost): Promise<IPost> {
  const { data } = await api.patch(`/${id}/`, { title, content })
  console.log('Post Service - Update Post: ', data)

  return data
}

async function deletePost(id: number): Promise<void> {
  await api.delete(`/${id}/`)
  console.log(`Post Service - Delete Post with ID: ${id}`)
}

export const postService = {
  createPost,
  getPosts,
  updatePost,
  deletePost,
}
