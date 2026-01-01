'use client'
import { useState } from 'react'

import { useUserStore } from '../_stores/user-store'
import { useGetPosts } from '../_hooks/data/post/use-get-posts'

import { Post } from './Post'
import { IPost } from '../_@types/post'
import SkeletonPosts from './SkeletonPosts'
import { DeleteModal } from './DeleteModal'
import { EditPostModal } from './EditPostModal'
import { useDeletePost } from '../_hooks/data/post/use-delete-post'

interface SelectedPostProps extends IPost {
  action: 'delete' | 'edit'
}

export default function Posts() {
  const [selectedPost, setSelectedPost] = useState<SelectedPostProps | null>(
    null,
  )

  const { username: loggedInUsername } = useUserStore()

  const { data, isLoading } = useGetPosts()
  const { mutate: deletePost, isPending } = useDeletePost()

  if (isLoading) {
    return <SkeletonPosts />
  }

  return (
    <main className="flex flex-col gap-6 px-6 pb-10">
      {data?.posts &&
        data.posts.length > 0 &&
        data.posts.map((post) => (
          <Post
            key={post.id}
            id={post.id}
            username={post.username}
            title={post.title}
            content={post.content}
            created_datetime={post.created_datetime}
            loggedInUsername={loggedInUsername}
            onDelete={(action, data) => setSelectedPost({ action, ...data })}
            onEdit={(action, data) => setSelectedPost({ action, ...data })}
            isActionLoading={isPending}
          />
        ))}

      {data?.posts.length === 0 && (
        <p className="text-center text-gray-500">No posts available.</p>
      )}

      <DeleteModal
        title="Are you sure you want to delete this item?"
        isOpen={
          selectedPost?.id && selectedPost?.action === 'delete' ? true : false
        }
        onOpenChange={() => setSelectedPost(null)}
        onCancel={() => setSelectedPost(null)}
        onDelete={() => selectedPost?.id && deletePost(selectedPost.id)}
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
