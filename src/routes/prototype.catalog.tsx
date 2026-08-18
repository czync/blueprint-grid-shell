import { createFileRoute } from "@tanstack/react-router"

import { CatalogPage } from "@/components/atlas/catalog-page"

export const Route = createFileRoute("/prototype/catalog")({ component: CatalogPage })
