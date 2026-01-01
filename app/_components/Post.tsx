import { Heart, SquarePen, Trash2 } from 'lucide-react'
import { twMerge } from 'tailwind-merge'

import { formatPostDate } from '../_helpers/date'

import { IPost } from '../_@types/post'
import { usePostStore } from '../_stores/post-store'

interface PostProps extends IPost {
  loggedInUsername: string | null
  onDelete?: (action: 'delete', data: IPost) => void
  onEdit?: (action: 'edit', data: IPost) => void
}

export function Post({
  id,
  username,
  title,
  content,
  created_datetime,
  loggedInUsername,
  onDelete,
  onEdit,
}: PostProps) {
  const { isFavorite, toggleFavorite } = usePostStore()

  return (
    <div key={id} className="border-gray-370 rounded-xl border">
      <div className="bg-blue-450 flex items-center justify-between gap-4 rounded-t-xl p-3 sm:p-6">
        <h2 className="text-base font-bold text-white sm:text-xl">{title}</h2>

        <div className="flex w-full max-w-27.5 flex-wrap items-center justify-end gap-x-6 gap-y-2">
          <button onClick={() => toggleFavorite(id)}>
            <Heart
              size={20}
              className={twMerge(
                'hover:fill-red-450 hover:text-red-450 cursor-pointer text-white',
                isFavorite(id) && 'fill-red-450 text-red-450',
              )}
            />
          </button>

          {loggedInUsername === username && (
            <>
              <button
                onClick={() =>
                  onEdit &&
                  onEdit('edit', {
                    id,
                    username,
                    title,
                    content,
                    created_datetime,
                  })
                }
              >
                <SquarePen
                  size={20}
                  className="hover:text-gray-350 cursor-pointer text-white"
                />
              </button>

              <button
                onClick={() =>
                  onDelete &&
                  onDelete('delete', {
                    id,
                    username,
                    title,
                    content,
                    created_datetime,
                  })
                }
              >
                <Trash2
                  size={20}
                  className="cursor-pointer text-white hover:text-red-300"
                />
              </button>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-4 p-6">
        <div className="text-gray-375 flex flex-wrap items-center justify-between gap-2 text-sm sm:text-lg">
          <span className="font-bold">{`@${username}`}</span>

          <span className="font-normal">
            {formatPostDate(created_datetime)}
          </span>
        </div>

        <p className="text-base text-black sm:text-lg">{content}</p>
      </div>
    </div>
  )
}
