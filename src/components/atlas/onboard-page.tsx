import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileCode2,
  Play,
  RotateCcw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getApplication, onboardSteps } from "@/data/atlas";
import {
  BlueprintRegion,
  BlueprintRule,
  ContentRail,
  Metric,
  Status,
} from "@/design-system/blueprint/primitives";
import {
  FixtureAction,
  InlineDiagnosis,
  PageLead,
  Provenance,
  SectionHead,
} from "./page-parts";
import { ScaffoldExperience } from "./workbench-page";

const stepEvidence: Record<string, readonly [string, string, string]> = {
  "01": ["Resolve identity", "Entra ID", "Role and ownership scope resolved"],
  "02": ["Register app", "Service catalog", "App code cat-6012 registered"],
  "03": ["Connect repository", "GitHub Enterprise", "atlas-catalog connected"],
  "04": ["Assign account", "AWS Foundations", "dev-platform-042 assigned"],
  "07": ["Open pull request", "GitHub Enterprise", "PR #482 opened from the generated harness"],
  "08": ["Deploy to DEV", "Harness", "Pipeline #1867 deployed the reviewed change"],
  "09": ["Verify evidence", "Atlas evidence", "URL, health, and deployment proof verified"],
};

function StartState() {
  const [appCode, setAppCode] = useState("");
  return (
    <>
      <PageLead
        index="00"
        eyebrow="ONBOARD / START"
        title="Start with the application code"
        description="Identity is already resolved. Atlas asks only for the one value it cannot safely infer."
        actions={<Status>not started</Status>}
      />
      <BlueprintRegion name="onboard-start" rows={12} className="onboard-start">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (appCode.trim()) {
              const normalized = appCode.trim().toLowerCase();
              window.location.assign(`/prototype/onboard?stage=01&appCode=${encodeURIComponent(normalized)}`);
            }
          }}
        >
          <SectionHead
            index="A"
            title="Application code"
            detail="Team, owner, account, and repository are resolved later with provenance."
          />
          <label htmlFor="onboard-app-code">App code</label>
          <Input
            id="onboard-app-code"
            value={appCode}
            onChange={(event) => setAppCode(event.target.value)}
            placeholder="e.g. CAT-6012"
            required
            autoComplete="off"
          />
          <p>No infrastructure changes occur until a reviewed pull request is opened.</p>
          <Button type="submit">
            Generate golden path <ArrowRight />
          </Button>
        </form>
        <aside>
          <SectionHead index="B" title="Already known" />
          <Provenance>Entra ID · Ziyu</Provenance>
          <Provenance>SailPoint · application owner</Provenance>
          <Provenance>Portfolio · no active application</Provenance>
        </aside>
      </BlueprintRegion>
    </>
  );
}

function BlockedStage({ appCode, account, repository, workspace }: { appCode: string; account: string; repository: string; workspace: string }) {
  return (
    <>
      <PageLead
        index="05"
        eyebrow="ONBOARD / GOLDEN PATH"
        title="Provision workspace"
        description="Create the governed Terraform workspace that will carry atlas-catalog into its first DEV deployment."
        actions={<Status tone="danger">blocked</Status>}
      />
      <BlueprintRegion name="onboard-context" rows={5} className="metric-grid metric-grid-4">
        <Metric label="CURRENT STEP" value="05" note="of 09" />
        <Metric label="ASSETS" value="04" note="resolved" tone="success" />
        <Metric label="ELAPSED" value="08:42" note="minutes" />
        <Metric label="BLOCKER" value="01" note="action required" tone="danger" />
      </BlueprintRegion>
      <BlueprintRule name="onboard-context-end" strength="section" />
      <BlueprintRegion name="step-workspace" rows={7} className="split-section">
        <div>
          <SectionHead index="A" title="Resolved context" detail="Inputs are inherited from identity and prior steps." />
          <dl className="definition-grid">
            <div><dt>App code</dt><dd className="mono">{appCode}</dd></div>
            <div><dt>AWS account</dt><dd className="mono">{account}</dd></div>
            <div><dt>Repository</dt><dd>{repository}</dd></div>
            <div><dt>Workspace</dt><dd className="mono">{workspace}</dd></div>
          </dl>
        </div>
        <aside className="evidence-rail">
          <SectionHead index="B" title="Provenance" />
          <Provenance>Entra ID · resolved</Provenance>
          <Provenance>Service catalog · confirmed</Provenance>
          <Provenance>GitHub Enterprise · connected</Provenance>
        </aside>
      </BlueprintRegion>
      <BlueprintRule name="step-workspace-end" strength="section" />
      <BlueprintRegion name="blocked-diagnosis" rows={9} className="diagnosis-section">
        <SectionHead index="C" title="Why this step stopped" detail="The diagnosis stays attached to this failed workspace run." />
        <InlineDiagnosis appId={appCode} environment="DEV" runId="run-setup-05" stage="workspace-provision" expanded />
      </BlueprintRegion>
      <BlueprintRule name="onboard-diagnosis-end" strength="section" />
      <BlueprintRegion name="onboard-actions" rows={4} className="action-strip">
        <div>
          <FileCode2 />
          <span><strong>Workspace configuration is ready.</strong><small>No automatic change will be made.</small></span>
        </div>
        <div>
          <FixtureAction completed="TFE reference copied"><ExternalLink />Open TFE</FixtureAction>
          <FixtureAction completed="Checks queued"><RotateCcw />Re-run checks</FixtureAction>
          <FixtureAction completed="Step queued" variant="default"><Play />Continue step</FixtureAction>
        </div>
      </BlueprintRegion>
    </>
  );
}

function StepState({ stage, appCode, completedThrough }: { stage: string; appCode: string; completedThrough: number }) {
  const step = onboardSteps.find(([index]) => index === stage) ?? onboardSteps[0];
  const [, title, status] = step;
  const [, source, evidence] = stepEvidence[stage] ?? [title, "Atlas", "Preview available"];
  const activeEvidence = stage === "02" ? `App code ${appCode} registered` : evidence;
  const stageNumber = Number(stage);
  const completed = status === "done" || stageNumber <= completedThrough;
  const nextStage = stage === "07" ? "08" : stage === "08" ? "09" : null;
  return (
    <>
      <PageLead
        index={stage}
        eyebrow="ONBOARD / GOLDEN PATH"
        title={title}
        description={completed ? "Review the evidence captured when this step completed." : "Preview what Atlas will resolve and what evidence this step must produce."}
        actions={<Status tone={completed ? "success" : "neutral"}>{completed ? "complete" : "preview"}</Status>}
      />
      <BlueprintRegion name={`onboard-step-${stage}`} rows={12} className="onboard-step-state">
        <section>
          <SectionHead index="A" title={completed ? "Captured evidence" : "Completion contract"} />
          <dl className="definition-grid">
            <div><dt>Source</dt><dd>{source}</dd></div>
            <div><dt>Evidence</dt><dd>{activeEvidence}</dd></div>
            <div><dt>Application</dt><dd className="mono">{appCode}</dd></div>
            <div><dt>Environment</dt><dd className="mono">DEV</dd></div>
          </dl>
        </section>
        <aside>
          <SectionHead index="B" title="Governed hand-off" />
          <p>{completed ? "This step can be revisited without changing its recorded output." : "Pending steps remain read-only until their prerequisites have evidence."}</p>
          {completed && nextStage ? <Button render={<a href={`/prototype/onboard?stage=${nextStage}&appCode=${encodeURIComponent(appCode)}&completedThrough=${nextStage === "08" ? 8 : completedThrough}`} />}>Continue to step {nextStage} <ArrowRight /></Button> : null}
          {stage === "09" && !completed && completedThrough >= 8 ? <Button render={<a href={`/prototype/onboard?stage=09&appCode=${encodeURIComponent(appCode)}&completedThrough=9`} />}>Verify evidence <ArrowRight /></Button> : null}
          {stage === "09" && completed ? <Button render={<a href={`/prototype/onboard?stage=complete&appCode=${encodeURIComponent(appCode)}&completedThrough=9`} />}>Verify completion <ArrowRight /></Button> : null}
        </aside>
      </BlueprintRegion>
    </>
  );
}

function CompleteState({ appCode, appName }: { appCode: string; appName: string }) {
  return (
    <>
      <PageLead
        index="09"
        eyebrow="ONBOARD / COMPLETE"
        title={`${appName} is live in DEV`}
        description="The first deployment and its source-backed evidence are complete. The application can now enter its workbench."
        actions={<Status tone="success">verified</Status>}
      />
      <BlueprintRegion name="onboard-complete" rows={7} className="metric-grid metric-grid-3">
        <Metric label="DEPLOYMENT" value="1867" note="Harness · passed" tone="success" />
        <Metric label="HEALTH" value="03/03" note="checks passing" tone="success" />
        <Metric label="EVIDENCE" value="07" note="source records" tone="success" />
      </BlueprintRegion>
      <BlueprintRule name="onboard-complete-end" strength="section" />
      <BlueprintRegion name="onboard-handoff" rows={6} className="onboard-handoff">
        <SectionHead index="A" title="Workbench hand-off" detail="Identity now resolves this application as an active destination." />
        <p className="mono">https://{appName}.dev.example.net</p>
        <Button render={<a href={`/prototype/${appCode}/overview`} />}>Open application workbench <ArrowRight /></Button>
        <p><CheckCircle2 />Deployment, ownership, repository, and health evidence retained.</p>
      </BlueprintRegion>
    </>
  );
}

export function OnboardPage({ stage, appCode = "cat-6012", completedThrough = 0 }: { stage: string; appCode?: string; completedThrough?: number }) {
  const application = getApplication(appCode);
  return (
    <ContentRail>
      {stage === "start" ? (
        <StartState />
      ) : stage === "05" ? (
        <BlockedStage appCode={appCode} account={application.account} repository={application.repository} workspace={application.workspace} />
      ) : stage === "06" ? (
        <ScaffoldExperience
          appId={appCode}
          applicationName={application.name}
          account={application.account}
          repository={application.repository}
          initialPhase="decide"
          embedded
        />
      ) : stage === "complete" ? (
        <CompleteState appCode={appCode} appName={application.name} />
      ) : (
        <StepState stage={stage} appCode={appCode} completedThrough={completedThrough} />
      )}
    </ContentRail>
  );
}
