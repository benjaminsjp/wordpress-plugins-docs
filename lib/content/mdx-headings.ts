import { headingId } from "@/lib/plugin-view"
import type { TocItem } from "@/lib/toc"

export function extractMdxHeadings(source: string): TocItem[] {
  const items: TocItem[] = []
  let inFence = false

  for (const line of source.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (trimmed.startsWith("```")) {
      inFence = !inFence
      continue
    }
    if (inFence) {
      continue
    }

    const match = /^(#{2,4})\s+(.+)$/.exec(trimmed)
    if (!match) {
      continue
    }

    const title = match[2]
      .replace(/\s+#+\s*$/, "")
      .replace(/\s*\{#[\w-]+\}\s*$/, "")
      .replace(/[*_`]/g, "")
      .trim()
    if (!title) {
      continue
    }

    const depth = match[1].length
    items.push({
      id: headingId(title),
      title,
      level: depth === 4 ? 4 : depth === 3 ? 3 : 2,
    })
  }

  return items
}
