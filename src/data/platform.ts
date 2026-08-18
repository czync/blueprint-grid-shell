import type { LucideIcon } from "lucide-react"
import {
  Boxes,
  Braces,
  CloudCog,
  Database,
  GitBranch,
  KeyRound,
  Network,
  PackageCheck,
  ServerCog,
  ShieldCheck,
} from "lucide-react"

export type ActivityState = "Complete" | "Running" | "Warning" | "Failed"

export type Activity = {
  time: string
  type: string
  service: string
  environment: string
  actor: string
  state: ActivityState
  reference: string
}

export const activities: Activity[] = [
  { time: "14:32:18", type: "Deploy", service: "payments-api", environment: "Production", actor: "Mina Chen", state: "Complete", reference: "dpl_9fd2a" },
  { time: "14:27:04", type: "Policy", service: "identity-edge", environment: "Production", actor: "Control Plane", state: "Warning", reference: "pol_4e90c" },
  { time: "14:19:55", type: "Build", service: "ledger-worker", environment: "Staging", actor: "Owen Price", state: "Running", reference: "bld_2b77f" },
  { time: "14:08:42", type: "Deploy", service: "web-console", environment: "Preview", actor: "Inez Park", state: "Complete", reference: "dpl_33cc8" },
  { time: "13:54:19", type: "Secret", service: "notification-hub", environment: "Production", actor: "Rotation Bot", state: "Complete", reference: "sec_5a102" },
  { time: "13:41:06", type: "Deploy", service: "search-indexer", environment: "Production", actor: "Jules Meyer", state: "Failed", reference: "dpl_83f1d" },
]

export const primitives: Array<{
  label: string
  description: string
  meta: string
  href: string
  icon: LucideIcon
}> = [
  { label: "Service catalog", description: "Ownership, lifecycle, and runtime metadata", meta: "184 resources", href: "/services", icon: Boxes },
  { label: "Delivery", description: "Builds, releases, and deployment evidence", meta: "12 active", href: "/deployments", icon: GitBranch },
  { label: "Environments", description: "Runtime posture across managed targets", meta: "23 targets", href: "/environments", icon: CloudCog },
  { label: "Infrastructure", description: "Cloud resources and dependency topology", meta: "412 resources", href: "/services", icon: Network },
  { label: "Data services", description: "Managed stores, backups, and retention", meta: "48 instances", href: "/services", icon: Database },
  { label: "Secrets", description: "Rotation, access, and expiry controls", meta: "6 due", href: "/services", icon: KeyRound },
  { label: "Policies", description: "Guardrails, exceptions, and compliance", meta: "96.8%", href: "/services", icon: ShieldCheck },
  { label: "Templates", description: "Golden paths and reusable components", meta: "31 templates", href: "/services", icon: Braces },
  { label: "Runtime", description: "Clusters, workloads, and capacity", meta: "99.96%", href: "/services", icon: ServerCog },
  { label: "Artifacts", description: "Packages, provenance, and promotion", meta: "2,814 builds", href: "/deployments", icon: PackageCheck },
]

export const services = [
  { name: "payments-api", owner: "Money Movement", tier: "Tier 1", runtime: "us-east-1 · k8s", health: "Healthy", deploy: "8 min ago" },
  { name: "identity-edge", owner: "Identity", tier: "Tier 1", runtime: "global · edge", health: "At risk", deploy: "2 hr ago" },
  { name: "ledger-worker", owner: "Finance Platform", tier: "Tier 2", runtime: "us-east-1 · k8s", health: "Healthy", deploy: "Running" },
  { name: "web-console", owner: "DevEx", tier: "Tier 2", runtime: "global · edge", health: "Healthy", deploy: "24 min ago" },
  { name: "notification-hub", owner: "Core Platform", tier: "Tier 2", runtime: "eu-west-1 · k8s", health: "Healthy", deploy: "4 days ago" },
  { name: "search-indexer", owner: "Discovery", tier: "Tier 2", runtime: "us-west-2 · k8s", health: "Degraded", deploy: "Failed" },
]

export const environments = [
  { name: "Production · us-east-1", services: "92", drift: "0", changes: "6", posture: "Stable" },
  { name: "Production · eu-west-1", services: "47", drift: "1", changes: "2", posture: "Observe" },
  { name: "Production · us-west-2", services: "31", drift: "0", changes: "3", posture: "Stable" },
  { name: "Staging · shared", services: "118", drift: "4", changes: "18", posture: "Observe" },
  { name: "Preview · ephemeral", services: "63", drift: "0", changes: "41", posture: "Stable" },
]
