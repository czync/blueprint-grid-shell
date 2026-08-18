import { createFileRoute } from "@tanstack/react-router"

import { WorkbenchPage } from "@/components/atlas/workbench-page"

export const Route = createFileRoute("/prototype/$appId/$surface")({ component: SurfaceRoute })

function SurfaceRoute() {
  const { appId, surface } = Route.useParams()
  return <WorkbenchPage appId={appId} surface={surface} />
}
