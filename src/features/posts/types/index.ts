export interface Post {
  id: string
  user_id: string
  title: string
  content: string
  published: boolean
  created_at: string
  updated_at: string
  profiles?: {
    username: string
    avatar_url: string
  }
}

export interface CreatePostInput {
  title: string
  content: string
  published?: boolean
}

export interface UpdatePostInput {
  title?: string
  content?: string
  published?: boolean
}
