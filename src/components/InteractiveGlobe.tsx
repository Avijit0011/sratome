'use client';

import React, {useEffect, useRef, useState} from 'react';

interface GlobeHub {
  name: string;
  lat: number;
  lon: number;
  primary?: boolean;
}

const HUBS: GlobeHub[] = [
  {name: 'Kolkata', lat: 22.57, lon: 88.36, primary: true},
  {name: 'Mumbai', lat: 19.08, lon: 72.88},
  {name: 'Dubai', lat: 25.2, lon: 55.27},
  {name: 'London', lat: 51.51, lon: -0.13},
  {name: 'New York', lat: 40.71, lon: -74.01},
  {name: 'Singapore', lat: 1.35, lon: 103.82},
  {name: 'Tokyo', lat: 35.68, lon: 139.69},
  {name: 'Sydney', lat: -33.87, lon: 151.21},
  {name: 'Berlin', lat: 52.52, lon: 13.4},
  {name: 'Toronto', lat: 43.65, lon: -79.38},
];

const ARCS: Array<[number, number]> = [
  [0, 1], // Kolkata - Mumbai
  [0, 2], // Kolkata - Dubai
  [0, 5], // Kolkata - Singapore
  [2, 3], // Dubai - London
  [3, 4], // London - New York
  [3, 8], // London - Berlin
  [4, 9], // New York - Toronto
  [5, 6], // Singapore - Tokyo
  [5, 7], // Singapore - Sydney
];

const DEG = Math.PI / 180;

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

function latLonToVec3(lat: number, lon: number): Vec3 {
  const phi = (90 - lat) * DEG;
  const theta = (lon + 180) * DEG;
  return {
    x: -Math.sin(phi) * Math.cos(theta),
    y: Math.cos(phi),
    z: Math.sin(phi) * Math.sin(theta),
  };
}

function rotatePoint(p: Vec3, yaw: number, pitch: number): Vec3 {
  // Rotate around Y axis (yaw)
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const x1 = p.x * cosY + p.z * sinY;
  const z1 = -p.x * sinY + p.z * cosY;

  // Rotate around X axis (pitch)
  const cosX = Math.cos(pitch);
  const sinX = Math.sin(pitch);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return {x: x1, y: y2, z: z2};
}

function buildFibonacciDots(count: number): Vec3[] {
  const dots: Vec3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    dots.push({
      x: Math.cos(theta) * radius,
      y,
      z: Math.sin(theta) * radius,
    });
  }
  return dots;
}

function interpolateArc(a: Vec3, b: Vec3, steps: number, altitude = 0.16): Vec3[] {
  const pts: Vec3[] = [];
  const dot = Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y + a.z * b.z));
  const omega = Math.acos(dot);
  const sinOmega = Math.sin(omega);

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    let x: number;
    let y: number;
    let z: number;

    if (sinOmega < 1e-4) {
      x = a.x + (b.x - a.x) * t;
      y = a.y + (b.y - a.y) * t;
      z = a.z + (b.z - a.z) * t;
    } else {
      const k1 = Math.sin((1 - t) * omega) / sinOmega;
      const k2 = Math.sin(t * omega) / sinOmega;
      x = a.x * k1 + b.x * k2;
      y = a.y * k1 + b.y * k2;
      z = a.z * k1 + b.z * k2;
    }

    const lift = 1 + Math.sin(t * Math.PI) * altitude;
    pts.push({x: x * lift, y: y * lift, z: z * lift});
  }
  return pts;
}

const SURFACE_DOTS = buildFibonacciDots(680);
const HUB_VECS = HUBS.map((h) => ({...h, vec: latLonToVec3(h.lat, h.lon)}));
const ARC_PATHS = ARCS.map(([i, j]) =>
  interpolateArc(HUB_VECS[i].vec, HUB_VECS[j].vec, 32, 0.16),
);

export function InteractiveGlobe() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [dragging, setDragging] = useState(false);

  // Start facing Europe / Middle East / India
  const stateRef = useRef({
    yaw: -1.65,
    pitch: 0.32,
    velYaw: 0,
    velPitch: 0,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    pointerX: -999,
    pointerY: -999,
    width: 460,
    height: 460,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const size = Math.max(240, Math.min(rect.width, 480));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      stateRef.current.width = size;
      stateRef.current.height = size;
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId = 0;

    const render = () => {
      const s = stateRef.current;
      const w = s.width;
      const h = s.height;
      const cx = w / 2;
      const cy = h / 2;
      const r = w * 0.39;

      // Physics update
      if (!s.isDragging) {
        if (Math.abs(s.velYaw) > 0.0001 || Math.abs(s.velPitch) > 0.0001) {
          s.yaw += s.velYaw;
          s.pitch = Math.max(-1.05, Math.min(1.05, s.pitch + s.velPitch));
          s.velYaw *= 0.94;
          s.velPitch *= 0.94;
        } else if (!prefersReduced) {
          s.yaw += 0.0022;
        }
      }

      ctx.clearRect(0, 0, w, h);

      // Subtle neutral ground shadow beneath sphere
      const shadowGrad = ctx.createRadialGradient(cx, cy + r * 1.06, r * 0.08, cx, cy + r * 1.06, r * 0.72);
      shadowGrad.addColorStop(0, 'rgba(14, 19, 36, 0.16)');
      shadowGrad.addColorStop(1, 'rgba(14, 19, 36, 0)');
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.ellipse(cx, cy + r * 1.06, r * 0.72, r * 0.14, 0, 0, Math.PI * 2);
      ctx.fill();

      // Solid ink navy matte sphere with subtle upper-left lighting
      const sphereGrad = ctx.createRadialGradient(
        cx - r * 0.34,
        cy - r * 0.34,
        r * 0.08,
        cx,
        cy,
        r,
      );
      sphereGrad.addColorStop(0, '#1B233D');
      sphereGrad.addColorStop(0.65, '#0E1324');
      sphereGrad.addColorStop(1, '#090C18');
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      // Crisp hairline sphere rim
      ctx.strokeStyle = 'rgba(254, 244, 228, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      // Subtle graticule latitude & longitude rings
      ctx.strokeStyle = 'rgba(254, 244, 228, 0.06)';
      ctx.lineWidth = 1;
      for (const lat of [-45, 0, 45]) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 6) {
          const p = rotatePoint(latLonToVec3(lat, lon), s.yaw, s.pitch);
          if (p.z > 0) {
            const px = cx + p.x * r;
            const py = cy - p.y * r;
            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Fibonacci surface dots
      for (let i = 0; i < SURFACE_DOTS.length; i++) {
        const p = rotatePoint(SURFACE_DOTS[i], s.yaw, s.pitch);
        if (p.z <= -0.05) continue;
        const depth = (p.z + 0.05) / 1.05;
        const alpha = 0.09 + depth * 0.42;
        const size = 0.9 + depth * 1.15;
        ctx.fillStyle = `rgba(254, 244, 228, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(cx + p.x * r, cy - p.y * r, size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Marigold great-circle connection arcs
      ctx.lineWidth = 1.4;
      for (let a = 0; a < ARC_PATHS.length; a++) {
        const path = ARC_PATHS[a];
        ctx.beginPath();
        let started = false;
        for (let i = 0; i < path.length; i++) {
          const p = rotatePoint(path[i], s.yaw, s.pitch);
          if (p.z > -0.08) {
            const px = cx + p.x * r;
            const py = cy - p.y * r;
            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = 'rgba(244, 185, 56, 0.58)';
        ctx.stroke();
      }

      // Global hub markers + hover label
      let hoveredHub: {name: string; x: number; y: number} | null = null;
      for (let i = 0; i < HUB_VECS.length; i++) {
        const hub = HUB_VECS[i];
        const p = rotatePoint(hub.vec, s.yaw, s.pitch);
        if (p.z <= 0.02) continue;

        const px = cx + p.x * r;
        const py = cy - p.y * r;
        const depth = Math.min(1, p.z);

        // Outer ring
        ctx.strokeStyle = hub.primary
          ? `rgba(217, 35, 46, ${(0.55 + depth * 0.45).toFixed(3)})`
          : `rgba(244, 185, 56, ${(0.4 + depth * 0.45).toFixed(3)})`;
        ctx.lineWidth = hub.primary ? 1.8 : 1.2;
        ctx.beginPath();
        ctx.arc(px, py, hub.primary ? 7.5 : 5, 0, Math.PI * 2);
        ctx.stroke();

        // Center pin
        ctx.fillStyle = hub.primary ? '#D9232E' : '#F4B938';
        ctx.beginPath();
        ctx.arc(px, py, hub.primary ? 3.8 : 2.6, 0, Math.PI * 2);
        ctx.fill();

        const dist = Math.hypot(s.pointerX - px, s.pointerY - py);
        if (dist < 18) {
          hoveredHub = {name: hub.name, x: px, y: py};
        }
      }

      if (hoveredHub) {
        ctx.font = '500 12px "DM Sans", system-ui, sans-serif';
        const label = hoveredHub.name;
        const tw = ctx.measureText(label).width;
        const padX = 8;
        const bw = tw + padX * 2;
        const bh = 24;
        const bx = Math.max(8, Math.min(w - bw - 8, hoveredHub.x - bw / 2));
        const by = Math.max(8, hoveredHub.y - 34);

        ctx.fillStyle = '#FEF4E4';
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 6);
        ctx.fill();

        ctx.fillStyle = '#0E1324';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, bx + padX, by + bh / 2);
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const s = stateRef.current;
    s.isDragging = true;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    s.velYaw = 0;
    s.velPitch = 0;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const s = stateRef.current;
    s.pointerX = e.clientX - rect.left;
    s.pointerY = e.clientY - rect.top;

    if (!s.isDragging) return;
    const dx = e.clientX - s.lastX;
    const dy = e.clientY - s.lastY;
    s.lastX = e.clientX;
    s.lastY = e.clientY;

    const sens = 0.0075;
    s.yaw += dx * sens;
    s.pitch = Math.max(-1.05, Math.min(1.05, s.pitch + dy * sens));
    s.velYaw = dx * sens;
    s.velPitch = dy * sens;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const s = stateRef.current;
    s.isDragging = false;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handlePointerLeave = () => {
    stateRef.current.pointerX = -999;
    stateRef.current.pointerY = -999;
  };

  return (
    <div
      ref={containerRef}
      className="w-full flex flex-col items-center justify-center select-none"
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Interactive 3D globe showing SRATO me global reach. Drag with mouse or touch to rotate."
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        className={`touch-none ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
      />
      <p className="mt-3 text-[13px] text-[#555C6E]">
        Drag to rotate · Working with brands worldwide
      </p>
    </div>
  );
}
