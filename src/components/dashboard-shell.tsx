"use client"

import { useState } from "react"
import { Map as MapIcon, List, Plus } from "lucide-react"
import { MapView } from "@/components/map-view"
import { ProductList } from "@/components/product-list"
import {Product} from "@/lib/types"
import { cn } from "@/lib/utils"
import AppHeader from "./app-header"
import Link from "next/link"

interface DashboardShellProps {
  products: Product[]
}

export function DashboardShell({ products }: DashboardShellProps) {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  // Mobile tab: "map" or "list"
  const [mobileTab, setMobileTab] = useState<"map" | "list">("map")

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-background">

     

      {/* Desktop: side-by-side. Mobile: toggle between map and list */}
      <div className="relative flex flex-1 overflow-hidden">
        {/* Map — always visible on desktop, conditionally on mobile */}
        <div
          className={cn(
            "flex-1",
            mobileTab === "map" ? "block" : "hidden lg:block"
          )}
        >
          <MapView
            products={products}
            selectedId={selectedId}
            onSelectProduct={setSelectedId}
          />
        </div>

        {/* Product sidebar — always on desktop, conditionally on mobile */}
        <div
          className={cn(
            "w-full border-l border-border bg-card lg:w-[380px] xl:w-[420px] overflow-y-auto",
            mobileTab === "list" ? "block" : "hidden lg:block"
          )}
        >
          <ProductList
            products={products}
            selectedId={selectedId}
            onSelectProduct={(id) => {
              setSelectedId(id)
              // On mobile, switch to map view when a product is tapped
              setMobileTab("map")
            }}
          />
        </div>
      </div>

      {/* Mobile tab bar */}
      <div className="flex shrink-0 border-t border-border bg-card lg:hidden">
        <button
          type="button"
          onClick={() => setMobileTab("map")}
          className={cn(
            "flex flex-1 flex-col items-center gap-1 py-3 text-xs font-medium transition-colors",
            mobileTab === "map"
              ? "text-primary"
              : "text-muted-foreground"
          )}
        >
          <MapIcon className="size-5" />
          {"Harta"}
        </button>
        <button
          type="button"
          onClick={() => setMobileTab("list")}
          className={cn(
            "flex flex-1 flex-col items-center gap-1 py-3 text-xs font-medium transition-colors",
            mobileTab === "list"
              ? "text-primary"
              : "text-muted-foreground"
          )}
        >
          <List className="size-5" />
          {"Produse"}
        </button>
        <Link
  href="/form-sell"
  className="flex flex-1 flex-col items-center gap-1 py-3 text-xs font-medium text-muted-foreground"
>
  <Plus className="size-5" />
  {"Adauga"}
</Link>
      </div>
    </div>
  )
}
