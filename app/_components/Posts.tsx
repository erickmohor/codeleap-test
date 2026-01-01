'use client'
import { useMemo, useState } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component'

import { useUserStore } from '../_stores/user-store'
import { usePostStore } from '../_stores/post-store'
import { useGetPosts } from '../_hooks/data/post/use-get-posts'
import { useDeletePost } from '../_hooks/data/post/use-delete-post'

import { Post } from './Post'
import { IPost } from '../_@types/post'
import SkeletonPosts from './SkeletonPosts'
import { DeleteModal } from './DeleteModal'
import { EditPostModal } from './EditPostModal'

interface SelectedPostProps extends IPost {
  action: 'delete' | 'edit'
}

export default function Posts() {
  const [selectedPost, setSelectedPost] = useState<SelectedPostProps | null>(
    null,
  )
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false)

  const { username: loggedInUsername } = useUserStore()
  const { favorites } = usePostStore()

  const {
    data,
    isPending: isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useGetPosts({})

  const posts = useMemo(
    () => data?.pages.flatMap((page) => page.posts) ?? [],
    [data],
  )

  const filteredPosts = useMemo(
    () =>
      showOnlyFavorites
        ? posts.filter((post) => favorites.includes(post.id))
        : posts,
    [showOnlyFavorites, posts, favorites],
  )

  const { mutate: deletePost, isPending: isDeleting } = useDeletePost()

  const handleCloseDeleteModal = () => {
    if (!isDeleting) setSelectedPost(null)
  }

  if (isLoading) {
    return <SkeletonPosts />
  }

  return (
    <main className="flex flex-col gap-6 px-6 pb-10">
      <div className="mb-4 flex gap-2 text-sm font-medium transition-all duration-1500">
        <button
          onClick={() => setShowOnlyFavorites(false)}
          className={`cursor-pointer rounded-full px-6 py-2 ${
            !showOnlyFavorites
              ? 'border-2 border-gray-300 bg-gray-200 text-gray-700 shadow-md'
              : 'text-gray-370 border-2 border-gray-100 bg-gray-100 hover:bg-gray-200'
          }`}
        >
          All
        </button>
        <button
          onClick={() => setShowOnlyFavorites(true)}
          className={`cursor-pointer rounded-full px-6 py-2 ${
            showOnlyFavorites
              ? 'border-2 border-gray-300 bg-gray-200 text-gray-700 shadow-md'
              : 'text-gray-370 border-2 border-gray-100 bg-gray-100 hover:bg-gray-200'
          }`}
        >
          Favorites
        </button>
      </div>

      {showOnlyFavorites && filteredPosts.length === 0 && !isLoading && (
        <p className="text-center text-gray-500">No favorites found.</p>
      )}

      {!showOnlyFavorites && posts.length === 0 && (
        <p className="text-center text-gray-500">No posts available.</p>
      )}

      <InfiniteScroll
        dataLength={filteredPosts.length}
        next={fetchNextPage}
        hasMore={!showOnlyFavorites && !!hasNextPage}
        loader={!showOnlyFavorites ? <SkeletonPosts /> : null}
        scrollThreshold={0.95}
        style={{
          overflow: 'visible',
          gap: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {filteredPosts.map((post) => (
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
