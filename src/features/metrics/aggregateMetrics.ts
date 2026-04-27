import type { AggregatedMetrics, GithubContributionData } from '../../lib/github/types'

export function aggregateMetrics(
  data: GithubContributionData,
  rangeLabel: string,
): AggregatedMetrics {
  const linesAdded = data.pullRequestStats.reduce((total, pr) => total + pr.additions, 0)
  const linesRemoved = data.pullRequestStats.reduce((total, pr) => total + pr.deletions, 0)
  const mergedPrs = data.pullRequestStats.filter((pr) => Boolean(pr.mergedAt)).length

  const streakDays = computeStreak(data.contributionDays)

  const repoScore = new Map<string, number>()
  ;[data.commitRepos, data.prRepos, data.reviewRepos].forEach((collection) => {
    collection.forEach((repo) => {
      const current = repoScore.get(repo.nameWithOwner) ?? 0
      repoScore.set(repo.nameWithOwner, current + repo.count)
    })
  })

  const topRepos = [...repoScore.entries()]
    .map(([repo, score]) => ({ repo, score }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)

  return {
    commits: data.commits,
    pullRequests: data.pullRequests,
    reviews: data.reviews,
    linesAdded,
    linesRemoved,
    mergedPrs,
    streakDays,
    topRepos,
    rangeLabel,
  }
}

function computeStreak(days: number[]): number {
  let streak = 0
  for (let index = days.length - 1; index >= 0; index -= 1) {
    if (days[index] > 0) {
      streak += 1
      continue
    }
    break
  }
  return streak
}
