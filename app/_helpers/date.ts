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

  const addHoursToDate = addHours(parsedDate, 3)

  if (isToday(addHoursToDate)) {
    const timeAgo = formatDistanceToNow(addHoursToDate, {
      addSuffix: true,
      locale: enUS,
    })
    return timeAgo
  } else {
    const formattedDate = format(addHoursToDate, 'MMM dd, yyyy')
    const formattedTime = format(addHoursToDate, 'hh:mm a')
    return `${formattedDate} • ${formattedTime}`
  }
}
