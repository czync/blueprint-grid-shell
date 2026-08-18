import { ArrowUpRight, Gauge, ShieldAlert } from "lucide-react"

import { StatusBadge } from "@/components/status-badge"

const metrics = [
  { label: "Services healthy", value: "181", meta: "of 184" },
  { label: "Deploy success", value: "98.7%", meta: "last 24h" },
  { label: "Policy coverage", value: "96.8%", meta: "+0.4% this week" },
  { label: "Open incidents", value: "02", meta: "1 elevated" },
]

export function HealthOverview() {
  return (
    <section className="health-section section-boundary" aria-labelledby="health-title">
      <div className="health-main">
        <div className="section-heading health-heading">
          <div>
            <h1 id="health-title">Platform Health</h1>
            <p>Live posture across production services, delivery pipelines, and policy controls. Illustrative data.</p>
          </div>
          <StatusBadge state="Stable" />
        </div>
        <div className="metric-rail">
          {metrics.map((metric) => (
            <div className="metric" key={metric.label}>
              <span className="metric-label">{metric.label}</span>
              <strong>{metric.value}</strong>
              <span className="metric-meta">{metric.meta}</span>
            </div>
          ))}
        </div>
      </div>
      <aside className="watch-rail" aria-label="Signals requiring attention">
        <div className="watch-header">
          <span>Watch rail</span>
          <span className="mono">02 signals</span>
        </div>
        <a className="watch-item" href="#activity">
          <span className="watch-icon warning"><ShieldAlert /></span>
          <span><strong>Identity policy drift</strong><small>Production · 11 min ago</small></span>
          <ArrowUpRight aria-hidden="true" />
        </a>
        <a className="watch-item" href="#activity">
          <span className="watch-icon danger"><Gauge /></span>
          <span><strong>Indexer latency elevated</strong><small>us-west-2 · 24 min ago</small></span>
          <ArrowUpRight aria-hidden="true" />
        </a>
      </aside>
    </section>
  )
}
