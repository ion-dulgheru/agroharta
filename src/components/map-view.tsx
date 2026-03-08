"use client"

import { useEffect, useRef, useCallback } from "react"
import type { Product } from "@/lib/types"
import Image from 'next/image'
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
  getZoom: () => number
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
  `<div style="font-family:inherit; min-width:240px;">
    <div style="display:flex; flex-direction:row; gap:10px; align-items:center;"> 
      <img 
        src="${product.image}" 
        width="80" height="80" 
        alt="${product.name}" 
        style="border-radius:8px; object-fit:cover; flex-shrink:0; box-shadow:0 2px 6px rgba(0,0,0,0.15);"
      />
      <div style="display:flex; flex-direction:column; gap:4px;">
        <div style="display:flex; flex-direction:row; gap:6px; align-items:center; flex-wrap:wrap;">
          <strong style="font-size:16px">${product.name}</strong> 
          <div style="background-color:#008000; padding:2px 8px; border-radius:20px;">
            <strong style="font-size:11px; color:#e8f5e9;">${product.category}</strong>
          </div>   
        </div>
        <span style="color:#666; font-size:15px">${product.user?.name ?? ""} ${product.user?.surname ?? ""}</span>
        <span style="color:#888; font-size:12px">📦 ${product.quantity} kg disponibile</span>
        <span style="font-size:18px; font-weight:700; color:#3a7d44">${product.price} lei/kg</span>
      </div>
    </div>

    <div style="display:flex; flex-direction:row; gap:8px; margin-top:10px;"> 
      
      <div 
        onclick="
          var phone = '${product.user?.telefon || ""}';
          if(phone === '') { alert('Număr indisponibil'); return; }
          if(/Mobi|Android/i.test(navigator.userAgent)) {
            window.location.href='tel:' + phone;
          } else {
            var el = document.getElementById('phone-popup-${product.id}');
            el.style.display = el.style.display === 'flex' ? 'none' : 'flex';
          }
        "
        style="flex:1; display:flex; align-items:center; justify-content:center; gap:8px; background-color:#3a7d44; padding:10px 0; border-radius:8px; cursor:pointer;"
        onmouseover="this.style.backgroundColor='#2e6b38'"
        onmouseout="this.style.backgroundColor='#3a7d44'"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
          <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
        </svg>
        <strong style="font-size:13px; color:#fff; letter-spacing:0.5px;">SUNĂ</strong>
      </div>  

      <a href="https://wa.me/${product.user?.telefon || ""}?text=Salut, am văzut anunțul cu ${encodeURIComponent(product.name)} pe HartaAgro. Mai este valabil?" 
        target="_blank"
        style="flex:1; display:flex; align-items:center; justify-content:center; gap:8px; background-color:#3a7d44; padding:10px 0; border-radius:8px; text-decoration:none;"
        onmouseover="this.style.backgroundColor='#2e6b38'"
        onmouseout="this.style.backgroundColor='#3a7d44'"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <strong style="font-size:13px; color:#fff; letter-spacing:0.5px;">WHATSAPP</strong>
      </a>  
    </div>

    <div 
      id="phone-popup-${product.id}" 
      style="display:none; margin-top:8px; background:linear-gradient(135deg,#e8f5e9,#f1f8e9); border:1px solid #a5d6a7; border-radius:10px; padding:10px 14px; align-items:center; justify-content:space-between; box-shadow:0 2px 8px rgba(0,128,0,0.1);">
      <div style="display:flex; align-items:center; gap:8px;">
        <span style="font-size:18px;">📞</span>
        <span style="font-size:15px; font-weight:700; color:#2e7d32; letter-spacing:1px;">
          ${product.user?.telefon ?? "Indisponibil"}
        </span>
      </div>
      <span 
        onclick="document.getElementById('phone-popup-${product.id}').style.display='none'"
        style="cursor:pointer; color:#aaa; font-size:18px; margin-left:12px; font-weight:300;"
      >✕</span>
    </div>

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
      const currentZoom = mapRef.current.getZoom()
      const targetZoom = Math.max(currentZoom, 11)
      mapRef.current.setView([product.lat, product.lng], targetZoom)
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