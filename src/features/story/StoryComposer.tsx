import { useMemo, useRef, useState } from 'react'
import type { AggregatedMetrics } from '../../lib/github/types'
import { DownloadActions } from './DownloadActions'
import { exportStoryImage } from './exportStoryImage'
import { MinimalGridTemplate } from './templates/MinimalGridTemplate'
import { NeonCodeTemplate } from './templates/NeonCodeTemplate'
import { VelocityTemplate } from './templates/VelocityTemplate'
import type { StoryTemplateId, StoryTemplateProps } from './types'

const templateTitles: Record<StoryTemplateId, string> = {
  velocity: 'Velocity',
  minimalGrid: 'MinimalGrid',
  neonCode: 'NeonCode',
}

interface StoryComposerProps {
  metrics: AggregatedMetrics
  githubLogin: string
  includeReviews: boolean
}

export function StoryComposer({ metrics, githubLogin, includeReviews }: StoryComposerProps) {
  const [template, setTemplate] = useState<StoryTemplateId>('velocity')
  const [isDownloading, setIsDownloading] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const templateProps: StoryTemplateProps = useMemo(
    () => ({
      metrics,
      githubLogin,
      includeReviews,
    }),
    [metrics, githubLogin, includeReviews],
  )

  const Template = useMemo(() => {
    if (template === 'minimalGrid') return MinimalGridTemplate
    if (template === 'neonCode') return NeonCodeTemplate
    return VelocityTemplate
  }, [template])

  const handleDownload = async () => {
    if (!cardRef.current) return
    try {
      setIsDownloading(true)
      await exportStoryImage(cardRef.current, githubLogin, metrics.rangeLabel)
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(templateTitles) as StoryTemplateId[]).map((templateId) => (
          <button
            key={templateId}
            type="button"
            onClick={() => setTemplate(templateId)}
            className={`rounded-xl px-3 py-2 text-sm font-semibold transition ${
              template === templateId
                ? 'bg-cyan-400 text-slate-950'
                : 'border border-slate-600 bg-slate-900 text-slate-300 hover:border-cyan-400'
            }`}
          >
            {templateTitles[templateId]}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr),280px]">
        <div className="mx-auto w-full max-w-[420px]">
          <div
            ref={cardRef}
            className="aspect-[9/16] w-full overflow-hidden rounded-[36px] border border-slate-700 shadow-2xl"
          >
            <Template {...templateProps} />
          </div>
        </div>

        <DownloadActions onDownload={() => void handleDownload()} isDownloading={isDownloading} />
      </div>
    </section>
  )
}
