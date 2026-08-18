import { ArrowRight, ExternalLink, Play, Ticket } from "lucide-react";

import { Button } from "@/components/ui/button";
import { diagnostic, getApplication } from "@/data/atlas";
import {
  BlueprintRegion,
  BlueprintRule,
  ContentRail,
  Status,
} from "@/design-system/blueprint/primitives";
import { FixtureAction, PageLead, Provenance, SectionHead } from "./page-parts";

export function DiagnosePage({ appId, runId }: { appId: string; runId: string }) {
  const application = getApplication(appId);
  const environment = application.environment;
  const stage = runId.includes("setup") ? "workspace-provision" : "terraform-apply";
  return (
    <ContentRail>
      <PageLead
        index="DX"
        eyebrow={`DIAGNOSE / ${runId.toUpperCase()}`}
        title="Terraform connector rejected the workload identity."
        description={`${application.name} · ${environment} · ${runId} · ${stage} · 14:26:08 UTC`}
        actions={<Status tone="danger">failed</Status>}
      />
      <BlueprintRegion
        name="diagnostic-summary"
        rows={5}
        className="diagnostic-summary"
      >
        <h2>{diagnostic.cause}</h2>
        <p>
          Confidence <strong className="mono">{diagnostic.confidence}</strong> ·
          likely causal, not merely correlated.
        </p>
        <Provenance>Atlas correlation engine · 3 source records</Provenance>
      </BlueprintRegion>
      <BlueprintRule name="diagnostic-summary-end" strength="section" />
      <BlueprintRegion
        name="diagnostic-body"
        rows={18}
        className="diagnostic-columns"
      >
        <section>
          <SectionHead
            index="A"
            title="Why it failed"
            detail="Evidence is fully expanded in this view."
          />
          <div className="cause-list">
            <article>
              <span className="confidence mono">0.92</span>
              <div>
                <h3>Expired workload identity</h3>
                <p>
                  The token expired 184 seconds before the Terraform connector
                  exchange for {application.name} in {environment}.
                </p>
              </div>
            </article>
            <article>
              <span className="confidence mono">0.61</span>
              <div>
                <h3>Runtime rotation exposed retired path</h3>
                <p>
                  The connector runtime changed 32 minutes before the failed
                  run.
                </p>
              </div>
            </article>
          </div>
          <div className="evidence-chain">
            <h3>Evidence chain</h3>
            {diagnostic.evidence.map(([source, text], index) => (
              <article key={source}>
                <span className="mono">E·0{index + 1}</span>
                <div>
                  <strong className="mono">{source}</strong>
                  <p>{text}</p>
                </div>
                <Button variant="ghost" size="icon-sm" disabled title="Source system is unavailable in this fixture" aria-label="Source unavailable in fixture">
                  <ExternalLink />
                </Button>
              </article>
            ))}
          </div>
        </section>
        <aside>
          <SectionHead
            index="B"
            title="What to do"
            detail="Every operation remains human-triggered."
          />
          <ol className="recovery-list">
            <li>
              <span>01</span>
              <div>
                <strong>Refresh the workload identity binding</strong>
                <p>
                  Generate a reviewed configuration change for the active
                  connector.
                </p>
                <FixtureAction completed="PR draft opened" variant="default">
                  <ExternalLink />
                  Open pre-filled PR
                </FixtureAction>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <strong>Re-run the protected stage</strong>
                <p>Uses the same commit and environment context.</p>
                <FixtureAction completed="Stage queued">
                  <Play />
                  Re-run terraform-apply
                </FixtureAction>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <strong>Escalate with evidence</strong>
                <p>
                  Create a ticket containing {runId}, logs, and the recent platform
                  change.
                </p>
                <FixtureAction completed="Ticket draft opened">
                  <Ticket />
                  Open support ticket
                </FixtureAction>
              </div>
            </li>
          </ol>
          <a className="support-link" href={`/prototype/${appId}/support`}>
            View accountable support route <ArrowRight />
          </a>
        </aside>
      </BlueprintRegion>
    </ContentRail>
  );
}
