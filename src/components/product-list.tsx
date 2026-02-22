"use client"

import { Search, SlidersHorizontal } from "lucide-react"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ProductCard } from "@/components/product-card"
import type { Product } from "@/lib/products"

interface ProductListProps {
  products: Product[]
  selectedId: number | null
  onSelectProduct: (id: number) => void
}

export function ProductList({
  products,
  selectedId,
  onSelectProduct,
}: ProductListProps) {
  const [search, setSearch] = useState("")

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="flex h-full flex-col">
      {/* Search header */}
      <div className="shrink-0 border-b border-border p-4">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Cauta produse, locatii..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-10 pl-9"
            />
          </div>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            aria-label="Filtre"
          >
            <SlidersHorizontal className="size-4" />
          </button>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          {filtered.length === products.length
            ? `${products.length} produse disponibile`
            : `${filtered.length} din ${products.length} produse`}
        </p>
      </div>

      {/* Product list */}
      <ScrollArea className="flex-1">
        <div className="flex flex-col gap-3 p-4">
          {filtered.length > 0 ? (
            filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isSelected={selectedId === product.id}
                onSelect={onSelectProduct}
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Search className="mb-3 size-8 text-muted-foreground/50" />
              <p className="text-sm font-medium text-muted-foreground">
                {"Niciun produs gasit"}
              </p>
              <p className="mt-1 text-xs text-muted-foreground/70">
                {"Incearca alte cuvinte cheie"}
              </p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  )
}
