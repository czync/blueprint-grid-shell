import { ArrowRight, Search } from "lucide-react";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import { catalogItems } from "@/data/atlas";
import {
  BlueprintRegion,
  BlueprintRule,
  ContentRail,
  Status,
} from "@/design-system/blueprint/primitives";
import { DataTable, SectionHead } from "./page-parts";

export function CatalogPage() {
  const [query, setQuery] = useState("");
  const visibleItems = catalogItems.filter(([, title, detail]) =>
    `${title} ${detail}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <ContentRail mode="global">
      <BlueprintRegion name="catalog-search" rows={7} className="catalog-hero">
        <h1>What do you need to move forward?</h1>
        <label>
          <Search />
          <span className="sr-only">
            Search platform journeys, services, and sources
          </span>
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search journeys, services, sources…"
          />
        </label>
        <p>
          Search resolves an intent first, then carries the application context
          into the destination.
        </p>
      </BlueprintRegion>
      <BlueprintRule name="catalog-hero-end" strength="section" />
      <BlueprintRegion name="journeys" rows={9} className="catalog-section">
        <SectionHead
          index="01"
          title="Journeys"
          detail={`${visibleItems.length} governed paths match this intent.`}
        />
        <div className="journey-list">
          {visibleItems.map(([index, title, detail, Icon]) => (
            <a href="/prototype/onboard" key={index}>
              <span className="mono">J·{index}</span>
              <Icon />
              <span>
                <strong>{title}</strong>
                <small>{detail}</small>
              </span>
              <ArrowRight />
            </a>
          ))}
          {visibleItems.length === 0 ? (
            <p className="catalog-empty">
              No journey matches this fixture query.
            </p>
          ) : null}
        </div>
      </BlueprintRegion>
      <BlueprintRule name="journeys-end" strength="section" />
      <BlueprintRegion
        name="service-index"
        rows={8}
        className="catalog-section"
      >
        <SectionHead
          index="02"
          title="Service index"
          detail="Source-backed entries, not a marketing inventory."
        />
        <DataTable
          label="Service index"
          columns={[
            { label: "ID", cells: 4 },
            { label: "Service", cells: 13 },
            { label: "Owner", cells: 10 },
            { label: "Freshness", cells: 7 },
            { label: "State", cells: 6 },
          ]}
          rows={[
            [
              <span className="mono">svc-042</span>,
              "ECS Runtime",
              "Runtime Platform",
              <span className="mono">42s</span>,
              <Status tone="success">available</Status>,
            ],
            [
              <span className="mono">svc-109</span>,
              "Identity Broker",
              "Identity Platform",
              <span className="mono">3m</span>,
              <Status tone="success">available</Status>,
            ],
            [
              <span className="mono">svc-207</span>,
              "Terraform Connector",
              "Cloud Foundations",
              <span className="mono">18m</span>,
              <Status tone="warning">degraded</Status>,
            ],
          ]}
        />
      </BlueprintRegion>
      <BlueprintRule name="service-index-end" strength="section" />
      <BlueprintRegion
        name="catalog-footer"
        rows={4}
        className="catalog-footer"
      >
        <SectionHead
          index="03"
          title="Platform desk"
          detail="Availability · newsletter · support · source registry"
        />
        <Status tone="warning">1 active advisory</Status>
      </BlueprintRegion>
    </ContentRail>
  );
}
