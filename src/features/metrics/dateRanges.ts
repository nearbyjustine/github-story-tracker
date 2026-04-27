import { endOfDay, endOfMonth, endOfWeek, formatISO, startOfDay, startOfMonth, startOfWeek } from 'date-fns'
import type { RangeWindow, TimeRange } from '../../lib/github/types'

export function getRangeWindow(range: TimeRange): RangeWindow {
  const now = new Date()

  if (range === 'day') {
    return {
      from: formatISO(startOfDay(now)),
      to: formatISO(endOfDay(now)),
    }
  }

  if (range === 'week') {
    return {
      from: formatISO(startOfWeek(now, { weekStartsOn: 1 })),
      to: formatISO(endOfWeek(now, { weekStartsOn: 1 })),
    }
  }

  return {
    from: formatISO(startOfMonth(now)),
    to: formatISO(endOfMonth(now)),
  }
}

export const RANGE_LABEL: Record<TimeRange, string> = {
  day: 'Today',
  week: 'This week',
  month: 'This month',
}
