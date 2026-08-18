import {
  AlertTriangle,
  ArrowRight,
  Check,
  ExternalLink,
  Info,
  RotateCcw,
  Ticket,
  Wrench,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { getApplication } from "@/data/atlas";
import {
  BlueprintRegion,
  BlueprintRule,
  SectionLabel,
  Status,
} from "@/design-system/blueprint/primitives";

export function PageLead({
  index,
  eyebrow,
  title,
  description,
  actions,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <>
      <BlueprintRegion
        name={`${eyebrow}-lead`}
        rows={4}
        className="page-lead"
        aria-label={`${eyebrow} ${index}`}
      >
        <div>
          <h1 data-bp-text-axis="start">{title}</h1>
          <p>{description}</p>
        </div>
        <div className="page-lead-actions">{actions}</div>
      </BlueprintRegion>
      <BlueprintRule name={`${eyebrow}-lead-end`} strength="section" />
    </>
  );
}

export function FixtureAction({
  children,
  completed,
  variant = "outline",
}: {
  children: ReactNode;
  completed: string;
  variant?: "default" | "outline";
}) {
  const [isComplete, setIsComplete] = useState(false);
  return (
    <Button
      variant={variant}
      onClick={() => setIsComplete(true)}
      aria-live="polite"
    >
      {isComplete ? (
        <>
          <Check />
          {completed}
        </>
      ) : (
        children
      )}
    </Button>
  );
}

export function SectionHead({
  index,
  title,
  detail,
  action,
}: {
  index: string;
  title: string;
  detail?: string;
  action?: ReactNode;
}) {
  return (
    <header className="section-head">
      <div>
        <SectionLabel index={index}>{title}</SectionLabel>
        {detail ? <p>{detail}</p> : null}
      </div>
      {action}
    </header>
  );
}

export function DataTable({
  columns,
  rows,
  label = "Data",
}: {
  columns: { label: string; cells: number; align?: "end" }[];
  rows: ReactNode[][];
  label?: string;
}) {
  return (
    <div className="bp-table-wrap">
      <table className="bp-table" aria-label={label} data-bp-table>
        <colgroup>
          {columns.map((column) => (
            <col
              key={column.label}
              style={{ width: `${column.cells * 32}px` }}
            />
          ))}
        </colgroup>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.label}
                className={column.align === "end" ? "numeric" : undefined}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} data-bp-baseline-group={`row-${rowIndex}`}>
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={
                    columns[cellIndex]?.align === "end" ? "numeric" : undefined
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function InlineDiagnosis({
  appId = "pay-4821",
  environment,
  runId = "run-1842",
  stage = "terraform-apply",
  expanded = false,
}: {
  appId?: string;
  environment?: string;
  runId?: string;
  stage?: string;
  expanded?: boolean;
}) {
  const application = getApplication(appId);
  const activeEnvironment = environment ?? application.environment;
  return (
    <div className="inline-diagnosis">
      <div className="diagnosis-mark">
        <AlertTriangle />
      </div>
      <div>
        <p className="mono">{application.name.toUpperCase()} · {activeEnvironment} · {runId.toUpperCase()} · {stage.toUpperCase()}</p>
        <h3>Workload identity expired before the connector exchange.</h3>
        <p>
          Confidence <strong className="mono">0.92</strong> · Correlated with
          the connector runtime rotation at 13:54 UTC.
        </p>
        {expanded ? (
          <div className="diagnosis-evidence" aria-label="Expanded diagnostic evidence">
            <strong>Evidence · 3 source records</strong>
            <pre>
              connector.log:441 OIDC token expired 184s before exchange{`\n`}
              platform-change-772 connector runtime rotated at 13:54 UTC{`\n`}
              run-1841 retired credential path observed
            </pre>
            <p className="mono">RUN {runId} · CHANGE chg-772 · LOG connector.log:441</p>
          </div>
        ) : (
          <details>
            <summary>View 3 evidence records</summary>
            <pre>
              connector.log:441 OIDC token expired 184s before exchange{`\n`}
              platform-change-772 connector runtime rotated{`\n`}run-1841 retired
              credential path observed
            </pre>
          </details>
        )}
      </div>
      <div className="diagnosis-actions">
        <FixtureAction completed="Re-run queued">
          <RotateCcw />
          Re-run
        </FixtureAction>
        <FixtureAction completed="Ticket prepared">
          <Ticket />
          Open ticket
        </FixtureAction>
        <a href={`/prototype/${appId}/diagnose/${runId}`}>
          Full diagnosis <ArrowRight />
        </a>
      </div>
    </div>
  );
}

export function FutureSurface({ label }: { label: string }) {
  return (
    <BlueprintRegion name="future-surface" rows={12} className="future-surface">
      <span className="future-coordinate mono">X·32 / Y·08</span>
      <div>
        <Info />
        <h2>{label} is intentionally not simulated.</h2>
        <p>
          The architecture reserves this coordinate, but the MVP has no
          trustworthy source data or governed action for it yet.
        </p>
        <Button
          variant="outline"
          disabled
          title="Architecture source is available in the local project"
        >
          <ExternalLink />
          Unavailable in fixture
        </Button>
      </div>
    </BlueprintRegion>
  );
}

export function Provenance({ children }: { children: ReactNode }) {
  return (
    <span className="provenance">
      <Wrench />
      {children}
    </span>
  );
}

export function EnvironmentFlow({ version = "v2.19.0", healthy = false }: { version?: string; healthy?: boolean }) {
  return (
    <div className="environment-flow">
      {[
        ["DEV", version, "success"],
        ["UAT", version, "success"],
        ["PROD", version, healthy ? "success" : "danger"],
      ].map(([env, version, tone], index) => (
        <div className="environment-node" key={env}>
          <span className="mono">0{index + 1}</span>
          <div>
            <p>{env}</p>
            <strong className="mono">{version}</strong>
          </div>
          <Status tone={tone as "success" | "danger"}>
            {tone === "danger" ? "blocked" : "ready"}
          </Status>
          {index < 2 ? <ArrowRight className="flow-arrow" /> : null}
        </div>
      ))}
    </div>
  );
}
