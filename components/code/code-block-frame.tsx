"use client"

import { useState } from "react"
import { CopyButton } from "@/components/code/copy-button"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import { strings } from "@/lib/strings"

const COLLAPSE_AFTER_LINES = 30

export function CodeBlockFrame({
  html,
  code,
}: {
  html: string
  code: string
}) {
  const lineCount = code.split("\n").length
  const collapsible = lineCount > COLLAPSE_AFTER_LINES
  const [expanded, setExpanded] = useState(!collapsible)

  return (
    <div className="relative min-w-0 max-w-full overflow-hidden rounded-xl border bg-muted/30">
      <div className="absolute top-2 right-2 z-10">
        <CopyButton text={code} />
      </div>
      <div
        className={cn(collapsible && !expanded && "max-h-96 overflow-y-hidden")}
      >
        <ScrollArea
          aria-label={strings.code.scrollLabel}
          className={cn(
            "min-w-0 text-sm",
            collapsible &&
              !expanded &&
              "h-96 [&_[data-orientation=vertical]]:hidden [&_[data-slot=scroll-area-viewport]]:overflow-y-hidden"
          )}
        >
          <div
            className="p-4 [&_pre]:m-0 [&_pre]:bg-transparent! [&_pre]:whitespace-pre [&_code]:font-mono"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </ScrollArea>
      </div>
      {collapsible ? (
        <div className="flex justify-center border-t p-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setExpanded((current) => !current)}
          >
            {expanded ? strings.code.showLess : strings.code.showAll}
          </Button>
        </div>
      ) : null}
    </div>
  )
}
