import type { AggregatedMetrics } from '../../lib/github/types'

export type StoryTemplateId = 'velocity' | 'minimalGrid' | 'neonCode'

export interface StoryTemplateProps {
  metrics: AggregatedMetrics
  githubLogin: string
  includeReviews: boolean
}
