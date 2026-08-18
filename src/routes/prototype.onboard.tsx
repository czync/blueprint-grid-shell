import { createFileRoute } from "@tanstack/react-router"

import { OnboardPage } from "@/components/atlas/onboard-page"

const validStages = new Set(["start", "01", "02", "03", "04", "05", "06", "07", "08", "09", "complete"])

export const Route = createFileRoute("/prototype/onboard")({
  validateSearch: (search: Record<string, unknown>): { stage: string; appCode?: string; completedThrough?: number } => ({
    stage: typeof search.stage === "string" && validStages.has(search.stage) ? search.stage : "start",
    appCode: typeof search.appCode === "string" && search.appCode.trim() ? search.appCode.trim().toLowerCase() : undefined,
    completedThrough: typeof search.completedThrough === "number" && search.completedThrough >= 0 && search.completedThrough <= 9
      ? search.completedThrough
      : typeof search.completedThrough === "string" && /^[0-9]$/.test(search.completedThrough)
        ? Number(search.completedThrough)
        : undefined,
  }),
  component: OnboardRoute,
})

function OnboardRoute() {
  const { stage, appCode, completedThrough } = Route.useSearch()
  return <OnboardPage stage={stage} appCode={appCode} completedThrough={completedThrough} />
}
