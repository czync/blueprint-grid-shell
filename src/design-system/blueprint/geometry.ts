export const blueprint = {
  unit: 4,
  minor: 8,
  cell: 32,
  major: 128,
  stroke: 1,
  strokeCenter: 0.5,
  contentColumns: 40,
  contentWidth: 1280,
  appSidebarWidth: 256,
  topbarHeight: 64,
} as const

export type BlueprintTone = "neutral" | "accent" | "success" | "warning" | "danger"

export function cells(count: number) {
  return count * blueprint.cell
}
