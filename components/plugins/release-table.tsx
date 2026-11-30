import { DownloadIcon } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card"
import { CopyButton } from "@/components/code/copy-button"
import { Changelog, hasChangelogContent } from "@/components/plugins/changelog"
import type { PluginRecord } from "@/lib/content/load-plugins"
import { selectLatestRelease } from "@/lib/content/versions"
import { formatDate } from "@/lib/format"
import {
  changelogFileUrl,
  sortReleasesNewestFirst,
  versionAnchor,
} from "@/lib/plugin-view"
import { strings } from "@/lib/strings"

export function ReleaseTable({ plugin }: { plugin: PluginRecord }) {
  const releases = sortReleasesNewestFirst(plugin.releases, plugin.versionScheme)
  const latest = selectLatestRelease(plugin.releases, plugin.versionScheme)

  return (
    <div className="flex flex-col gap-4">
      {releases.map((release) => {
        const anchor = versionAnchor(release.version)
        const fileUrl = changelogFileUrl(plugin, release)
        const showChangelog = hasChangelogContent(release, fileUrl)
        const isLatest = latest?.version === release.version
        const extras = release.resolved.extras

        return (
          <Card
            key={release.version}
            id={anchor}
            className="gap-0 border-t-2 border-t-chart-3 py-0"
          >
            <CardContent className="flex flex-col gap-6 py-(--card-spacing) md:flex-row md:items-start md:justify-between">
              <div className="flex min-w-0 flex-1 flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <CardTitle className="text-xl font-semibold">
                      <a
                        href={`#${anchor}`}
                        className="underline-offset-3 hover:underline"
                      >
                        {strings.version(release.version)}
                      </a>
                    </CardTitle>
                    <Badge
                      variant={
                        release.channel === "beta" ? "secondary" : "outline"
                      }
                    >
                      {strings.plugins.channel[release.channel]}
                    </Badge>
                    {isLatest ? (
                      <Badge variant="default">{strings.plugins.latestBadge}</Badge>
                    ) : null}
                    {release.yanked ? (
                      <Badge variant="destructive">
                        {strings.plugins.yanked}
                      </Badge>
                    ) : null}
                  </div>
                  <CardDescription>
                    {formatDate(release.releaseDate)}
                  </CardDescription>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    render={<a href={release.resolved.downloadUrl} />}
                    nativeButton={false}
                  >
                    <DownloadIcon data-icon="inline-start" />
                    {strings.plugins.downloadZip}
                  </Button>
                  {extras.map((extra) => (
                    <Button
                      key={extra.id}
                      variant="outline"
                      render={<a href={extra.downloadUrl} />}
                      nativeButton={false}
                    >
                      {extra.label}
                    </Button>
                  ))}
                  <Button
                    variant="ghost"
                    render={
                      <a
                        href={release.resolved.releasePageUrl}
                        target="_blank"
                        rel="noreferrer"
                      />
                    }
                    nativeButton={false}
                  >
                    {strings.plugins.releasePage}
                  </Button>
                </div>
              </div>
              <div className="flex shrink-0 flex-col gap-4 md:items-end">
                <div className="flex gap-6">
                  <RequirementStat
                    label={strings.plugins.wordpress}
                    value={strings.plugins.minLabel(
                      release.requirements.wordpress.min
                    )}
                  />
                  <RequirementStat
                    label={strings.plugins.php}
                    value={strings.plugins.minLabel(
                      release.requirements.php.min
                    )}
                  />
                </div>
                <div className="flex flex-col gap-2 md:items-end">
                  <ShaDigest
                    hash={release.download?.sha256}
                    label={
                      extras.length > 0
                        ? strings.plugins.downloadAsset
                        : strings.plugins.sha256
                    }
                  />
                  {extras.map((extra) => (
                    <ShaDigest
                      key={extra.id}
                      hash={extra.sha256}
                      label={extra.label}
                    />
                  ))}
                </div>
              </div>
            </CardContent>
            {showChangelog ? (
              <Accordion className="rounded-none border-0 border-t">
                <AccordionItem value={release.version}>
                  <AccordionTrigger>
                    {strings.plugins.changelog}
                  </AccordionTrigger>
                  <AccordionContent className="min-w-0 whitespace-normal">
                    <Changelog release={release} fileUrl={fileUrl} />
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            ) : null}
          </Card>
        )
      })}
    </div>
  )
}

function RequirementStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs tracking-wide text-muted-foreground uppercase">
        {label}
      </span>
      <span className="font-medium">{value}</span>
    </div>
  )
}

function ShaDigest({ hash, label }: { hash?: string; label?: string }) {
  return (
    <div className="flex items-center gap-2">
      {label ? (
        <span className="text-xs text-muted-foreground uppercase">{label}</span>
      ) : null}
      {hash ? (
        <>
          <code className="max-w-28 truncate font-mono text-xs">{hash}</code>
          <CopyButton text={hash} label={strings.plugins.copySha} />
        </>
      ) : (
        <span className="text-xs text-muted-foreground">
          {strings.plugins.shaMissing}
        </span>
      )}
    </div>
  )
}
