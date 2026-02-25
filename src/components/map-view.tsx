"use client"

import { useEffect, useRef, useCallback } from "react"
import type { Product } from "@/lib/types"

declare const L: {
  map: (el: HTMLElement, opts?: Record<string, unknown>) => LeafletMap
  tileLayer: (url: string, opts?: Record<string, unknown>) => LeafletTileLayer
  marker: (latlng: [number, number], opts?: Record<string, unknown>) => LeafletMarker
  divIcon: (opts: Record<string, unknown>) => unknown
  latLngBounds: (latlngs: [number, number][]) => LeafletBounds
  markerClusterGroup: () => LeafletCluster
}

interface LeafletBounds {
  pad: (ratio: number) => LeafletBounds
}

interface LeafletMap {
  setView: (latlng: [number, number], zoom: number) => LeafletMap
  fitBounds: (bounds: LeafletBounds) => LeafletMap
  remove: () => void
  invalidateSize: () => void
  addLayer: (layer: LeafletCluster) => void
}

interface LeafletTileLayer {
  addTo: (map: LeafletMap) => LeafletTileLayer
}

interface LeafletMarker {
  addTo: (map: LeafletMap) => LeafletMarker
  bindPopup: (content: string) => LeafletMarker
  openPopup: () => LeafletMarker
  on: (event: string, cb: () => void) => LeafletMarker
}

interface LeafletCluster {
  addLayer: (marker: LeafletMarker) => void
}

const CHISINAU: [number, number] = [47.0245, 28.8322]

interface MapViewProps {
  products: Product[]
  selectedId: number | null
  onSelectProduct: (id: number) => void
}

export function MapView({ products, selectedId, onSelectProduct }: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<LeafletMap | null>(null)
  const markersRef = useRef<Map<number, LeafletMarker>>(new Map())

  const initMap = useCallback(() => {
    if (!containerRef.current || mapRef.current) return
    if (typeof L === "undefined") return

    const map = L.map(containerRef.current, {
      zoomControl: true,
      scrollWheelZoom: true,
    }).setView(CHISINAU, 8)

    L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
      maxZoom: 19,
    }).addTo(map)

    mapRef.current = map
   if (typeof L.markerClusterGroup === "undefined") {
  console.error("MarkerCluster nu e încărcat")
  return
}
    const cluster = L.markerClusterGroup()

    products.forEach((product) => {
      const markerIcon = L.divIcon({
        className: "custom-marker",
        html: `<div class="marker-pin"><span>${product.price} lei</span></div>`,
        iconSize: [40, 48],
        iconAnchor: [20, 48],
        popupAnchor: [0, -48],
      })

      const marker = L.marker([product.lat, product.lng], { icon: markerIcon })
        .bindPopup(
          `<div style="font-family:inherit;min-width:160px">
            <strong style="font-size:14px">${product.name}</strong><br/>
            <span style="color:#666;font-size:12px">${product.user?.name ?? ""}</span><br/>
            <span style="font-size:13px;font-weight:600;color:#3a7d44">${product.price} lei/kg</span><br/>
            <span style="color:#888;font-size:12px">${product.quantity} disponibile</span>
          </div>`
        )

      marker.on("click", () => {
        onSelectProduct(product.id)
      })

      cluster.addLayer(marker)
      markersRef.current.set(product.id, marker)
    })

    map.addLayer(cluster)

    if (products.length > 0) {
      const bounds = L.latLngBounds(
        products.map((p) => [p.lat, p.lng] as [number, number])
      )
      map.fitBounds(bounds.pad(0.1))
    }
  }, [products, onSelectProduct])

  useEffect(() => {
    const tryInit = () => {
      if (typeof L !== "undefined") {
        initMap()
      }
    }

    if (typeof L !== "undefined") {
      initMap()
    } else {
      window.addEventListener("load", tryInit)
    }

    return () => {
      window.removeEventListener("load", tryInit)
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
      markersRef.current.clear()
    }
  }, [initMap])

  useEffect(() => {
    if (!selectedId || !mapRef.current) return
    const marker = markersRef.current.get(selectedId)
    const product = products.find((p) => p.id === selectedId)
    if (marker && product) {
      mapRef.current.setView([product.lat, product.lng], 11)
      marker.openPopup()
    }
  }, [selectedId, products])

  useEffect(() => {
    const handleResize = () => {
      if (mapRef.current) {
        mapRef.current.invalidateSize()
      }
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <div ref={containerRef} className="size-full" />
  )
}