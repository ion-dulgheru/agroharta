import type { Metadata } from "next"
import Script from "next/script"

export const metadata: Metadata = {
  title: "PiataLocala.md — Produse disponibile",
  description:
    "Exploreaza produse locale din Moldova. Harta interactiva cu producatori si oferte.",
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {/* Leaflet CSS */}
      {/* eslint-disable-next-line @next/next/no-css-tags */}
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        crossOrigin="anonymous"
      />
      {/* eslint-disable-next-line @next/next/no-css-tags */}
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.css"
        crossOrigin="anonymous"
      />
      {/* eslint-disable-next-line @next/next/no-css-tags */}
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.Default.css"
        crossOrigin="anonymous"
      />
      {/* Leaflet JS */}
      <Script
        src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
        strategy="beforeInteractive"
      />
      {/* MarkerCluster JS — must load after Leaflet */}
      <Script
        src="https://unpkg.com/leaflet.markercluster@1.5.3/dist/leaflet.markercluster.js"
        strategy="beforeInteractive"
      />
      {/* Custom marker styles */}
      <style>{`
        .custom-marker {
          background: none !important;
          border: none !important;
        }
        .marker-pin {
          width: 40px;
          height: 40px;
          border-radius: 50% 50% 50% 0;
          background: oklch(0.45 0.15 145);
          position: absolute;
          transform: rotate(-45deg);
          left: 50%;
          top: 50%;
          margin: -20px 0 0 -20px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(0,0,0,0.25);
        }
        .marker-pin span {
          transform: rotate(45deg);
          display: block;
          color: white;
          font-weight: 700;
          font-size: 10px;
          white-space: nowrap;
        }
        .leaflet-popup-content-wrapper {
          border-radius: 12px !important;
          box-shadow: 0 4px 20px rgba(0,0,0,0.12) !important;
        }
        .leaflet-popup-tip {
          box-shadow: 0 2px 8px rgba(0,0,0,0.08) !important;
        }
      `}</style>
      {children}
    </>
  )
}
