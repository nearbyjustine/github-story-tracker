import { Code2 } from 'lucide-react'
import { supabase } from '../../lib/supabase'

export function LoginButton() {
  const handleLogin = async () => {
    const redirectTo = `${window.location.origin}`

    await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: {
        redirectTo,
        scopes: 'read:user read:org repo',
      },
    })
  }

  return (
    <button
      type="button"
      onClick={() => void handleLogin()}
      className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 font-semibold text-slate-100 transition hover:border-cyan-400 hover:text-cyan-300"
    >
      <Code2 size={18} />
      Continue with GitHub
    </button>
  )
}
