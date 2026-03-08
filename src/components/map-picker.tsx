"use client"

import { useEffect, useRef, useCallback,useState } from "react"

declare const L: {
  map: (el: HTMLElement, opts?: Record<string, unknown>) => LeafletMap
  tileLayer: (url: string, opts?: Record<string, unknown>) => LeafletTileLayer
  marker: (latlng: [number, number]) => LeafletMarker
}

interface LeafletMap {
  setView: (latlng: [number, number], zoom: number) => LeafletMap
  remove: () => void
  on: (event: string, cb: (e: LeafletClickEvent) => Promise<void> | void) => void
}

interface LeafletTileLayer {
  addTo: (map: LeafletMap) => LeafletTileLayer
}

interface LeafletMarker {
  addTo: (map: LeafletMap) => LeafletMarker
  setLatLng: (latlng: [number, number]) => LeafletMarker
}

interface LeafletClickEvent {
  latlng: {
    lat: number
    lng: number
  }
}

interface NominatimResponse {
  display_name: string
  address?: {
    city?: string
    town?: string
    village?: string
    county?: string
    country?: string
    road?: string
    house_number?: string
  }
}

interface MapPickerProps {
  onLocationSelect: (lat: number, lng: number, locationName: string) => void
}

const CHISINAU: [number, number] = [47.0245, 28.8322]

export function MapPicker({ onLocationSelect }: MapPickerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<LeafletMap | null>(null)
  const markerRef = useRef<LeafletMarker | null>(null)
  const initMap = useCallback(() => {
    if (!containerRef.current || mapRef.current) return
    if (typeof L === "undefined") return

    const map = L.map(containerRef.current).setView(CHISINAU, 8)

    L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
      attribution: "&copy; CARTO",
      maxZoom: 19,
    }).addTo(map)

    mapRef.current = map

map.on("click", async (e: LeafletClickEvent) => {
  const { lat, lng } = e.latlng

  if (markerRef.current) {
    markerRef.current.setLatLng([lat, lng])
  } else {
    markerRef.current = L.marker([lat, lng]).addTo(map)
  }

  try {
    const res = await fetch(`/api/geocode?lat=${lat}&lng=${lng}`)
    const data: NominatimResponse = await res.json()
    const locationName =
      [
        data.address?.road && data.address?.house_number
          ? `str. ${data.address.road} ${data.address.house_number}`
          : data.address?.road,
        data.address?.village || data.address?.town || data.address?.city,
        data.address?.county,
        data.address?.country,
      ]
        .filter(Boolean)
        .join(", ") || data.display_name

    onLocationSelect(lat, lng, locationName)
  } catch (err) {
    // dacă Nominatim nu răspunde, folosim coordonatele direct
    onLocationSelect(lat, lng, `${lat.toFixed(4)}, ${lng.toFixed(4)}`)
    console.error("Nominatim error:", err)
  }
})

  }, [onLocationSelect])

  useEffect(() => {
    if (typeof L !== "undefined") {
      initMap()
    } else {
      window.addEventListener("load", initMap)
    }

    return () => {
      window.removeEventListener("load", initMap)
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
    }
  }, [initMap])

  return <div ref={containerRef} className="h-64 w-full rounded-lg border" />
}