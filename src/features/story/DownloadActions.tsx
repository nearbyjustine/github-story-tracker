interface DownloadActionsProps {
  onDownload: () => void
  isDownloading: boolean
}

export function DownloadActions({ onDownload, isDownloading }: DownloadActionsProps) {
  return (
    <div className="space-y-3 rounded-2xl border border-slate-700 bg-slate-900/70 p-4">
      <button
        type="button"
        onClick={onDownload}
        disabled={isDownloading}
        className="w-full rounded-xl bg-cyan-400 px-4 py-3 font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isDownloading ? 'Rendering image...' : 'Download Story (9:16)'}
      </button>
      <p className="text-xs text-slate-400">
        Instagram web posting is limited. V1 uses download then manual upload to Story.
      </p>
    </div>
  )
}
