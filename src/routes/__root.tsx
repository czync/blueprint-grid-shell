import { createRootRoute, Outlet } from "@tanstack/react-router"

import { AppShell } from "@/components/shell/app-shell"

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: () => (
    <section className="not-found">
      <p className="mono">404 / COORDINATE NOT FOUND</p>
      <h1>This workspace route does not exist.</h1>
      <a href="/prototype">Return to Atlas home</a>
    </section>
  ),
})

function RootComponent() {
  return <AppShell><Outlet /></AppShell>
}
