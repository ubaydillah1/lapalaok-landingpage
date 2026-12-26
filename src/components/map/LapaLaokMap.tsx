"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { ArrowUpRight, MapPin } from "@phosphor-icons/react";
import { MAP_POIS, VILLAGE_PROFILE } from "@/data/village";
import { cn } from "@/lib/utils";
import type { MapPoi } from "@/types";

const MAP_STYLE_URL =
  "https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json";

export function LapaLaokMap({ compact = false }: { compact?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<Record<string, HTMLButtonElement>>({});
  const [selectedPoi, setSelectedPoi] = useState<MapPoi>(MAP_POIS[1]);
  const [mapStatus, setMapStatus] = useState<"loading" | "ready" | "error">(
    "loading"
  );
  const prefersReduced = useReducedMotion();

  const focusPoi = useCallback(
    (poi: MapPoi, instance?: maplibregl.Map | null) => {
      setSelectedPoi(poi);
      const targetMap = instance ?? mapRef.current;
      if (!targetMap) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      targetMap.flyTo({
        center: poi.coordinates,
        zoom: poi.id === "pelabuhan-dungkek" ? 13.4 : 14.4,
        duration: reduced ? 0 : 950,
        essential: true,
      });
    },
    []
  );

  useEffect(() => {
    if (!containerRef.current) return;

    maplibregl.setWorkerUrl("/maplibre-gl-worker.mjs");

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: MAP_STYLE_URL,
      center: [
        VILLAGE_PROFILE.coordinates.lng,
        VILLAGE_PROFILE.coordinates.lat,
      ],
      zoom: compact ? 12.8 : 13.4,
      scrollZoom: !compact,
      attributionControl: false,
    });

    map.addControl(
      new maplibregl.NavigationControl({ showCompass: false }),
      "top-right"
    );
    map.addControl(
      new maplibregl.AttributionControl({ compact: true }),
      "bottom-right"
    );

    map.on("load", () => {
      map.resize();
      setMapStatus("ready");
    });

    map.on("error", () => {
      setMapStatus("error");
    });

    MAP_POIS.forEach((poi) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-label", `Pilih lokasi ${poi.name}`);
      btn.className =
        "flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#F5F1E8] bg-[#132A3A] text-xs font-semibold text-[#F5F1E8] shadow-md transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-[#A84520]";
      btn.textContent = poi.category === "Wisata" ? "P" : "•";

      btn.addEventListener("click", () => {
        focusPoi(poi, map);
      });

      markersRef.current[poi.id] = btn;

      new maplibregl.Marker({ element: btn, anchor: "center" })
        .setLngLat(poi.coordinates)
        .addTo(map);
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [compact, focusPoi]);

  useEffect(() => {
    Object.entries(markersRef.current).forEach(([id, el]) => {
      if (id === selectedPoi.id) {
        el.style.backgroundColor = "#A84520";
        el.style.transform = "scale(1.2)";
      } else {
        el.style.backgroundColor = "#132A3A";
        el.style.transform = "scale(1)";
      }
    });
  }, [selectedPoi]);

  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${selectedPoi.coordinates[1]},${selectedPoi.coordinates[0]}`;

  return (
    <div className="grid items-stretch gap-4 lg:grid-cols-12 lg:gap-6">
      <div className="order-2 flex min-w-0 flex-col justify-between gap-4 lg:order-1 lg:col-span-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#3E5260]">
            Pilih Titik Wilayah ({MAP_POIS.length})
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2 lg:flex-col">
            {MAP_POIS.map((poi) => {
              const active = poi.id === selectedPoi.id;
              const shortLabel = poi.name
                .replace(" [TITIK ESTIMASI]", "")
                .replace(" Lapa Laok", "")
                .replace(" & Pasar", "");
              return (
                <button
                  key={poi.id}
                  type="button"
                  onClick={() => focusPoi(poi)}
                  aria-pressed={active}
                  aria-label={`Pilih ${poi.name}`}
                  className={cn(
                    "inline-flex min-h-[40px] items-center justify-between gap-2.5 rounded-full border px-3.5 py-1.5 text-left transition-colors duration-200 lg:min-h-[44px] lg:w-full lg:rounded-xl lg:px-4 lg:py-2.5",
                    active
                      ? "border-[#A84520] bg-[#132A3A] text-[#F5F1E8] lg:bg-[#FFFFFF] lg:text-[#132A3A]"
                      : "border-[#132A3A]/15 bg-[#FFFFFF] text-[#132A3A] hover:border-[#A84520] lg:bg-[#ECE6D9]/65 lg:hover:bg-[#FFFFFF]"
                  )}
                >
                  <span className="text-xs font-semibold sm:text-sm lg:leading-snug">
                    {shortLabel}
                  </span>
                  <span
                    className={cn(
                      "hidden shrink-0 font-mono text-[11px] lg:inline",
                      active ? "text-[#A84520]" : "text-[#3E5260]"
                    )}
                  >
                    {poi.category}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] p-4 sm:p-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedPoi.id}
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start gap-2.5"
            >
              <MapPin
                size={20}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-[#A84520]"
              />
              <div>
                <h3 className="font-display text-lg font-semibold text-[#132A3A]">
                  {selectedPoi.name}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#3E5260]">
                  {selectedPoi.description}
                </p>
                {selectedPoi.note ? (
                  <p className="mt-2 font-mono text-xs text-[#3E5260]">
                    {selectedPoi.note}
                  </p>
                ) : null}
              </div>
            </motion.div>
          </AnimatePresence>

          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#132A3A] px-5 py-2.5 text-sm font-semibold text-[#F5F1E8] transition-colors hover:bg-[#A84520]"
          >
            <span>Buka Rute di Google Maps</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div
        data-cursor="Peta"
        className={cn(
          "relative order-1 min-w-0 overflow-hidden rounded-xl border border-[#132A3A]/15 bg-[#ECE6D9] lg:order-2 lg:col-span-7",
          compact
            ? "h-[270px] sm:h-[340px] lg:h-auto lg:min-h-full"
            : "h-[320px] sm:h-[420px] lg:h-auto lg:min-h-[600px]"
        )}
      >
        <div
          ref={containerRef}
          className="absolute inset-0 h-full w-full overflow-hidden"
          aria-label="Peta interaktif wilayah Desa Lapa Laok"
        />

        {mapStatus === "loading" ? (
          <div
            role="status"
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#ECE6D9]/80 text-sm font-medium text-[#132A3A]"
          >
            Memuat peta wilayah Desa Lapa Laok...
          </div>
        ) : null}

        {mapStatus === "error" ? (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#ECE6D9] p-6 text-center">
            <p className="font-display text-lg font-semibold text-[#132A3A]">
              Peta vektor tidak dapat dimuat saat ini
            </p>
            <p className="mt-2 max-w-md text-sm text-[#3E5260]">
              Koneksi ke penyedia ubin peta sedang terhambat. Anda tetap dapat
              membuka titik koordinat Desa Lapa Laok langsung melalui Google
              Maps.
            </p>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#A84520] px-5 py-2 text-sm font-semibold text-[#FFFFFF]"
            >
              <span>Buka Koordinat di Google Maps</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
