import { createFileRoute } from "@tanstack/react-router"

import { DiagnosePage } from "@/components/atlas/diagnose-page"

export const Route = createFileRoute("/prototype/$appId/diagnose/$runId")({ component: DiagnoseRoute })

function DiagnoseRoute() {
  const { appId, runId } = Route.useParams()
  return <DiagnosePage appId={appId} runId={runId} />
}
