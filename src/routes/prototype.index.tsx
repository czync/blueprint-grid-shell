import { createFileRoute, Navigate } from "@tanstack/react-router"

import { HomePage } from "@/components/atlas/home-page"

type IdentityMode = "none" | "single" | "multi"

export const Route = createFileRoute("/prototype/")({
  validateSearch: (search: Record<string, unknown>): { identity: IdentityMode } => ({
    identity: search.identity === "none" || search.identity === "single" ? search.identity : "multi",
  }),
  component: HomeRoute,
})

function HomeRoute() {
  const { identity } = Route.useSearch()
  if (identity === "none") {
    return <Navigate to="/prototype/onboard" search={{ stage: "start" }} />
  }
  if (identity === "single") {
    return <Navigate to="/prototype/$appId/$surface" params={{ appId: "pay-4821", surface: "overview" }} />
  }
  return <HomePage />
}
