import type { LucideIcon } from "lucide-react"
import {
  Activity, Boxes, CloudCog, Coins, FileText, GitBranch, Headphones, KeyRound,
  LayoutDashboard, Map, Orbit, SearchCode, ShieldCheck, Sparkles, Waypoints,
} from "lucide-react"

export type Application = {
  id: string
  name: string
  owner: string
  contact: string
  health: "attention" | "healthy"
  environment: string
  version: string
  repository: string
  account: string
  workspace: string
  pipeline: string
}

export const applications: Application[] = [
  { id: "pay-4821", name: "payments-api", owner: "Commerce Runtime", contact: "#commerce-runtime", health: "attention", environment: "PROD", version: "v2.18.4", repository: "commerce/payments-api", account: "prod-commerce-021", workspace: "app-pay-4821-prod", pipeline: "delivery-v4" },
  { id: "ord-1830", name: "orders-worker", owner: "Order Experience", contact: "#order-experience", health: "healthy", environment: "PROD", version: "v4.7.1", repository: "orders/orders-worker", account: "prod-orders-018", workspace: "app-ord-1830-prod", pipeline: "delivery-v3" },
  { id: "idn-0942", name: "identity-edge", owner: "Identity Platform", contact: "#identity-platform", health: "healthy", environment: "PROD", version: "v1.42.0", repository: "identity/identity-edge", account: "prod-identity-009", workspace: "app-idn-0942-prod", pipeline: "delivery-v4" },
]

const onboardingApplication: Application = {
  id: "cat-6012", name: "atlas-catalog", owner: "Developer Experience", contact: "#developer-experience",
  health: "healthy", environment: "DEV", version: "v0.1.0", repository: "platform/atlas-catalog",
  account: "dev-platform-042", workspace: "app-cat-6012-dev", pipeline: "delivery-v4",
}

export function getApplication(appId?: string): Application {
  const known = [...applications, onboardingApplication].find((application) => application.id === appId)
  if (known) return known
  const unresolvedId = appId ?? "unresolved"
  return {
    id: unresolvedId, name: unresolvedId, owner: "Ownership unresolved", contact: "Unavailable",
    health: "attention", environment: "UNKNOWN", version: "unresolved", repository: "unresolved",
    account: "unresolved", workspace: "unresolved", pipeline: "unresolved",
  }
}

export type Surface = {
  slug: string
  label: string
  icon: LucideIcon
  future?: boolean
}

export const workbenchSurfaces: Surface[] = [
  { slug: "overview", label: "Overview", icon: LayoutDashboard },
  { slug: "delivery", label: "Delivery", icon: GitBranch },
  { slug: "scaffold", label: "Scaffold", icon: Sparkles },
  { slug: "access", label: "Access", icon: KeyRound },
  { slug: "tickets", label: "Tickets & Changes", icon: Activity },
  { slug: "documentation", label: "Documentation", icon: FileText },
  { slug: "support", label: "Support", icon: Headphones },
  { slug: "cloud-environments", label: "Cloud & Environments", icon: CloudCog, future: true },
  { slug: "resources", label: "Resources", icon: Boxes, future: true },
  { slug: "cost", label: "Cost", icon: Coins, future: true },
  { slug: "journeys", label: "Journeys", icon: Map, future: true },
  { slug: "diagnostics", label: "Diagnostics", icon: SearchCode, future: true },
]

export const onboardSteps = [
  ["01", "Resolve identity", "done"], ["02", "Register app", "done"], ["03", "Connect repository", "done"],
  ["04", "Assign account", "done"], ["05", "Provision workspace", "active"], ["06", "Build harness", "pending"],
  ["07", "Open pull request", "pending"], ["08", "Deploy to DEV", "pending"], ["09", "Verify evidence", "pending"],
] as const

export const diagnostic = {
  run: "run-1842",
  environment: "PROD",
  stage: "terraform-apply",
  time: "14:26:08 UTC",
  cause: "Expired workload identity blocked the Terraform connector.",
  confidence: "0.92",
  evidence: [
    ["connector.log:441", "OIDC token expired 184s before exchange"],
    ["platform-change-772", "Connector runtime rotated at 13:54 UTC"],
    ["run-1841", "Previous deployment used the retired credential path"],
  ],
}

export const catalogItems = [
  ["01", "Ship an ECS service", "Golden path · 11 min", Waypoints],
  ["02", "Request governed access", "SailPoint · audited", ShieldCheck],
  ["03", "Investigate a failed run", "Evidence · recovery", SearchCode],
  ["04", "Find platform ownership", "Catalog · sources", Orbit],
] as const
