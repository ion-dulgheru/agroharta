"use client"

import Image from "next/image"
import { MapPin, Navigation } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { Prisma } from "@/generated/prisma/client"

type Product = Prisma.ProductGetPayload<{
  include: { user: true }
}>

interface ProductCardProps {
  product: Product
  isSelected: boolean
  onSelect: (id: number) => void
}

const categoryColors: Record<string, string> = {
  Legume: "bg-primary/15 text-primary border-primary/20",
  Fructe: "bg-orange-100 text-orange-700 border-orange-200",
  Apicultura: "bg-amber-100 text-amber-700 border-amber-200",
  Lactate: "bg-blue-100 text-blue-700 border-blue-200",
}

export function ProductCard({ product, isSelected, onSelect }: ProductCardProps) {
  return (
    <>
    <div
      role="button"
      onClick={() => onSelect(product.id)}
      className={cn(
        "flex w-full gap-4 rounded-xl border p-3 text-left transition-all hover:shadow-md",
        isSelected
          ? "border-primary bg-primary/5 shadow-md ring-1 ring-primary/20"
          : "border-border bg-card hover:border-primary/30"
      )}
    >
      {/* Product image */}
      <div className="relative size-20 shrink-0 overflow-hidden rounded-lg">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>

      {/* Product info */}
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="truncate text-sm font-semibold text-foreground">
              {product.name}
            </h3>
            <Badge
              variant="outline"
              className={cn(
                "shrink-0 text-[10px] px-1.5 py-0",
                categoryColors[product.category] || ""
              )}
            >
              {product.category}
            </Badge>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {product.user?.name} {product.user?.surname}
          </p>
        </div>

        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="text-sm font-bold text-primary">{product.price} MDL</p>
            <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
              <MapPin className="size-3" />
              {product.location}
              {" \u00B7 "}
              {product.quantity}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            className="shrink-0 text-muted-foreground hover:text-primary"
            onClick={(e) => {
              e.stopPropagation()
              onSelect(product.id)
            }}
            aria-label={`Vezi ${product.name} pe harta`}
          >
            <Navigation className="size-4" />
          </Button>
        </div>
      </div>
    </div>
    </>
  )
}
