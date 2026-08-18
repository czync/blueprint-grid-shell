import { createFileRoute, Navigate } from "@tanstack/react-router"

export const Route = createFileRoute("/prototype/$appId/")({
  component: AppIndex,
})

function AppIndex() {
  const { appId } = Route.useParams()
  return <Navigate to="/prototype/$appId/$surface" params={{ appId, surface: "overview" }} />
}
