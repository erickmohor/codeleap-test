import { SquarePen, Trash2 } from 'lucide-react'

import { IPost } from '../_@types/post'
import { formatPostDate } from '../_helpers/date'

interface PostProps extends IPost {
  onDelete?: (action: 'delete', data: IPost) => void
  onEdit?: (action: 'edit', data: IPost) => void
}

export function Post({
  id,
  username,
  title,
  content,
  created_datetime,
  onDelete,
  onEdit,
}: PostProps) {
  return (
    <div key={id} className="border-gray-370 rounded-xl border">
      <div className="bg-blue-450 flex items-center justify-between rounded-t-xl p-3 sm:p-6">
        <h2 className="text-base font-bold text-white sm:text-xl">{title}</h2>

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
              onEdit('edit', { id, username, title, content, created_datetime })
            }
          >
            <SquarePen
              size={20}
              className="hover:text-gray-350 cursor-pointer text-white"
            />
          </button>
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
