import { toPng } from 'html-to-image'

export async function exportStoryImage(node: HTMLElement, login: string, rangeLabel: string) {
  const dataUrl = await toPng(node, {
    cacheBust: true,
    pixelRatio: 2,
    canvasWidth: 1080,
    canvasHeight: 1920,
    width: 540,
    height: 960,
  })

  const link = document.createElement('a')
  const filename = `git-story-${login}-${rangeLabel.toLowerCase().replace(/\s+/g, '-')}.png`
  link.download = filename
  link.href = dataUrl
  link.click()
}
