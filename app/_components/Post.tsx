import { SquarePen, Trash2 } from 'lucide-react'

import { formatPostDate } from '../_helpers/date'

import { Loading } from './ui/loading'
import { IPost } from '../_@types/post'

interface PostProps extends IPost {
  loggedInUsername: string | null
  onDelete?: (action: 'delete', data: IPost) => void
  onEdit?: (action: 'edit', data: IPost) => void
  isActionLoading?: boolean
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
  isActionLoading = false,
}: PostProps) {
  return (
    <div key={id} className="border-gray-370 rounded-xl border">
      <div className="bg-blue-450 flex items-center justify-between rounded-t-xl p-3 sm:p-6">
        <h2 className="text-base font-bold text-white sm:text-xl">{title}</h2>

        {!isActionLoading && loggedInUsername === username && (
          <div className="flex gap-6">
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
          </div>
        )}

        {isActionLoading && <Loading size="xs" color="white" />}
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
