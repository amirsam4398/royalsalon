"use client";

import { useState } from "react";
import { CenterKind } from "@/modules/salons-22/centers";
import { SalonItem } from "@/modules/salons-22/types";

export interface MapCenterItem extends SalonItem {
  kind?: CenterKind;
  distanceKm: number | null;
}

export default function InteractiveRadiusMap({
  districtName,
  centerLat = 35.7219,
  centerLng = 51.3347,
  radiusKm,
  onRadiusChange,
  salons,
  selectedSalonId,
  onSelectSalon,
}: {
  districtName: string;
  centerLat?: number;
  centerLng?: number;
  radiusKm: number;
  onRadiusChange: (km: number) => void;
  salons: MapCenterItem[];
  selectedSalonId: string | null;
  onSelectSalon: (id: string) => void;
}) {
  const [zoomLevel, setZoomLevel] = useState<number>(13);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const effectiveLat = centerLat - panOffset.y * 0.00012;
  const effectiveLng = centerLng + panOffset.x * 0.00014;

  const latRad = (effectiveLat * Math.PI) / 180;
  const n = Math.pow(2, zoomLevel);
  const tileX = Math.floor(((effectiveLng + 180) / 360) * n);
  const tileY = Math.floor(
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n
  );
  const osmTileUrl = `https://tile.openstreetmap.org/${zoomLevel}/${tileX}/${tileY}.png`;

  const norm = Math.min(1, Math.max(0.08, Math.log10(radiusKm * 10 + 1) / Math.log10(501)));
  const circlePx = Math.round(52 + norm * 162);

  const radiusLabel =
    radiusKm < 1 ? `${Math.round(radiusKm * 1000)} متر` : `${radiusKm} کیلومتر`;

  const activeSalon =
    salons.find((s) => s.id === selectedSalonId) || salons[0] || null;

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    setDragging(true);
    setDragStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    setPanOffset({
      x: Math.max(-180, Math.min(180, e.clientX - dragStart.x)),
      y: Math.max(-180, Math.min(180, e.clientY - dragStart.y)),
    });
  }

  function handlePointerUp() {
    setDragging(false);
  }

  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid rgba(219, 39, 119, 0.25)",
        borderRadius: "22px",
        padding: "14px",
        marginBottom: "18px",
        boxShadow: "0 12px 28px rgba(15, 23, 42, 0.08)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "8px",
          marginBottom: "10px",
        }}
      >
        <div>
          <div style={{ fontWeight: 800, fontSize: "14.5px", color: "#1e293b" }}>
            🗺️ نقشه تعاملی و رادار شعاع — {districtName}
          </div>
          <div style={{ fontSize: "11.5px", color: "#be185d", fontWeight: "bold" }}>
            شعاع جستجو: {radiusLabel} • {salons.length} مرکز (سالن و کلینیک) در محدوده
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
          {[0.1, 0.5, 1, 3, 10, 50].map((val) => {
            const selected = Math.abs(radiusKm - val) < 0.05;
            const txt = val < 1 ? `${val * 1000}م` : `${val}ک`;
            return (
              <button
                key={val}
                type="button"
                onClick={() => onRadiusChange(val)}
                style={{
                  padding: "4px 9px",
                  borderRadius: "8px",
                  border: selected ? "1.5px solid #be185d" : "1px solid #cbd5e1",
                  background: selected ? "#be185d" : "#f8fafc",
                  color: selected ? "#ffffff" : "#334155",
                  fontSize: "11px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                {txt}
              </button>
            );
          })}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          background: "#f8fafc",
          border: "1px solid #e2e8f0",
          borderRadius: "12px",
          padding: "7px 12px",
          marginBottom: "12px",
          fontSize: "11px",
          color: "#334155",
        }}
      >
        <span>۱۰۰م</span>
        <input
          type="range"
          min={0.1}
          max={50}
          step={0.1}
          value={radiusKm}
          onChange={(e) => onRadiusChange(Number(e.target.value))}
          style={{ flex: 1, accentColor: "#be185d" }}
        />
        <span>۵۰ک</span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "12px",
        }}
      >
        {/* نقشه قابل کشیدن (Drag/Pan) و زوم */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          style={{
            position: "relative",
            height: "260px",
            borderRadius: "16px",
            overflow: "hidden",
            border: "1px solid #cbd5e1",
            backgroundColor: "#e2e8f0",
            backgroundImage: `url("${osmTileUrl}")`,
            backgroundSize: "cover",
            backgroundPosition: `${50 + (panOffset.x % 40)}% ${50 + (panOffset.y % 40)}%`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: dragging ? "grabbing" : "grab",
            touchAction: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "10px",
              left: "10px",
              zIndex: 10,
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setZoomLevel((z) => Math.min(16, z + 1));
              }}
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "6px",
                border: "1px solid #94a3b8",
                background: "#ffffff",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              +
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setZoomLevel((z) => Math.max(11, z - 1));
              }}
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "6px",
                border: "1px solid #94a3b8",
                background: "#ffffff",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              −
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setPanOffset({ x: 0, y: 0 });
                setZoomLevel(13);
              }}
              title="بازگشت به مرکز منطقه"
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "6px",
                border: "1px solid #94a3b8",
                background: "#ffffff",
                color: "#be185d",
                fontSize: "11px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              ◎
            </button>
          </div>

          <div
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              zIndex: 10,
              background: "rgba(255,255,255,0.95)",
              padding: "4px 10px",
              borderRadius: "8px",
              fontSize: "11px",
              fontWeight: "bold",
              color: "#be185d",
              border: "1px solid #fbcfe8",
            }}
          >
            محدوده: {radiusLabel} | زوم: {zoomLevel}x
          </div>

          <div
            style={{
              width: `${circlePx}px`,
              height: `${circlePx}px`,
              borderRadius: "50%",
              background: "rgba(219, 39, 119, 0.16)",
              border: "2.5px solid #be185d",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                background: "#2563eb",
                border: "2.5px solid #ffffff",
                boxShadow: "0 2px 6px rgba(0,0,0,0.35)",
              }}
              title="مرکز مبدا"
            />

            {salons.slice(0, 10).map((s, idx) => {
              const angle = idx * 0.65;
              const rDist = (circlePx / 2 - 14) * (0.32 + (idx % 3) * 0.23);
              const x = Math.cos(angle) * rDist;
              const y = Math.sin(angle) * rDist;
              const isSel = activeSalon?.id === s.id;
              const isClinic = s.kind === "کلینیک زیبایی";

              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectSalon(s.id);
                  }}
                  title={`${s.name} (${s.kind || "سالن زیبایی"})`}
                  style={{
                    position: "absolute",
                    left: `calc(50% + ${x}px - 11px)`,
                    top: `calc(50% + ${y}px - 11px)`,
                    width: "22px",
                    height: "22px",
                    borderRadius: "50%",
                    border: "2px solid #ffffff",
                    background: isSel ? "#500724" : isClinic ? "#0f766e" : "#db2777",
                    color: "#ffffff",
                    fontSize: "9px",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* لیست سالن‌ها و کلینیک‌های محدوده */}
        <div
          style={{
            maxHeight: "260px",
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
          }}
        >
          {salons.map((s) => {
            const dStr =
              typeof s.distanceKm === "number"
                ? s.distanceKm < 1
                  ? `${Math.round(s.distanceKm * 1000)} متر`
                  : `${s.distanceKm.toFixed(1)} کیلومتر`
                : "";
            const active = activeSalon?.id === s.id;
            const kindLabel = s.kind || "سالن زیبایی";

            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onSelectSalon(s.id)}
                style={{
                  textAlign: "right",
                  padding: "8px 10px",
                  borderRadius: "12px",
                  border: active ? "1.5px solid #be185d" : "1px solid #e2e8f0",
                  background: active ? "#fce7f3" : "#ffffff",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <div>
                  <div style={{ fontSize: "10px", color: kindLabel === "کلینیک زیبایی" ? "#0f766e" : "#be185d", fontWeight: "bold" }}>
                    {kindLabel} • {s.districtName}
                  </div>
                  <strong style={{ fontSize: "12px", color: "#500724" }}>{s.name}</strong>
                  <div style={{ fontSize: "11px", color: "#475569" }}>{s.address}</div>
                  <div style={{ fontSize: "10.5px", color: "#be185d" }}>
                    {s.instagram ? `@${s.instagram}` : ""}
                    {s.website ? ` • ${s.website}` : ""}
                  </div>
                </div>
                <span
                  style={{
                    background: kindLabel === "کلینیک زیبایی" ? "#0f766e" : "#be185d",
                    color: "#ffffff",
                    padding: "3px 8px",
                    borderRadius: "999px",
                    fontSize: "10.5px",
                    fontWeight: "bold",
                    whiteSpace: "nowrap",
                  }}
                >
                  {dStr}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
