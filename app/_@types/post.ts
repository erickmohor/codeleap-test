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
  title: string
  content: string
}

export interface IGetPostsResponse {
  count: number
  next: null
  previous: null
  results: IPost[]
}
