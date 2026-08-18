import type { CSSProperties, HTMLAttributes, ReactNode } from "react"

import { cn } from "@/lib/utils"

type RegionProps = HTMLAttributes<HTMLElement> & {
  as?: "section" | "div" | "article"
  name: string
  rows?: number
}

export function BlueprintRegion({ as: Tag = "section", name, rows, className, style, ...props }: RegionProps) {
  return (
    <Tag
      data-bp-region={name}
      data-bp-rows={rows}
      className={cn("bp-region", className)}
      style={{ ...style, ...(rows ? { "--bp-rows": rows } : {}) } as CSSProperties}
      {...props}
    />
  )
}

export function BlueprintRule({ axis = "x", strength = "normal", name }: { axis?: "x" | "y"; strength?: "normal" | "section"; name: string }) {
  return <div aria-hidden="true" data-bp-rule={name} data-bp-axis={axis} data-bp-strength={strength} className="bp-rule" />
}

export function ContentRail({ children, className, mode = "app" }: { children: ReactNode; className?: string; mode?: "app" | "global" }) {
  return <div data-bp-rail="40c" data-bp-mode={mode} className={cn("content-rail", className)}>{children}</div>
}

export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return <p className="section-label" data-bp-text-axis="start"><span>{index}</span>{children}</p>
}

export function StatusDot({ tone = "neutral" }: { tone?: "neutral" | "success" | "warning" | "danger" }) {
  return <span className={`bp-status-dot ${tone}`} aria-hidden="true" />
}

export function Status({ tone = "neutral", children }: { tone?: "neutral" | "success" | "warning" | "danger"; children: ReactNode }) {
  return <span className={`bp-status ${tone}`} data-bp-status-label><StatusDot tone={tone} /><span data-bp-status-text>{children}</span></span>
}

export function Metric({ label, value, suffix, note, tone = "neutral" }: { label: string; value: string; suffix?: string; note: string; tone?: string }) {
  return (
    <div className="bp-metric" data-bp-metric data-bp-baseline-group="metric">
      <p>{label}</p>
      <strong className={`tone-${tone}`} data-bp-numeric-axis="end">{value}<small>{suffix}</small></strong>
      <span>{note}</span>
    </div>
  )
}
