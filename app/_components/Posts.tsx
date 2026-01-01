'use client'
import { useState } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component'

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

  const {
    data,
    isPending: isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useGetPosts({})

  const posts = data?.pages.flatMap((page) => page.posts) ?? []

  const { mutate: deletePost, isPending: isDeleting } = useDeletePost()

  const handleCloseDeleteModal = () => {
    if (!isDeleting) setSelectedPost(null)
  }

  if (isLoading) {
    return <SkeletonPosts />
  }

  return (
    <main className="flex flex-col gap-6 px-6 pb-10">
      {posts.length === 0 && (
        <p className="text-center text-gray-500">No posts available.</p>
      )}

      <InfiniteScroll
        dataLength={posts.length}
        next={fetchNextPage}
        hasMore={!!hasNextPage}
        loader={<SkeletonPosts />}
        scrollThreshold={0.95}
        style={{
          overflow: 'visible',
          gap: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {posts.map((post) => (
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
          />
        ))}
      </InfiniteScroll>

      {isFetchingNextPage && <SkeletonPosts />}

      <DeleteModal
        title="Are you sure you want to delete this item?"
        isOpen={
          selectedPost?.id && selectedPost?.action === 'delete' ? true : false
        }
        onOpenChange={handleCloseDeleteModal}
        onCancel={handleCloseDeleteModal}
        onDelete={() => selectedPost?.id && deletePost(selectedPost.id)}
        isLoading={isDeleting}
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
