import { createFileRoute, Navigate } from "@tanstack/react-router"

export const Route = createFileRoute("/environments")({ component: () => <Navigate to="/prototype/$appId/$surface" params={{ appId: "pay-4821", surface: "cloud-environments" }} /> })
