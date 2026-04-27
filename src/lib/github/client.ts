import { CONTRIBUTION_QUERY } from './queries'
import type { GithubContributionData, PullRequestStats, RepoContribCount } from './types'

interface GithubGraphQlResponse {
  data?: {
    user?: {
      contributionsCollection?: {
        totalCommitContributions: number
        totalPullRequestContributions: number
        totalPullRequestReviewContributions: number
        contributionCalendar: {
          weeks: Array<{
            contributionDays: Array<{ contributionCount: number }>
          }>
        }
        commitContributionsByRepository: Array<{
          repository: { nameWithOwner: string }
          contributions: { totalCount: number }
        }>
        pullRequestContributionsByRepository: Array<{
          repository: { nameWithOwner: string }
          contributions: {
            totalCount: number
            nodes: Array<{
              pullRequest: PullRequestStats
            }>
          }
        }>
        pullRequestReviewContributionsByRepository: Array<{
          repository: { nameWithOwner: string }
          contributions: { totalCount: number }
        }>
      }
    }
  }
  errors?: Array<{ message: string }>
}

const parseRepoCounts = (
  repositories: Array<{ repository: { nameWithOwner: string }; contributions: { totalCount: number } }>,
): RepoContribCount[] =>
  repositories.map((entry) => ({
    nameWithOwner: entry.repository.nameWithOwner,
    count: entry.contributions.totalCount,
  }))

export async function getGithubUser(token: string): Promise<{ login: string; avatarUrl: string }> {
  const res = await fetch('https://api.github.com/user', {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
    },
  })

  if (!res.ok) {
    throw new Error('Failed to fetch GitHub user profile.')
  }

  const data = (await res.json()) as { login: string; avatar_url: string }
  return { login: data.login, avatarUrl: data.avatar_url }
}

export async function fetchGithubContributions(
  token: string,
  login: string,
  from: string,
  to: string,
): Promise<GithubContributionData> {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      query: CONTRIBUTION_QUERY,
      variables: { login, from, to },
    }),
  })

  if (!res.ok) {
    throw new Error('GitHub API request failed. Please try again in a moment.')
  }

  const result = (await res.json()) as GithubGraphQlResponse

  if (result.errors?.length) {
    throw new Error(result.errors[0].message)
  }

  const collection = result.data?.user?.contributionsCollection
  if (!collection) {
    throw new Error('No contribution data found for this account and period.')
  }

  const prStats = collection.pullRequestContributionsByRepository.flatMap((repo) =>
    repo.contributions.nodes.map((node) => node.pullRequest),
  )

  const contributionDays = collection.contributionCalendar.weeks.flatMap((week) =>
    week.contributionDays.map((day) => day.contributionCount),
  )

  return {
    commits: collection.totalCommitContributions,
    pullRequests: collection.totalPullRequestContributions,
    reviews: collection.totalPullRequestReviewContributions,
    contributionDays,
    commitRepos: parseRepoCounts(collection.commitContributionsByRepository),
    prRepos: parseRepoCounts(collection.pullRequestContributionsByRepository),
    reviewRepos: parseRepoCounts(collection.pullRequestReviewContributionsByRepository),
    pullRequestStats: prStats,
  }
}
