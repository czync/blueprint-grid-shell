import { useLocation } from "@tanstack/react-router";
import {
  AppWindow,
  Bot,
  Check,
  ChevronDown,
  Grid2X2,
  Moon,
  Search,
  Sparkles,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getApplication, onboardSteps, workbenchSurfaces } from "@/data/atlas";
import { cn } from "@/lib/utils";

const appMatch = /^\/prototype\/([^/]+)(?:\/([^/]+))?/;

function AtlasBrand() {
  return (
    <a className="atlas-brand" href="/prototype" aria-label="Atlas home">
      <span className="atlas-registration">
        <Grid2X2 />
      </span>
      <span>Atlas</span>
    </a>
  );
}

function GlobalNav({ pathname }: { pathname: string }) {
  return (
    <nav className="global-nav" aria-label="Global">
      {[
        ["Home", "/prototype"],
        ["Onboard", "/prototype/onboard?stage=start"],
        ["Catalog", "/prototype/catalog"],
      ].map(([label, href]) => (
        <a key={href} href={href} className={cn(pathname === href.split("?")[0] && "active")}>
          {label}
        </a>
      ))}
    </nav>
  );
}

function AskAtlas({ floating = false }: { floating?: boolean }) {
  const [question, setQuestion] = useState("");
  const [submitted, setSubmitted] = useState(false);
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            className={floating ? "ask-fab" : "ask-action"}
            variant={floating ? "default" : "ghost"}
          />
        }
      >
        <Sparkles />
        Ask Atlas
      </SheetTrigger>
      <SheetContent side="right" className="ask-sheet">
        <SheetHeader>
          <SheetTitle>Ask Atlas</SheetTitle>
          <SheetDescription>
            Synthetic assistant flow. Choose an application before opening
            operational evidence.
          </SheetDescription>
        </SheetHeader>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (question.trim()) setSubmitted(true);
          }}
        >
          <label htmlFor={floating ? "ask-fab-input" : "ask-topbar-input"}>
            Question
          </label>
          <Input
            id={floating ? "ask-fab-input" : "ask-topbar-input"}
            value={question}
            onChange={(event) => {
              setQuestion(event.target.value);
              setSubmitted(false);
            }}
            placeholder="Why did the PROD run fail?"
          />
          <Button type="submit">Resolve context</Button>
        </form>
        {submitted ? (
          <div className="ask-result" aria-live="polite">
            <p className="mono">APPLICATION CONTEXT REQUIRED</p>
            <strong>Choose an application before resolving operational evidence.</strong>
            <a href="/prototype">
              Choose application →
            </a>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}

function Topbar({
  pathname,
  mode,
  appId,
  appName,
  appHealth,
  appEnvironment,
}: {
  pathname: string;
  mode: "global" | "onboard" | "app";
  appId?: string;
  appName?: string;
  appHealth?: "healthy" | "attention";
  appEnvironment?: string;
}) {
  const [appQuestion, setAppQuestion] = useState("");
  return (
    <header className="atlas-topbar" data-bp-line-owner="topbar-boundary">
      <div className="topbar-brand-cell">
        <SidebarTrigger className="sidebar-mobile-trigger" />
        <AtlasBrand />
      </div>
      {mode === "app" ? (
        <form
          className="ask-field"
          onSubmit={(event) => {
            event.preventDefault();
            if (appQuestion.trim())
              window.location.assign(
                appHealth === "healthy"
                  ? `/prototype/${appId}/delivery`
                  : `/prototype/${appId}/diagnose/run-1842`,
              );
          }}
        >
          <Bot />
          <label className="sr-only" htmlFor="app-question">
            Ask about this application
          </label>
          <Input
            id="app-question"
            value={appQuestion}
            onChange={(event) => setAppQuestion(event.target.value)}
            placeholder={`Ask about ${appName ?? "this application"}…`}
          />
        </form>
      ) : (
        <GlobalNav pathname={pathname} />
      )}
      <div className="topbar-tools">
        {mode !== "app" ? (
          <Button
            render={<a href="/prototype/catalog" />}
            variant="ghost"
            size="icon-sm"
            aria-label="Search catalog"
          >
            <Search />
          </Button>
        ) : null}
        {mode === "app" ? (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="ghost" className="app-switcher" />}
            >
              <AppWindow />
              {appName}
              <ChevronDown />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Applications</DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() =>
                  window.location.assign("/prototype/pay-4821/overview")
                }
              >
                {appId === "pay-4821" ? <Check /> : null}
                payments-api
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() =>
                  window.location.assign("/prototype/ord-1830/overview")
                }
              >
                {appId === "ord-1830" ? <Check /> : null}
                orders-worker
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() =>
                  window.location.assign("/prototype/idn-0942/overview")
                }
              >
                {appId === "idn-0942" ? <Check /> : null}
                identity-edge
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => window.location.assign("/prototype")}
              >
                View all applications
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <AskAtlas />
        )}
        <span className="fixture-chip">SYNTHETIC</span>
        <span className="environment-chip">
          {mode === "app"
            ? `${appEnvironment ?? "UNKNOWN"} · ${appEnvironment === "UNKNOWN" ? "UNRESOLVED" : appHealth === "healthy" ? "HEALTHY" : "DEGRADED"}`
            : "3 APPS"}
        </span>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Theme unavailable in fixture"
          title="Theme switching is unavailable in this fixture"
          disabled
        >
          <Moon />
        </Button>
        <span
          className="user-mark"
          aria-label="Signed in as synthetic user Ziyu"
        >
          ZY
        </span>
      </div>
    </header>
  );
}

function WorkbenchSidebar({
  pathname,
  appId = "pay-4821",
  appName,
  appOwner,
  appEnvironment,
}: {
  pathname: string;
  appId?: string;
  appName: string;
  appOwner: string;
  appEnvironment: string;
}) {
  return (
    <Sidebar
      collapsible="icon"
      className="atlas-sidebar"
      data-bp-line-owner="sidebar-spine"
    >
      <SidebarHeader className="sidebar-context group-data-[collapsible=icon]:hidden">
        <p>Application</p>
        <strong>{appName}</strong>
        <span className="mono">{appId} · {appEnvironment}</span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workbench</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {workbenchSurfaces.map(({ slug, label, icon: Icon, future }) => {
                const href = `/prototype/${appId}/${slug}`;
                const active = pathname === href;
                return (
                  <SidebarMenuItem key={slug}>
                    <SidebarMenuButton
                      render={
                        <a
                          href={href}
                          aria-current={active ? "page" : undefined}
                        />
                      }
                      isActive={active}
                      tooltip={label}
                    >
                      <Icon />
                      <span>{label}</span>
                      {future ? (
                        <SidebarMenuBadge>soon</SidebarMenuBadge>
                      ) : null}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="sidebar-proof group-data-[collapsible=icon]:hidden">
        <span>
          <i />
          Platform reachable
        </span>
        <small>{appOwner} · evidence fresh</small>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

function OnboardSidebar({ currentStage, appCode, completedThrough }: { currentStage: string; appCode?: string; completedThrough?: number }) {
  const currentNumber =
    currentStage === "start"
      ? 1
      : currentStage === "complete"
        ? 9
        : Number(currentStage);
  const completedSteps = currentStage === "complete"
    ? 9
    : completedThrough ?? (currentNumber <= 6 ? Math.max(0, currentNumber - 1) : 6);
  return (
    <Sidebar
      collapsible="offcanvas"
      className="atlas-sidebar onboard-sidebar"
      data-bp-line-owner="sidebar-spine"
    >
      <SidebarHeader className="sidebar-context">
        <p>Golden path</p>
        <strong>First DEV deployment</strong>
        <span className="mono">APP · {appCode?.toUpperCase() ?? "NEW"}</span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Progress · {completedSteps} / 9</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {onboardSteps.map(([index, label]) => {
                const stepNumber = Number(index);
                const selected =
                  currentStage === "start"
                    ? stepNumber === 1
                    : currentStage === "complete"
                      ? stepNumber === 9
                      : currentStage === index;
                const visualStatus = selected
                  ? "active"
                    : stepNumber <= completedSteps || currentStage === "complete"
                    ? "done"
                    : "pending";
                return (
                <SidebarMenuItem key={index}>
                  <SidebarMenuButton
                    render={<a href={`/prototype/onboard?stage=${index}${appCode ? `&appCode=${encodeURIComponent(appCode)}` : ""}${completedThrough !== undefined ? `&completedThrough=${completedThrough}` : ""}`} />}
                    isActive={selected}
                    className={`step-${visualStatus}`}
                  >
                    <span className="step-index">
                        {visualStatus === "done" ? <Check /> : index}
                    </span>
                    <span>{label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )})}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="onboard-assets">
        <p>
          Assets <span>{currentStage === "start" ? 0 : currentStage === "complete" ? 7 : Math.min(4, completedSteps)}</span>
        </p>
        <p>
          Elapsed <span className="mono">{currentStage === "start" ? "00:00" : "08:42"}</span>
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const location = useLocation();
  const { pathname } = location;
  const match = pathname.match(appMatch);
  const isGlobal =
    pathname === "/prototype" ||
    pathname === "/prototype/" ||
    pathname === "/prototype/catalog" ||
    pathname === "/";
  const mode =
    pathname === "/prototype/onboard" ? "onboard" : isGlobal ? "global" : "app";
  const appId = mode === "app" ? match?.[1] : undefined;
  const application = getApplication(appId);
  const currentStage = String(
    (location.search as { stage?: unknown }).stage ?? "start",
  );
  const onboardAppCode = (location.search as { appCode?: string }).appCode;
  const onboardCompletedThrough = (location.search as { completedThrough?: number }).completedThrough;
  return (
    <TooltipProvider>
      <SidebarProvider
        defaultOpen={
          !pathname.includes("/scaffold") && !pathname.includes("/diagnose/")
        }
      >
        <div className={`atlas-shell shell-${mode}`}>
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <Topbar
            pathname={pathname}
            mode={mode}
            appId={appId}
            appName={application.name}
            appHealth={application.health}
            appEnvironment={application.environment}
          />
          {mode === "app" ? (
            <WorkbenchSidebar
              pathname={pathname}
              appId={appId}
              appName={application.name}
              appOwner={application.owner}
              appEnvironment={application.environment}
            />
          ) : null}
          {mode === "onboard" ? (
            <OnboardSidebar currentStage={currentStage} appCode={onboardAppCode} completedThrough={onboardCompletedThrough} />
          ) : null}
          <main
            id="main-content"
            className="atlas-workspace"
            data-bp-canvas
            data-bp-grid="8 32 128"
          >
            {children}
          </main>
          {mode === "global" ? <AskAtlas floating /> : null}
        </div>
      </SidebarProvider>
    </TooltipProvider>
  );
}
