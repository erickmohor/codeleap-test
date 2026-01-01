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

async function getPosts(): Promise<IGetPostsResponse> {
  const { data } = await api.get('/')

  console.log('Post Service - Get Posts: ', data)

  return data
}

async function updatePost(
  id: number,
  { title, content }: IUpdatePost,
): Promise<IPost> {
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
