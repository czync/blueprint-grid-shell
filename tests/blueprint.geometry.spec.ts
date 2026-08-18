import { expect, test } from "@playwright/test"

const tolerance = 0.25

test("app shell derives its authored rail from 32px cells", async ({ page }) => {
  await page.goto("/prototype/pay-4821/overview")
  await page.evaluate(() => document.fonts.ready)

  const geometry = await page.locator("[data-bp-rail='40c']").evaluate((rail) => {
    const railRect = rail.getBoundingClientRect()
    const workspaceRect = document.querySelector("[data-bp-canvas]")!.getBoundingClientRect()
    const sidebar = document.querySelector("[data-slot='sidebar-container']")!.getBoundingClientRect()
    const topbar = document.querySelector(".atlas-topbar")!.getBoundingClientRect()
    return { railX: railRect.x, railWidth: railRect.width, workspaceX: workspaceRect.x, sidebarWidth: sidebar.width, topbarHeight: topbar.height }
  })

  expect(Math.abs(geometry.sidebarWidth - 256)).toBeLessThanOrEqual(tolerance)
  expect(Math.abs(geometry.topbarHeight - 64)).toBeLessThanOrEqual(tolerance)
  expect(Math.abs(geometry.railWidth - 1280)).toBeLessThanOrEqual(tolerance)
  expect(Math.abs(geometry.railX - geometry.workspaceX - 32)).toBeLessThanOrEqual(tolerance)
  expect(1920 - (geometry.railX + geometry.railWidth)).toBe(352)
})

test("global shell preserves a 128px origin and visible right grid field", async ({ page }) => {
  await page.goto("/prototype")
  await page.evaluate(() => document.fonts.ready)
  const rect = await page.locator("[data-bp-rail='40c']").evaluate((element) => ({ ...element.getBoundingClientRect().toJSON() }))
  expect(Math.abs(rect.x - 128)).toBeLessThanOrEqual(tolerance)
  expect(Math.abs(rect.width - 1280)).toBeLessThanOrEqual(tolerance)
  expect(1920 - rect.x - rect.width).toBe(512)
})

test("grid phase, rules, rows, and numeric tables stay on the contract", async ({ page }) => {
  await page.goto("/prototype/pay-4821/delivery")
  await page.evaluate(() => document.fonts.ready)

  const canvas = page.locator("[data-bp-canvas]")
  await expect(canvas).toBeVisible()
  const result = await canvas.evaluate((canvas) => {
    const rules = [...document.querySelectorAll<HTMLElement>("[data-bp-rule]")].map((rule) => rule.getBoundingClientRect().y)
    const rows = [...document.querySelectorAll<HTMLElement>("[data-bp-rows]")].map((region) => {
      const rect = region.getBoundingClientRect()
      return { expected: Number(region.dataset.bpRows) * 32, actual: rect.height }
    })
    const cols = [...document.querySelectorAll<HTMLTableColElement>("[data-bp-table] col")].map((col) => col.getBoundingClientRect().width)
    const baselineSpreads = [...document.querySelectorAll<HTMLTableRowElement>("tbody [data-bp-baseline-group]")].map((row) => {
      const baselines = [...row.cells].map((cell) => {
        const probe = document.createElement("span")
        probe.style.cssText = "display:inline-block;width:0;height:0;padding:0;border:0;vertical-align:baseline"
        cell.append(probe)
        const baseline = probe.getBoundingClientRect().top
        probe.remove()
        return baseline
      })
      return Math.max(...baselines) - Math.min(...baselines)
    })
    const dotCenterDeltas = [...document.querySelectorAll<HTMLElement>("[data-bp-status-label]")].map((status) => {
      const dot = status.querySelector<HTMLElement>(".bp-status-dot")!.getBoundingClientRect()
      const text = status.querySelector<HTMLElement>("[data-bp-status-text]")!.getBoundingClientRect()
      return Math.abs(dot.y + dot.height / 2 - (text.y + text.height / 2))
    })
    const owners = [...document.querySelectorAll<HTMLElement>("[data-bp-rule], [data-bp-line-owner]")].map((owner) => owner.dataset.bpRule ?? owner.dataset.bpLineOwner)
    return { backgroundSize: getComputedStyle(canvas).backgroundSize, rules, rows, cols, baselineSpreads, dotCenterDeltas, owners, overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth }
  })

  expect(result.backgroundSize).toContain("8px 8px")
  expect(result.backgroundSize).toContain("32px 32px")
  expect(result.backgroundSize).toContain("128px 128px")
  expect(result.rows.every(({ expected, actual }) => Math.abs(expected - actual) <= tolerance)).toBe(true)
  expect(result.cols.every((width) => Math.abs(width / 32 - Math.round(width / 32)) <= tolerance)).toBe(true)
  expect(result.rules.every((y) => Math.abs(y / 32 - Math.round(y / 32)) <= tolerance)).toBe(true)
  expect(new Set(result.rules).size).toBe(result.rules.length)
  expect(new Set(result.owners).size).toBe(result.owners.length)
  expect(result.baselineSpreads.every((spread) => spread <= tolerance)).toBe(true)
  expect(result.dotCenterDeltas.every((delta) => delta <= tolerance)).toBe(true)
  expect(result.overflow).toBe(0)
})

test("mobile profile stacks without fractional authored dividers or overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/prototype/pay-4821/overview")
  await page.evaluate(() => document.fonts.ready)
  await expect(page.locator("[data-bp-rail]")).toBeVisible()
  const result = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    rail: document.querySelector<HTMLElement>("[data-bp-rail]")!.getBoundingClientRect().toJSON(),
    metrics: [...document.querySelectorAll<HTMLElement>("[data-bp-metric]")].map((metric) => metric.getBoundingClientRect().width),
  }))
  expect(result.overflow).toBe(0)
  expect(result.rail.x).toBe(16)
  expect(result.rail.width).toBe(358)
  expect(result.metrics.every((width) => width === 358)).toBe(true)
})

test("shipping surfaces render without uncaught errors", async ({ page }) => {
  const errors: string[] = []
  page.on("pageerror", (error) => errors.push(error.message))
  for (const path of ["/prototype", "/prototype/onboard", "/prototype/catalog", "/prototype/pay-4821/overview", "/prototype/pay-4821/delivery", "/prototype/pay-4821/scaffold", "/prototype/pay-4821/access", "/prototype/pay-4821/tickets", "/prototype/pay-4821/documentation", "/prototype/pay-4821/support", "/prototype/pay-4821/cloud-environments", "/prototype/pay-4821/resources", "/prototype/pay-4821/cost", "/prototype/pay-4821/journeys", "/prototype/pay-4821/diagnostics", "/prototype/pay-4821/diagnose/run-1842"]) {
    await page.goto(path)
    await expect(page.locator("[data-bp-canvas]")).toBeVisible()
  }
  expect(errors).toEqual([])
})

test("identity routing resolves zero, one, and many application destinations", async ({ page }) => {
  await page.goto("/prototype?identity=none")
  await page.waitForURL("**/prototype/onboard?stage=start")
  await expect(page.getByRole("heading", { name: "Start with the application code" })).toBeVisible()

  await page.goto("/prototype?identity=single")
  await page.waitForURL("**/prototype/pay-4821/overview")
  await expect(page.getByRole("heading", { name: "payments-api" })).toBeVisible()

  await page.goto("/prototype?identity=multi")
  await expect(page.getByRole("heading", { name: "Good afternoon, Ziyu." })).toBeVisible()
  await page.getByRole("link", { name: "Onboard", exact: true }).click()
  await page.waitForURL("**/prototype/onboard?stage=start")
})

test("onboarding exposes start, navigable steps, embedded scaffold, and completion", async ({ page }) => {
  await page.goto("/prototype/onboard?stage=start")
  await page.getByLabel("App code").fill("CAT-6012")
  await page.getByRole("button", { name: "Generate golden path" }).click()
  await page.waitForURL("**/prototype/onboard?stage=01&appCode=cat-6012")
  await expect(page.getByRole("heading", { name: "Resolve identity" })).toBeVisible()

  await page.getByRole("link", { name: /Provision workspace/ }).click()
  await expect(page.getByLabel("Expanded diagnostic evidence")).toBeVisible()
  await expect(page.getByText(/RUN run-setup-05 · CHANGE chg-772/)).toBeVisible()
  await expect(page.getByText(/ATLAS-CATALOG · DEV · RUN-SETUP-05/)).toBeVisible()

  await page.getByRole("link", { name: /Build harness/ }).click()
  await page.waitForURL("**/prototype/onboard?stage=06&appCode=cat-6012")
  await expect(page.getByRole("heading", { name: "ECS service" })).toBeVisible()
  await expect(page.getByText("Resource topology")).toBeVisible()

  await page.getByRole("button", { name: "Generate & open PR" }).click()
  await page.getByRole("button", { name: "Advance fixture run" }).click()
  await page.getByRole("button", { name: "Advance fixture run" }).click()
  await page.getByRole("button", { name: "Complete fixture run" }).click()
  await page.getByRole("link", { name: "Continue to step 07" }).click()
  await page.getByRole("link", { name: "Continue to step 08" }).click()
  await page.getByRole("link", { name: "Continue to step 09" }).click()
  await page.getByRole("link", { name: "Verify evidence", exact: true }).click()
  await page.getByRole("link", { name: "Verify completion" }).click()
  await page.waitForURL("**/prototype/onboard?stage=complete&appCode=cat-6012&completedThrough=9")
  await expect(page.getByRole("heading", { name: "atlas-catalog is live in DEV" })).toBeVisible()
})

test("scaffold moves from governed catalog to decisions and observable execution", async ({ page }) => {
  await page.goto("/prototype/pay-4821/scaffold")
  await expect(page.getByRole("heading", { name: "Choose a governed workload path" })).toBeVisible()
  await expect(page.locator(".scaffolder-list button:disabled")).toHaveCount(3)

  await page.getByRole("button", { name: /ECS service/ }).click()
  await expect(page.getByRole("heading", { name: "ECS service" })).toBeVisible()
  await expect(page.locator("[data-bp-topology]")).toBeVisible()

  await page.getByRole("button", { name: "Generate & open PR" }).click()
  await expect(page.getByText("Infrastructure plan")).toBeVisible()
  await expect(page.locator("[data-bp-topology].is-running")).toBeVisible()
  await expect(page.locator(".topology-node.service").getByText("planned")).toBeVisible()

  await page.getByRole("button", { name: "Advance fixture run" }).click()
  await expect(page.getByRole("link", { name: /TFE plan/ })).toBeVisible()
  await expect(page.locator(".topology-node.service").getByText("provisioning")).toBeVisible()
  await page.getByRole("button", { name: "Advance fixture run" }).click()
  await expect(page.getByRole("link", { name: /Pipeline #1867/ })).toBeVisible()
  await expect(page.locator(".topology-node.service").getByText("created")).toBeVisible()
  await expect(page.locator(".topology-node.observe").getByText("verifying")).toBeVisible()
  await page.getByRole("button", { name: "Complete fixture run" }).click()
  await expect(page.getByRole("heading", { name: "payments-events is ready in DEV" })).toBeVisible()
  await expect(page.locator("[data-bp-topology].is-complete")).toBeVisible()
  await expect(page.getByRole("link", { name: /Deployment URL/ })).toBeVisible()
  await expect(page.getByRole("button", { name: "Run again" })).toBeVisible()
})

test("application switcher keeps route identity in the shell and workbench", async ({ page }) => {
  await page.goto("/prototype/ord-1830/overview")
  await expect(page.getByRole("button", { name: /orders-worker/ })).toBeVisible()
  await expect(page.getByRole("heading", { name: "orders-worker" })).toBeVisible()
  await expect(page.getByText("PROD · HEALTHY")).toBeVisible()
  await expect(page.getByText("All serving signals and the latest promotion are within policy.")).toBeVisible()
  await expect(page.getByText("One failed deployment; serving traffic remains within threshold.")).toHaveCount(0)

  await page.goto("/prototype/ord-1830/delivery")
  await expect(page.getByText("The current application has no failed run.")).toBeVisible()
  await expect(page.getByText("Workload identity expired before the connector exchange.")).toHaveCount(0)

  for (const surface of ["access", "tickets", "documentation", "support"]) {
    await page.goto(`/prototype/ord-1830/${surface}`)
    await expect(page.getByText(/orders-worker|Order Experience|#order-experience/).first()).toBeVisible()
  }

  await page.goto("/prototype/ord-1830/scaffold")
  await page.getByRole("button", { name: /ECS service/ }).click()
  await expect(page.getByText("prod-orders-018", { exact: true }).first()).toBeVisible()
  await expect(page.getByText("orders/orders-worker", { exact: true })).toBeVisible()
  await expect(page.getByText("prod-commerce-021")).toHaveCount(0)

  await page.goto("/prototype/unresolved-app/overview")
  await expect(page.getByText("UNKNOWN · UNRESOLVED")).toBeVisible()
  await expect(page.getByText("PROD · DEGRADED")).toHaveCount(0)

  await page.goto("/prototype/unresolved-app/scaffold")
  await page.getByRole("button", { name: /ECS service/ }).click()
  await expect(page.getByRole("button", { name: "Generate & open PR" })).toBeDisabled()
  await expect(page.getByText("ACCOUNT + REPOSITORY UNRESOLVED")).toBeVisible()
  await expect(page.getByText("prod-commerce-021")).toHaveCount(0)
})

test("onboarding pending steps cannot be completed by URL bypass", async ({ page }) => {
  await page.goto("/prototype/onboard?stage=09&appCode=cat-6012")
  await expect(page.getByRole("heading", { name: "Verify evidence" })).toBeVisible()
  await expect(page.getByText("preview", { exact: true })).toBeVisible()
  await expect(page.getByRole("link", { name: "Verify completion" })).toHaveCount(0)
  await expect(page.getByRole("link", { name: "Verify evidence", exact: true })).toHaveCount(0)
})

test("mobile scaffold keeps topology and staged execution inside the viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/prototype/pay-4821/scaffold")
  await page.getByRole("button", { name: /ECS service/ }).click()
  await expect(page.getByText("Preview generated Terraform")).toBeVisible()

  const geometry = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    nodes: [...document.querySelectorAll<HTMLElement>(".topology-node")].map((node) => {
      const rect = node.getBoundingClientRect()
      return { left: rect.left, right: rect.right }
    }),
  }))
  expect(geometry.overflow).toBe(0)
  expect(geometry.nodes.every(({ left, right }) => left >= 0 && right <= 390)).toBe(true)

  await page.getByRole("button", { name: "Generate & open PR" }).click()
  await expect(page.locator("[data-bp-topology].is-running")).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0)
})
