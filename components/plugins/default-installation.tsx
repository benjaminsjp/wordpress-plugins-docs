import { MdxProse } from "@/components/mdx/prose"
import { strings } from "@/lib/strings"

export function DefaultInstallation() {
  return (
    <MdxProse>
      <p>{strings.plugins.defaultInstallIntro}</p>
      <ol>
        {strings.plugins.defaultInstallSteps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </MdxProse>
  )
}
