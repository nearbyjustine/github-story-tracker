export const CONTRIBUTION_QUERY = `
query ContributionPulse($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    contributionsCollection(from: $from, to: $to) {
      contributionCalendar {
        weeks {
          contributionDays {
            contributionCount
          }
        }
      }
      totalCommitContributions
      totalPullRequestContributions
      totalPullRequestReviewContributions
      commitContributionsByRepository(maxRepositories: 10) {
        repository {
          nameWithOwner
        }
        contributions {
          totalCount
        }
      }
      pullRequestContributionsByRepository(maxRepositories: 10) {
        repository {
          nameWithOwner
        }
        contributions(first: 20) {
          nodes {
            pullRequest {
              additions
              deletions
              mergedAt
            }
          }
          totalCount
        }
      }
      pullRequestReviewContributionsByRepository(maxRepositories: 10) {
        repository {
          nameWithOwner
        }
        contributions {
          totalCount
        }
      }
    }
  }
}
`
