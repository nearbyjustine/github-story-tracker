import { useEffect, useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Loader2, LogOut } from 'lucide-react'
import { LoginButton } from './features/auth/LoginButton'
import { DashboardPage } from './features/dashboard/DashboardPage'
import { PeriodTabs } from './features/dashboard/PeriodTabs'
import { aggregateMetrics } from './features/metrics/aggregateMetrics'
import { RANGE_LABEL, getRangeWindow } from './features/metrics/dateRanges'
import { fetchGithubContributions, getGithubUser } from './lib/github/client'
import type { TimeRange } from './lib/github/types'
import { supabase } from './lib/supabase'

interface SessionState {
  token: string
  email: string | null
}

function App() {
  const [session, setSession] = useState<SessionState | null>(null)
  const [range, setRange] = useState<TimeRange>('week')
  const [includeReviews, setIncludeReviews] = useState(true)

  useEffect(() => {
    const bootstrapSession = async () => {
      const { data } = await supabase.auth.getSession()
      const providerToken = data.session?.provider_token
      if (!providerToken) return

      setSession({
        token: providerToken,
        email: data.session?.user?.email ?? null,
      })
    }

    void bootstrapSession()

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      if (!currentSession?.provider_token) {
        setSession(null)
        return
      }
      setSession({
        token: currentSession.provider_token,
        email: currentSession.user.email ?? null,
      })
    })

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [])

  const rangeWindow = useMemo(() => getRangeWindow(range), [range])

  const githubUserQuery = useQuery({
    queryKey: ['github-user', session?.token],
    queryFn: () => getGithubUser(session!.token),
    enabled: Boolean(session?.token),
  })

  const contributionQuery = useQuery({
    queryKey: ['github-metrics', session?.token, githubUserQuery.data?.login, range, rangeWindow.from, rangeWindow.to],
    queryFn: () =>
      fetchGithubContributions(
        session!.token,
        githubUserQuery.data!.login,
        rangeWindow.from,
        rangeWindow.to,
      ),
    enabled: Boolean(session?.token && githubUserQuery.data?.login),
  })

  const aggregated = useMemo(
    () =>
      contributionQuery.data
        ? aggregateMetrics(contributionQuery.data, RANGE_LABEL[range])
        : null,
    [contributionQuery.data, range],
  )

  const loading = githubUserQuery.isLoading || contributionQuery.isLoading
  const errorMessage = githubUserQuery.error?.message ?? contributionQuery.error?.message

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 md:py-10">
      <header className="mb-8 rounded-3xl border border-slate-700 bg-slate-900/60 p-5 md:p-8">
        <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/80">GitHub Story Tracker</p>
        <h1 className="mt-3 text-3xl font-black leading-tight text-white md:text-5xl">
          Turn coding progress into
          <span className="block bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-transparent">
            story-ready cards
          </span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-slate-300 md:text-base">
          Connect with GitHub, inspect your day/week/month activity, and export a 9:16 story image
          for Instagram sharing.
        </p>
      </header>

      {!session && (
        <section className="rounded-3xl border border-slate-700 bg-slate-900/70 p-8 text-center">
          <h2 className="text-xl font-bold text-white">Connect your GitHub account</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
            Sign in with Supabase GitHub OAuth to load your contributions and story templates.
          </p>
          <div className="mt-6">
            <LoginButton />
          </div>
        </section>
      )}

      {session && (
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-700 bg-slate-900/70 p-4">
            <div className="space-y-2">
              <PeriodTabs value={range} onChange={setRange} />
              <p className="text-xs text-slate-400">
                LOC values are estimated from PR metadata and may not include all commit history.
              </p>
            </div>
            <div className="flex items-center gap-3">
              {session.email && <p className="hidden text-xs text-slate-400 sm:block">{session.email}</p>}
              <button
                type="button"
                onClick={() => void handleLogout()}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-3 py-2 text-sm text-slate-200 transition hover:border-rose-400 hover:text-rose-300"
              >
                <LogOut size={16} />
                Sign out
              </button>
            </div>
          </div>

          {loading && (
            <div className="flex min-h-40 items-center justify-center rounded-2xl border border-slate-700 bg-slate-900/70">
              <Loader2 className="animate-spin text-cyan-300" />
            </div>
          )}

          {!loading && errorMessage && (
            <div className="rounded-2xl border border-rose-500/50 bg-rose-950/40 p-4 text-sm text-rose-200">
              {errorMessage}
            </div>
          )}

          {!loading && !errorMessage && aggregated && githubUserQuery.data && (
            <DashboardPage
              metrics={aggregated}
              githubLogin={githubUserQuery.data.login}
              includeReviews={includeReviews}
              setIncludeReviews={setIncludeReviews}
            />
          )}
        </section>
      )}
    </main>
  )
}

export default App
