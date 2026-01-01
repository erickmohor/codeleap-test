import {
  addHours,
  format,
  formatDistanceToNow,
  isToday,
  isValid,
} from 'date-fns'
import { enUS } from 'date-fns/locale'

export function formatPostDate(date: Date | string) {
  const parsedDate = typeof date === 'string' ? new Date(date) : date

  if (!isValid(parsedDate)) {
    return 'Invalid date'
  }

  if (isToday(parsedDate)) {
    const timeAgo = formatDistanceToNow(parsedDate, {
      addSuffix: true,
      locale: enUS,
    })
    return timeAgo
  } else {
    const formattedDate = format(parsedDate, 'MMM dd, yyyy')
    const formattedTime = format(parsedDate, 'hh:mm a')
    return `${formattedDate} • ${formattedTime}`
  }
}
