export interface IPost {
  id: number
  username: string
  created_datetime: string | Date
  title: string
  content: string
}

export interface ICreatePost {
  username: string
  title: string
  content: string
}

export interface IUpdatePost {
  id: number
  title: string
  content: string
}

export interface IGetPostsResponse {
  count: number
  /**
   * Example: process.env.NEXT_PUBLIC_API_URL/?limit=10&offset=10",
   */
  next: string | null
  previous: null
  results: IPost[]
}
