import { useState } from "react";
import {
  ArrowRight,
  Box,
  Check,
  ExternalLink,
  GitPullRequest,
  Info,
  Play,
  Radio,
  RotateCcw,
  Server,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { getApplication, workbenchSurfaces } from "@/data/atlas";
import {
  BlueprintRegion,
  BlueprintRule,
  ContentRail,
  Metric,
  SectionLabel,
  Status,
} from "@/design-system/blueprint/primitives";
import {
  DataTable,
  EnvironmentFlow,
  FixtureAction,
  FutureSurface,
  InlineDiagnosis,
  PageLead,
  Provenance,
  SectionHead,
} from "./page-parts";

function Overview({ appId }: { appId: string }) {
  const application = getApplication(appId);
  const isResolved = application.environment !== "UNKNOWN";
  const isHealthy = application.health === "healthy";
  return (
    <>
      <PageLead
        index="00"
        eyebrow="APP / OVERVIEW"
        title={application.name}
        description="A decision surface for health, work, and recent evidence—not a portfolio dashboard."
        actions={
          <Sheet>
            <SheetTrigger render={<Button variant="outline" />}>
              <Info />
              About
            </SheetTrigger>
            <SheetContent side="right" className="about-sheet">
              <SheetHeader>
                <SheetTitle>About {application.name}</SheetTitle>
                <SheetDescription>
                  Low-frequency ownership and connection data.
                </SheetDescription>
              </SheetHeader>
              <dl className="about-definitions">
                <div>
                  <dt>Owner</dt>
                  <dd>{application.owner}</dd>
                </div>
                <div>
                  <dt>Contact</dt>
                  <dd>{application.contact}</dd>
                </div>
                <div>
                  <dt>Repository</dt>
                  <dd className="mono">{application.repository}</dd>
                </div>
                <div>
                  <dt>AWS account</dt>
                  <dd className="mono">{application.account}</dd>
                </div>
                <div>
                  <dt>Workspace</dt>
                  <dd className="mono">{application.workspace}</dd>
                </div>
                <div>
                  <dt>Pipeline</dt>
                  <dd>{application.pipeline}</dd>
                </div>
              </dl>
            </SheetContent>
          </Sheet>
        }
      />
      <BlueprintRegion
        name="health-verdict"
        rows={8}
        className="verdict-section"
      >
        <div className="verdict-copy">
          <SectionLabel index="01">HEALTH VERDICT</SectionLabel>
          <div className="verdict-line">
            <Status tone={!isResolved ? "neutral" : isHealthy ? "success" : "danger"}>{!isResolved ? "unresolved" : isHealthy ? "healthy" : "degraded"}</Status>
            <h2>{!isResolved ? "Application context is unresolved; operational facts are withheld." : isHealthy ? "All serving signals and the latest promotion are within policy." : "One failed deployment; serving traffic remains within threshold."}</h2>
          </div>
          <p>
            {!isResolved ? (
              <>Choose a registered application before viewing health or deployment evidence.</>
            ) : isHealthy ? (
              <>PROD is serving <span className="mono">{application.version}</span>; no human decision is currently required.</>
            ) : (
              <>Error budget is intact. PROD stays on <span className="mono">{application.version}</span> while run <span className="mono">1842</span> is blocked.</>
            )}
          </p>
          <Provenance>{isResolved ? `Grafana · ${application.pipeline} · 42s fresh` : "No source context resolved"}</Provenance>
          <div className="overview-environments" aria-label="Environment health">
            {!isResolved ? <Status>environment unresolved</Status> : <>
              <Status tone="success">DEV healthy</Status>
              <Status tone="success">UAT healthy</Status>
              <Status tone={application.health === "healthy" ? "success" : "danger"}>
                PROD {application.health === "healthy" ? "healthy" : "degraded"}
              </Status>
            </>}
          </div>
        </div>
        <div className="metric-grid metric-grid-3">
          <Metric
            label="ERROR RATE"
            value={!isResolved ? "—" : isHealthy ? "0.04" : "0.18"}
            suffix="%"
            note="30 min · threshold 1%"
            tone="success"
          />
          <Metric
            label="P95 LATENCY"
            value={!isResolved ? "—" : isHealthy ? "126" : "184"}
            suffix="ms"
            note="30 min · threshold 250"
            tone="success"
          />
          <Metric
            label="UPTIME"
            value={!isResolved ? "—" : isHealthy ? "99.99" : "99.98"}
            suffix="%"
            note="rolling 30 days"
            tone="success"
          />
        </div>
      </BlueprintRegion>
      <BlueprintRule name="verdict-end" strength="section" />
      <BlueprintRegion name="needs-action" rows={7} className="work-section">
        <SectionHead
          index="02"
          title={!isResolved ? "Resolve application" : isHealthy ? "No action required" : "Needs you"}
          detail={!isResolved ? "No operational action is available without a registered context." : isHealthy ? "The current evidence has no unresolved human decision." : "Only items where a human decision changes the outcome."}
        />
        <div className="action-rows">
          {!isResolved ? (
            <a href="/prototype">
              <span className="row-coordinate mono">Y·12</span>
              <span><strong>Choose a registered application</strong><small>Return to the identity router</small></span>
              <Status>required</Status><ArrowRight />
            </a>
          ) : isHealthy ? (
            <a href={`/prototype/${appId}/delivery`}>
              <span className="row-coordinate mono">Y·12</span>
              <span><strong>Latest promotion verified</strong><small>{application.environment} · {application.version} · all gates passed</small></span>
              <Status tone="success">clear</Status><ArrowRight />
            </a>
          ) : (
            <>
              <a href={`/prototype/${appId}/delivery`}>
                <span className="row-coordinate mono">Y·12</span>
                <span><strong>Deployment run 1842 failed</strong><small>PROD · terraform-apply · 14:26 UTC</small></span>
                <Status tone="danger">failed</Status><ArrowRight />
              </a>
              <a href={`/prototype/${appId}/access`}>
                <span className="row-coordinate mono">Y·14</span>
                <span><strong>Two access requests await approval</strong><small>SailPoint · application owner</small></span>
                <Status tone="warning">pending</Status><ArrowRight />
              </a>
            </>
          )}
        </div>
      </BlueprintRegion>
      <BlueprintRule name="needs-action-end" strength="section" />
      <BlueprintRegion name="recent-activity" rows={9} className="work-section">
        <SectionHead
          index="03"
          title="Recent activity"
          detail="Source-backed events in application time."
        />
        <div className="timeline">
          {!isResolved ? <article>
            <time className="mono">NO CONTEXT</time><i /><div><strong>Activity withheld</strong><p>Application identity has not been resolved.</p></div><Status>unavailable</Status>
          </article> : null}
          {isResolved && !isHealthy ? <article>
            <time className="mono">TODAY · 14:26</time>
            <i className="danger" />
            <div>
              <strong>Run 1842 stopped at terraform-apply</strong>
              <p>Credential exchange rejected by connector.</p>
            </div>
            <Status tone="danger">failed</Status>
          </article> : null}
          {isResolved && !isHealthy ? <article>
            <time className="mono">TODAY · 13:54</time>
            <i className="warning" />
            <div>
              <strong>Connector runtime rotated</strong>
              <p>
                Platform change <span className="mono">chg-772</span>
              </p>
            </div>
            <Status tone="warning">change</Status>
          </article> : null}
          {isResolved ? <article>
            <time className="mono">{isHealthy ? "TODAY · 09:12" : "YESTERDAY · 17:08"}</time>
            <i className="success" />
            <div>
              <strong>{application.version} promoted to {application.environment}</strong>
              <p>All deployment gates passed.</p>
            </div>
            <Status tone="success">deployed</Status>
          </article> : null}
        </div>
      </BlueprintRegion>
    </>
  );
}

function Delivery({ appId }: { appId: string }) {
  const application = getApplication(appId);
  const isHealthy = application.health === "healthy";
  return (
    <>
      <PageLead
        index="01"
        eyebrow="APP / DELIVERY"
        title="Promotion evidence"
        description={`${application.name} versions, gates, and runs share one release coordinate from DEV to PROD.`}
        actions={
          <FixtureAction completed="Run queued" variant="default">
            <Play />
            Start governed run
          </FixtureAction>
        }
      />
      <BlueprintRegion
        name="environment-flow"
        rows={6}
        className="delivery-flow-section"
      >
        <SectionHead
          index="A"
          title="Environment flow"
          detail={isHealthy ? "All environments match the latest verified release." : "PROD is protected while the current run is unresolved."}
        />
        <EnvironmentFlow version={application.version} healthy={isHealthy} />
      </BlueprintRegion>
      <BlueprintRule name="environment-flow-end" strength="section" />
      <BlueprintRegion name="runs" rows={15} className="work-section">
        <SectionHead
          index="B"
          title="Runs"
          detail={isHealthy ? "The current application has no failed run." : "Select a failure to keep diagnosis attached to the execution."}
        />
        <DataTable
          label="Deployment runs"
          columns={[
            { label: "Run", cells: 5 },
            { label: "Environment", cells: 7 },
            { label: "Version", cells: 9 },
            { label: "Result", cells: 8 },
            { label: "Duration", cells: 6, align: "end" },
            { label: "Started", cells: 5, align: "end" },
          ]}
          rows={isHealthy ? [
            [<strong className="mono">2191</strong>, "PROD", <span className="mono">{application.version}</span>, <Status tone="success">passed</Status>, "07:24", "09:12"],
            [<span className="mono">2190</span>, "UAT", <span className="mono">{application.version}</span>, <Status tone="success">passed</Status>, "06:51", "08:42"],
            [<span className="mono">2189</span>, "DEV", <span className="mono">{application.version}</span>, <Status tone="success">passed</Status>, "05:18", "08:04"],
          ] : [
            [
              <strong className="mono">1842</strong>,
              "PROD",
              <span className="mono">v2.19.0</span>,
              <Status tone="danger">failed</Status>,
              "04:18",
              "14:21",
            ],
            [
              <span className="mono">1841</span>,
              "UAT",
              <span className="mono">v2.19.0</span>,
              <Status tone="success">passed</Status>,
              "08:42",
              "13:08",
            ],
            [
              <span className="mono">1840</span>,
              "DEV",
              <span className="mono">v2.19.0</span>,
              <Status tone="success">passed</Status>,
              "06:14",
              "12:31",
            ],
          ]}
        />
        {!isHealthy ? <InlineDiagnosis appId={appId} /> : null}
      </BlueprintRegion>
    </>
  );
}

function Topology({ running, complete, runStep }: { running: boolean; complete: boolean; runStep: number }) {
  return (
    <div className={`topology ${running ? "is-running" : ""} ${complete ? "is-complete" : ""}`} data-bp-topology>
      <div className="topology-node source">
        <GitPullRequest />
        <span>GitHub PR</span>
        <small className="mono">{complete || runStep >= 1 ? "opened" : "pending"}</small>
      </div>
      <i className="topology-line line-a" />
      <div className="topology-node build">
        <Box />
        <span>Build</span>
        <small className="mono">{complete || runStep >= 2 ? "created" : "planned"}</small>
      </div>
      <i className="topology-line line-b" />
      <div className="topology-node service">
        <Server />
        <span>ECS service</span>
        <small className="mono">{complete || runStep >= 4 ? "created" : runStep >= 3 ? "provisioning" : "planned"}</small>
      </div>
      <i className="topology-line line-c" />
      <div className="topology-node observe">
        <Radio />
        <span>Telemetry</span>
        <small className="mono">{complete ? "connected" : runStep >= 4 ? "verifying" : "pending"}</small>
      </div>
      <span className="topology-axis mono">X·00 — X·20 / Y·00 — Y·10</span>
    </div>
  );
}

export function ScaffoldExperience({
  appId,
  applicationName,
  account,
  repository,
  initialPhase = "catalog",
  embedded = false,
}: {
  appId: string;
  applicationName?: string;
  account?: string;
  repository?: string;
  initialPhase?: "catalog" | "decide";
  embedded?: boolean;
}) {
  const application = getApplication(appId);
  const contextResolved = application.environment !== "UNKNOWN";
  const activeAppName = applicationName ?? application.name;
  const activeAccount = account ?? application.account;
  const activeRepository = repository ?? application.repository;
  const serviceName = `${activeAppName.replace(/-(api|worker|edge)$/, "")}-events`;
  const [phase, setPhase] = useState<"catalog" | "decide" | "running" | "complete">(
    initialPhase,
  );
  const [runStep, setRunStep] = useState(0);
  const running = phase === "running" || phase === "complete";
  const complete = phase === "complete";

  if (phase === "catalog") {
    return (
      <>
        <PageLead
          index={embedded ? "06" : "02"}
          eyebrow={embedded ? "ONBOARD / BUILD HARNESS" : "APP / SCAFFOLD"}
          title="Choose a governed workload path"
          description={`Add a workload to ${activeAppName}. Only recipes with source-backed controls can run.`}
          actions={<Status tone="success">1 available</Status>}
        />
        <BlueprintRegion
          name="scaffolder-catalog"
          rows={14}
          className="scaffolder-catalog"
        >
          <SectionHead
            index="A"
            title="Scaffolders"
            detail="Availability is explicit; future recipes cannot be mistaken for actions."
          />
          <div className="scaffolder-list">
            <button type="button" onClick={() => setPhase("decide")}>
              <span className="mono">SC·01</span>
              <Server />
              <span>
                <strong>ECS service</strong>
                <small>Fargate · Terraform · Harness · reviewed PR</small>
              </span>
              <Status tone="success">available</Status>
              <ArrowRight />
            </button>
            {[
              ["SC·02", "Postgres database", "Neon-backed recipe under governance review"],
              ["SC·03", "Event queue", "Ownership and retention controls not yet resolved"],
              ["SC·04", "New environment", "Promotion policy is outside the October MVP"],
            ].map(([coordinate, title, detail]) => (
              <button key={coordinate} type="button" disabled>
                <span className="mono">{coordinate}</span>
                <Box />
                <span>
                  <strong>{title}</strong>
                  <small>{detail}</small>
                </span>
                <Status>later</Status>
              </button>
            ))}
          </div>
        </BlueprintRegion>
      </>
    );
  }

  return (
    <>
      <PageLead
        index={embedded ? "06" : "02"}
        eyebrow={embedded ? "ONBOARD / BUILD HARNESS" : "APP / SCAFFOLD"}
        title={complete ? `${serviceName} is ready in DEV` : running ? `Generating ${serviceName}` : "ECS service"}
        description={
          complete
            ? "The reviewed artifacts, deployment, and source-backed evidence are now attached to this application."
            : running
            ? "The same resource graph now carries execution state and artifacts."
            : "Make the few decisions that cannot be safely resolved, then generate a governed pull request."
        }
        actions={
          <>
            {!running && !embedded ? (
              <Button variant="ghost" onClick={() => setPhase("catalog")}>
                All scaffolders
              </Button>
            ) : null}
            <Status tone={!contextResolved ? "neutral" : complete ? "success" : running ? "warning" : "success"}>
              {!contextResolved ? "context unresolved" : complete ? "verified" : running ? "running" : "preflight passed"}
            </Status>
          </>
        }
      />
      <BlueprintRegion
        name="scaffold-workspace"
        rows={22}
        className={`scaffold-workspace ${running ? "is-running" : ""}`}
      >
        <div className="scaffold-decisions">
          <SectionHead
            index="A"
            title="Decisions"
            detail="Recommended options are preselected."
          />
          <label>
            Service name
            <Input defaultValue={serviceName} />
          </label>
          <fieldset>
            <legend>Deployment profile</legend>
            <label>
              <input type="radio" name="profile" defaultChecked /> Balanced{" "}
              <small>2 tasks · autoscale 2–8</small>
            </label>
            <label>
              <input type="radio" name="profile" /> Resilient{" "}
              <small>3 AZ · autoscale 3–12</small>
            </label>
          </fieldset>
          <dl className="resolved-list">
            <div>
              <dt>Runtime</dt>
              <dd>
                ECS Fargate <Provenance>fixed</Provenance>
              </dd>
            </div>
            <div>
              <dt>Account</dt>
              <dd className="mono">{activeAccount}</dd>
            </div>
            <div>
              <dt>Repository</dt>
              <dd className="mono">{activeRepository}</dd>
            </div>
          </dl>
          <div className="scaffold-preflight">
            <Status tone={contextResolved ? "success" : "neutral"}>{contextResolved ? "preflight passed" : "context required"}</Status>
            <span className="mono">{contextResolved ? "POLICY 04/04 · SOURCES FRESH" : "ACCOUNT + REPOSITORY UNRESOLVED"}</span>
            <details>
              <summary>Preview generated Terraform</summary>
              <pre>{`module "service" {\n  source = "atlas/ecs-service"\n  account = "${activeAccount}"\n}`}</pre>
            </details>
          </div>
          <Button disabled={!contextResolved} title={!contextResolved ? "Resolve the application account and repository first" : undefined} onClick={() => { setRunStep(2); setPhase("running"); }}>
            <Sparkles />
            Generate & open PR
          </Button>
        </div>
        <div className="scaffold-graph">
          <SectionHead
            index={running ? "A" : "B"}
            title="Resource topology"
            detail="The graph is the preview and the execution surface."
          />
          <Topology running={running} complete={complete} runStep={runStep} />
        </div>
        {running ? (
          <aside className="run-timeline">
            <SectionHead index="B" title="Run" />
            <ol>
              {[
                "Commit generated",
                "Connector accepted",
                "Infrastructure plan",
                "Image build",
                "Deploy to DEV",
              ].map((item, index) => (
                <li
                  key={item}
                  className={complete ? "done" : index < runStep ? "done" : index === runStep ? "active" : "pending"}
                >
                  <span>{complete || index < runStep ? <Check /> : index + 1}</span>
                  <div>
                    <strong>{item}</strong>
                    <small className="mono">
                      {complete
                        ? "complete"
                        : index < runStep
                        ? "complete"
                        : index === runStep
                          ? "running · 00:41"
                          : "waiting"}
                    </small>
                  </div>
                </li>
              ))}
            </ol>
            <div className="artifact-list">
              {runStep >= 2 || complete ? <a href={`/prototype/${appId}/delivery`}>PR #482 <ExternalLink /></a> : null}
              {runStep >= 3 || complete ? <a href={`/prototype/${appId}/delivery`}>TFE plan <ExternalLink /></a> : null}
              {runStep >= 4 || complete ? <a href={`/prototype/${appId}/delivery`}>Pipeline #1867 <ExternalLink /></a> : null}
            </div>
            {!complete ? (
              <Button onClick={() => runStep < 4 ? setRunStep((step) => step + 1) : setPhase("complete")}>
                {runStep < 4 ? <Play /> : <Check />}
                {runStep < 4 ? "Advance fixture run" : "Complete fixture run"}
              </Button>
            ) : (
              <div className="completion-actions">
                <a href={`https://${serviceName}.dev.example.net`}>Deployment URL <ExternalLink /></a>
                <Button render={<a href={embedded ? `/prototype/onboard?stage=07&appCode=${encodeURIComponent(appId)}&completedThrough=7` : `/prototype/${appId}/overview`} />}>
                  {embedded ? "Continue to step 07" : "Open workbench"} <ArrowRight />
                </Button>
              </div>
            )}
            <Button variant="outline" onClick={() => { setRunStep(0); setPhase("decide"); }}>
              <RotateCcw />
              {complete ? "Run again" : "Reset prototype"}
            </Button>
          </aside>
        ) : null}
      </BlueprintRegion>
    </>
  );
}

function Access({ appId }: { appId: string }) {
  const application = getApplication(appId);
  return (
    <>
      <PageLead
        index="03"
        eyebrow="APP / ACCESS"
        title="Governed access"
        description={`Requests for ${application.name} retain identity, role source, and the application audit trail.`}
        actions={
          <FixtureAction completed="Request draft opened" variant="default">
            Request access
          </FixtureAction>
        }
      />
      <BlueprintRegion name="pending-access" rows={4} className="notice-strip">
        <Status tone="warning">2 pending</Status>
        <div>
          <strong>{application.owner} approval is required.</strong>
          <p>
            Source: SailPoint campaign <span className="mono">cmp-2048</span>
          </p>
        </div>
        <FixtureAction completed="Source reference copied">
          Open source <ExternalLink />
        </FixtureAction>
      </BlueprintRegion>
      <BlueprintRule name="pending-access-end" strength="section" />
      <BlueprintRegion name="access-table" rows={11} className="work-section">
        <SectionHead index="A" title="Assignments" />
        <DataTable
          label="Access assignments"
          columns={[
            { label: "Who", cells: 10 },
            { label: "Role", cells: 10 },
            { label: "Group ID", cells: 8 },
            { label: "Status", cells: 7 },
            { label: "Source", cells: 5 },
          ]}
          rows={[
            [
              "Maya Chen",
              "Deployment operator",
              <span className="mono">grp-8841</span>,
              <Status tone="warning">pending</Status>,
              "SailPoint",
            ],
            [
              "Noah Williams",
              "Application owner",
              <span className="mono">grp-0412</span>,
              <Status tone="success">active</Status>,
              "Entra ID",
            ],
            [
              "Platform SRE",
              "Break-glass",
              <span className="mono">grp-0007</span>,
              <Status>eligible</Status>,
              "PAM",
            ],
          ]}
        />
      </BlueprintRegion>
    </>
  );
}

function Tickets({ appId }: { appId: string }) {
  const application = getApplication(appId);
  const [activeFilter, setActiveFilter] = useState("All");
  const items = [
    {
      type: "Incidents",
      time: "TODAY · 14:31",
      tone: "danger" as const,
      title: `${application.name} incident record opened from run evidence`,
      detail: `${application.owner} · ${application.environment} delivery`,
      status: "investigating",
    },
    {
      type: "Changes",
      time: "TODAY · 13:54",
      tone: "warning" as const,
      title: "CHG-772 connector runtime rotation",
      detail: "Cloud Foundations · completed",
      status: "complete",
    },
    {
      type: "Tickets",
      time: "MON · 09:12",
      tone: "success" as const,
      title: "REQ-9302 production access granted",
      detail: "SailPoint · evidence retained",
      status: "closed",
    },
  ];
  const visibleItems =
    activeFilter === "All"
      ? items
      : items.filter((item) => item.type === activeFilter);
  return (
    <>
      <PageLead
        index="04"
        eyebrow="APP / TICKETS & CHANGES"
        title="Operational record"
        description="Tickets, changes, and incidents remain ordered by application time."
        actions={
          <FixtureAction completed="Ticket draft opened" variant="default">
            <ExternalLink />
            Open pre-filled ticket
          </FixtureAction>
        }
      />
      <BlueprintRegion name="ticket-filter" rows={2} className="filter-rail">
        {["All", "Tickets", "Changes", "Incidents"].map((filter) => (
          <button
            className={activeFilter === filter ? "active" : ""}
            key={filter}
            onClick={() => setActiveFilter(filter)}
            aria-pressed={activeFilter === filter}
          >
            {filter}
          </button>
        ))}
      </BlueprintRegion>
      <BlueprintRule name="ticket-filter-end" />
      <BlueprintRegion
        name="ticket-timeline"
        rows={14}
        className="work-section"
      >
        <SectionHead index="A" title="Timeline" />
        <div className="timeline tickets" aria-live="polite">
          {visibleItems.map((item) => (
            <article key={item.title}>
              <time className="mono">{item.time}</time>
              <i className={item.tone} />
              <div>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </div>
              <Status tone={item.tone}>{item.status}</Status>
            </article>
          ))}
        </div>
      </BlueprintRegion>
    </>
  );
}

function Documentation({ appId }: { appId: string }) {
  const application = getApplication(appId);
  return (
    <>
      <PageLead
        index="05"
        eyebrow="APP / DOCUMENTATION"
        title="Document sources"
        description={`${application.name} source freshness and broken anchors are shown as evidence, never hidden.`}
      />
      <BlueprintRegion name="documents" rows={13} className="work-section">
        <SectionHead index="A" title="Sources" />
        <DataTable
          label="Document sources"
          columns={[
            { label: "ID", cells: 4 },
            { label: "Title", cells: 14 },
            { label: "Type · Source", cells: 9 },
            { label: "Owner", cells: 7 },
            { label: "Freshness", cells: 6 },
          ]}
          rows={[
            [
              <span className="mono">01</span>,
              "Operating guide",
              <span className="mono">md · github</span>,
              application.owner,
              <Status tone="success">2d</Status>,
            ],
            [
              <span className="mono">02</span>,
              "Production runbook",
              <span className="mono">page · confluence</span>,
              "Platform SRE",
              <Status tone="warning">48d</Status>,
            ],
            [
              <span className="mono">03</span>,
              "API contract",
              <span className="mono">openapi · backstage</span>,
              "Payments",
              <Status tone="danger">broken anchor</Status>,
            ],
          ]}
        />
      </BlueprintRegion>
    </>
  );
}

function Support({ appId }: { appId: string }) {
  const application = getApplication(appId);
  return (
    <>
      <PageLead
        index="06"
        eyebrow="APP / SUPPORT"
        title="Find the accountable route"
        description={`Every ${application.name} path names its owner, channel, and escalation—not just a generic help desk.`}
      />
      <BlueprintRegion
        name="support-routes"
        rows={14}
        className="support-routes"
      >
        <SectionHead index="A" title="Routes" />
        {[
          [
            "Deployment and runtime",
            application.owner,
            application.contact,
            "SRE on call",
          ],
          [
            "Cloud account and Terraform",
            "Cloud Foundations",
            "#cloud-foundations",
            "Platform incident",
          ],
          [
            "Identity and access",
            "Identity Platform",
            "#identity-help",
            "IAM duty manager",
          ],
        ].map(([topic, team, channel, escalation], index) => (
          <article key={topic}>
            <span className="mono">S·0{index + 1}</span>
            <div>
              <h3>{topic}</h3>
              <p>{team}</p>
            </div>
            <dl>
              <div>
                <dt>Channel</dt>
                <dd>{channel}</dd>
              </div>
              <div>
                <dt>Escalation</dt>
                <dd>{escalation}</dd>
              </div>
            </dl>
            <FixtureAction completed="Route copied">
              Contact
              <ArrowRight />
            </FixtureAction>
          </article>
        ))}
      </BlueprintRegion>
    </>
  );
}

export function WorkbenchPage({ appId, surface }: { appId: string; surface: string }) {
  const content =
    surface === "overview" ? (
      <Overview appId={appId} />
    ) : surface === "delivery" ? (
      <Delivery appId={appId} />
    ) : surface === "scaffold" ? (
      <ScaffoldExperience appId={appId} />
    ) : surface === "access" ? (
      <Access appId={appId} />
    ) : surface === "tickets" ? (
      <Tickets appId={appId} />
    ) : surface === "documentation" ? (
      <Documentation appId={appId} />
    ) : surface === "support" ? (
      <Support appId={appId} />
    ) : (
      <FutureSurface
        label={
          workbenchSurfaces.find((item) => item.slug === surface)?.label ??
          surface
        }
      />
    );
  return <ContentRail>{content}</ContentRail>;
}
