import { Badge } from "@/components/ui/badge"

const variantByState = {
  Complete: "stable",
  Healthy: "stable",
  Stable: "stable",
  Running: "default",
  Warning: "warning",
  "At risk": "warning",
  Observe: "warning",
  Failed: "danger",
  Degraded: "danger",
} as const

export function StatusBadge({ state }: { state: keyof typeof variantByState }) {
  return (
    <Badge variant={variantByState[state]}>
      <span className="status-dot" aria-hidden="true" />
      {state}
    </Badge>
  )
}
