export type TimeRange = 'day' | 'week' | 'month'

export interface RangeWindow {
  from: string
  to: string
}

export interface RepoContribCount {
  nameWithOwner: string
  count: number
}

export interface PullRequestStats {
  additions: number
  deletions: number
  mergedAt: string | null
}

export interface GithubContributionData {
  commits: number
  pullRequests: number
  reviews: number
  contributionDays: number[]
  commitRepos: RepoContribCount[]
  prRepos: RepoContribCount[]
  reviewRepos: RepoContribCount[]
  pullRequestStats: PullRequestStats[]
}

export interface AggregatedMetrics {
  commits: number
  pullRequests: number
  reviews: number
  linesAdded: number
  linesRemoved: number
  mergedPrs: number
  streakDays: number
  topRepos: Array<{ repo: string; score: number }>
  rangeLabel: string
}
