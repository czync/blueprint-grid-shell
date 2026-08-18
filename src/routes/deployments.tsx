import { createFileRoute, Navigate } from "@tanstack/react-router"

export const Route = createFileRoute("/deployments")({ component: () => <Navigate to="/prototype/$appId/$surface" params={{ appId: "pay-4821", surface: "delivery" }} /> })
