import { ArrowRight, Filter } from "lucide-react"
import { useState } from "react"

import { StatusBadge } from "@/components/status-badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { activities, type Activity, type ActivityState } from "@/data/platform"

export function ActivityTable() {
  const [selected, setSelected] = useState<Activity | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)
  const [statusFilter, setStatusFilter] = useState<"All" | ActivityState>("All")
  const visibleActivities = statusFilter === "All" ? activities : activities.filter((activity) => activity.state === statusFilter)

  return (
    <section className="activity-section section-boundary" id="activity" aria-labelledby="activity-title">
      <div className="section-heading activity-heading">
        <div>
          <h2 id="activity-title">Recent activity</h2>
          <p>Deployments, policy changes, builds, and managed automation across the platform.</p>
        </div>
        <div className="section-actions">
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}><Filter />{statusFilter === "All" ? "Filter" : statusFilter}</DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Status</DropdownMenuLabel>
              {(["All", "Complete", "Running", "Warning", "Failed"] as const).map((state) => (
                <DropdownMenuItem key={state} onClick={() => setStatusFilter(state)}>{state}</DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr><th>Time</th><th>Event</th><th>Service</th><th>Environment</th><th>Actor</th><th>Status</th><th><span className="sr-only">Open</span></th></tr>
          </thead>
          <tbody>
            {visibleActivities.map((activity, index) => (
              <tr
                key={activity.reference}
                className={selected?.reference === activity.reference ? "is-selected" : undefined}
                aria-selected={selected?.reference === activity.reference}
                onClick={() => { setSelected(activity); setDetailOpen(true) }}
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault()
                    setSelected(activity)
                    setDetailOpen(true)
                  }
                }}
              >
                <td className="mono">{activity.time}</td>
                <td>{activity.type}</td>
                <td><strong>{activity.service}</strong><span className="mobile-cell-meta">{activity.environment}</span></td>
                <td>{activity.environment}</td>
                <td>{activity.actor}</td>
                <td><StatusBadge state={activity.state} /></td>
                <td>{selected?.reference === activity.reference ? <span className="coordinate-tag">Y·{String(index + 1).padStart(2, "0")}</span> : <ArrowRight aria-hidden="true" />}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="selection-summary" aria-live="polite">
          {selected ? <><span className="mono">{selected.reference}</span><strong>{selected.service}</strong><span>{selected.type} · {selected.environment} · {selected.state}</span></> : <span>Select an event to inspect its coordinate and evidence.</span>}
        </div>
        <div className="table-footer"><span>Showing {visibleActivities.length} of 48 events</span><a href="/deployments">View all activity <ArrowRight /></a></div>
      </div>

      <Sheet open={detailOpen} onOpenChange={setDetailOpen}>
        <SheetContent>
          {selected ? (
            <>
              <SheetHeader>
                <SheetTitle>{selected.type} · {selected.service}</SheetTitle>
                <SheetDescription>Operational event detail and immutable reference.</SheetDescription>
              </SheetHeader>
              <dl className="detail-list">
                <div><dt>Status</dt><dd><StatusBadge state={selected.state} /></dd></div>
                <div><dt>Environment</dt><dd>{selected.environment}</dd></div>
                <div><dt>Actor</dt><dd>{selected.actor}</dd></div>
                <div><dt>Recorded at</dt><dd className="mono">2026-08-17 {selected.time} UTC</dd></div>
                <div><dt>Reference</dt><dd className="mono">{selected.reference}</dd></div>
              </dl>
              <div className="detail-actions"><Button>Inspect event <ArrowRight /></Button><Button variant="outline">Open service</Button></div>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </section>
  )
}
