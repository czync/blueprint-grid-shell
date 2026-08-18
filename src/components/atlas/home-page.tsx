import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  GitPullRequest,
  ShieldAlert,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { applications } from "@/data/atlas";
import {
  BlueprintRegion,
  BlueprintRule,
  ContentRail,
  SectionLabel,
  Status,
} from "@/design-system/blueprint/primitives";
import { SectionHead } from "./page-parts";

export function HomePage() {
  const attentionApps = applications.filter((app) => app.health === "attention");
  const healthyApps = applications.filter((app) => app.health === "healthy");
  return (
    <ContentRail mode="global">
      <BlueprintRegion name="home-intro" rows={5} className="home-intro">
        <div>
          <p className="identity-path mono">
            ENTRA ID <span>→</span> SAILPOINT ROLE <span>→</span> APPLICATIONS
          </p>
          <h1>Good afternoon, Ziyu.</h1>
          <p>
            <strong>3 applications</strong> are in your scope.{" "}
            <strong className="danger-text">1 needs attention.</strong>
          </p>
        </div>
        <div className="home-index mono">HOME / 00</div>
      </BlueprintRegion>
      <BlueprintRule name="home-intro-end" strength="section" />
      <BlueprintRegion name="continue" rows={5} className="home-section">
        <SectionHead
          index="01"
          title="Continue"
          detail="Resume work with its full application context."
        />
        <a className="continue-row" href="/prototype/pay-4821/scaffold">
          <span className="row-icon accent">
            <Clock3 />
          </span>
          <span>
            <strong>Generate the payments event consumer</strong>
            <small>payments-api · Scaffold · decisions saved 18 min ago</small>
          </span>
          <span className="progress-rail">
            <i style={{ width: "68%" }} />
          </span>
          <ArrowRight />
        </a>
      </BlueprintRegion>
      <BlueprintRule name="continue-end" strength="section" />
      <BlueprintRegion name="needs-you" rows={7} className="home-section">
        <SectionHead
          index="02"
          title="Needs you"
          detail="Actionable work only. Healthy applications stay quiet."
        />
        <div className="triage-list">
          <a href="/prototype/pay-4821/delivery">
            <span className="row-icon danger">
              <ShieldAlert />
            </span>
            <span>
              <strong>Deployment run 1842 failed in PROD</strong>
              <small>payments-api · Terraform connector · 14:26 UTC</small>
            </span>
            <Status tone="danger">failed</Status>
            <ArrowRight />
          </a>
          <a href="/prototype/pay-4821/access">
            <span className="row-icon warning">
              <GitPullRequest />
            </span>
            <span>
              <strong>Two access requests await approval</strong>
              <small>payments-api · SailPoint · owner action</small>
            </span>
            <Status tone="warning">pending</Status>
            <ArrowRight />
          </a>
        </div>
      </BlueprintRegion>
      <BlueprintRule name="needs-end" strength="section" />
      <BlueprintRegion name="applications" rows={8} className="home-section">
        <SectionHead
          index="03"
          title="My applications"
          detail="Attention stays expanded; healthy applications collapse into one quiet rail."
        />
        <div className="application-list">
          {attentionApps.map((app, index) => (
            <a key={app.id} href={`/prototype/${app.id}/overview`}>
              <span className="app-coordinate mono">A·0{index + 1}</span>
              <span>
                <strong>{app.name}</strong>
                <small>
                  {app.id} · {app.owner}
                </small>
              </span>
              <span className="mono app-version">{app.version}</span>
              <Status tone="danger">{app.health}</Status>
              <ArrowRight />
            </a>
          ))}
          <div className="healthy-application-row">
            <span className="app-coordinate mono">A·02—03</span>
            <span>
              <strong>Healthy applications</strong>
              <small>{healthyApps.length} quiet · no owner action</small>
            </span>
            <div className="healthy-app-links">
              {healthyApps.map((app) => (
                <a key={app.id} href={`/prototype/${app.id}/overview`}>
                  {app.name} <ArrowRight />
                </a>
              ))}
            </div>
            <Status tone="success">healthy</Status>
          </div>
        </div>
      </BlueprintRegion>
      <BlueprintRule name="applications-end" strength="section" />
      <BlueprintRegion name="home-footer" rows={4} className="home-footer">
        <div>
          <SectionLabel index="04">NEXT ENTRY</SectionLabel>
          <h2>Bring another application onto the paved road.</h2>
        </div>
        <Button render={<a href="/prototype/onboard?stage=start" />}>
          Onboard an application
          <ArrowRight />
        </Button>
        <p>
          <CheckCircle2 />
          Platform change window closes Friday, 18:00 UTC.
        </p>
      </BlueprintRegion>
    </ContentRail>
  );
}
