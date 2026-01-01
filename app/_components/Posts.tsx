'use client'
import { useState } from 'react'
import { IPost } from '../_@types/post'
import { Post } from './Post'
import { DeleteModal } from './DeleteModal'
import { EditPostModal } from './EditPostModal'

const posts = [
  {
    id: 1,
    title: 'My First Post at CodeLeap Network!',
    username: 'Victor',
    content: `Curabitur suscipit suscipit tellus. Phasellus consectetuer vestibulum elit. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Maecenas egestas arcu quis ligula mattis placerat. Duis vel nibh at velit scelerisque suscipit.

Duis lobortis massa imperdiet quam. Aenean posuere, tortor sed cursus feugiat, nunc augue blandit nunc, eu sollicitudin urna dolor sagittis lacus. Fusce a quam. Nullam vel sem. Nullam cursus lacinia erat.`,
    created_datetime: '2023-10-01T10:00:00Z',
  },
  {
    id: 2,
    title: 'My Second Post at CodeLeap Network!',
    username: 'Alice',
    content: 'Excited to join this community!',
    created_datetime: '2023-10-02T12:30:00Z',
  },
  {
    id: 3,
    username: 'Bob',
    title:
      'My Second Post at CodeLeap Network! My Second Post at CodeLeap Network!',
    content: 'Looking forward to connecting with you all.',
    created_datetime: '2023-10-03T15:45:00Z',
  },
]

interface SelectedPostProps extends IPost {
  action: 'delete' | 'edit'
}

export default function Posts() {
  const [selectedPost, setSelectedPost] = useState<SelectedPostProps | null>(
    null,
  )

  return (
    <main className="flex flex-col gap-6 px-6 pb-10">
      {posts.map((post) => (
        <Post
          key={post.id}
          id={post.id}
          username={post.username}
          title={post.title}
          content={post.content}
          created_datetime={post.created_datetime}
          onDelete={(action, data) => setSelectedPost({ action, ...data })}
          onEdit={(action, data) => setSelectedPost({ action, ...data })}
        />
      ))}

      <DeleteModal
        isOpen={
          selectedPost?.id && selectedPost?.action === 'delete' ? true : false
        }
        onCancel={() => setSelectedPost(null)}
        onDelete={() => console.log('delete id: ', selectedPost?.id)}
        onOpenChange={() => setSelectedPost(null)}
        title="Are you sure you want to delete this item?"
      />

      <EditPostModal
        data={selectedPost}
        isOpen={
          selectedPost?.id && selectedPost?.action === 'edit' ? true : false
        }
        onCancel={() => setSelectedPost(null)}
        onOpenChange={() => setSelectedPost(null)}
      />
    </main>
  )
}
