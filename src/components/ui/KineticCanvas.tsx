"use client";

import React, { useEffect, useRef } from "react";
import type { MotionPreset } from "./ShowreelContext";

interface KineticCanvasProps {
  preset: MotionPreset;
  className?: string;
}

function drawCrosshair(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string
) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x - size, y);
  ctx.lineTo(x + size, y);
  ctx.moveTo(x, y - size);
  ctx.lineTo(x, y + size);
  ctx.stroke();
}

function renderFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  preset: MotionPreset
) {
  ctx.save();

  switch (preset) {
    case "hero-reel": {
      // Deep monochrome dark background (#09090B)
      ctx.fillStyle = "#09090B";
      ctx.fillRect(0, 0, w, h);

      // Subtle Swiss 12-column architectural hairlines
      const cols = w < 640 ? 6 : 12;
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;
      for (let i = 1; i < cols; i++) {
        const x = Math.round((w / cols) * i) + 0.5;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      // Monumental kinetic typographic bands with opposing variable compression waves
      const rows = ["MY DIGITAL", "WORLD // 26", "KINETIC", "SYSTEMS"];
      const bandTop = h * 0.16;
      const bandHeight = (h * 0.68) / rows.length;

      ctx.textBaseline = "middle";
      rows.forEach((label, idx) => {
        const y = bandTop + bandHeight * (idx + 0.5);
        const dir = idx % 2 === 0 ? 1 : -1;
        const wave = Math.sin(t * 1.35 + idx * 1.15);
        const scaleX = 0.88 + 0.24 * (0.5 + 0.5 * wave * dir);
        const shiftX = wave * dir * (w * 0.045);

        // Horizontal rule above each typographic band
        ctx.strokeStyle = "rgba(255,255,255,0.11)";
        ctx.beginPath();
        ctx.moveTo(0, Math.round(bandTop + bandHeight * idx) + 0.5);
        ctx.lineTo(w, Math.round(bandTop + bandHeight * idx) + 0.5);
        ctx.stroke();

        ctx.save();
        ctx.translate(w * 0.5 + shiftX, y);
        ctx.scale(scaleX, 1);
        const fontSize = Math.max(36, Math.min(w * 0.13, bandHeight * 0.84));
        ctx.font = `700 ${fontSize}px Inter, -apple-system, sans-serif`;
        ctx.textAlign = "center";

        if (idx === 1) {
          ctx.fillStyle = "rgba(255,255,255,0.92)";
          ctx.fillText(label, 0, 0);
        } else {
          ctx.strokeStyle =
            idx === 0 ? "rgba(255,255,255,0.42)" : "rgba(255,255,255,0.24)";
          ctx.lineWidth = 1.5;
          ctx.strokeText(label, 0, 0);
        }
        ctx.restore();
      });

      // Bottom band rule
      ctx.strokeStyle = "rgba(255,255,255,0.11)";
      ctx.beginPath();
      ctx.moveTo(0, Math.round(bandTop + bandHeight * rows.length) + 0.5);
      ctx.lineTo(w, Math.round(bandTop + bandHeight * rows.length) + 0.5);
      ctx.stroke();

      // Travelling monochrome scanline bar
      const scanY = ((t * 90) % h + h) % h;
      ctx.strokeStyle = "rgba(255,255,255,0.16)";
      ctx.beginPath();
      ctx.moveTo(0, scanY);
      ctx.lineTo(w, scanY);
      ctx.stroke();

      // Corner Swiss registration crosshairs & telemetry
      const pad = w < 640 ? 24 : 48;
      drawCrosshair(ctx, pad, h - pad, 6, "rgba(255,255,255,0.45)");
      drawCrosshair(ctx, w - pad, h - pad, 6, "rgba(255,255,255,0.45)");

      const secs = Math.floor(t % 60)
        .toString()
        .padStart(2, "0");
      const frames = Math.floor((t * 60) % 60)
        .toString()
        .padStart(2, "0");
      ctx.font = "500 11px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillStyle = "rgba(255,255,255,0.5)";
      ctx.textAlign = "left";
      ctx.fillText(`REEL // 00:00:${secs}:${frames}`, pad + 14, h - pad + 1);
      ctx.textAlign = "right";
      ctx.fillText("60FPS // SWISS GRID", w - pad - 14, h - pad + 1);
      break;
    }

    case "sync-installation": {
      // Work 01: SYNC // Level 03 — Multi-touch spatial node grid & phase rings
      ctx.fillStyle = "#0D0D10";
      ctx.fillRect(0, 0, w, h);

      const cols = 12;
      const rows = 7;
      const cellW = w / cols;
      const cellH = h / rows;

      // Animated touch attractors
      const p1x = w * (0.35 + 0.22 * Math.cos(t * 1.2));
      const p1y = h * (0.5 + 0.22 * Math.sin(t * 1.5));
      const p2x = w * (0.65 + 0.2 * Math.cos(t * 0.9 + 2.1));
      const p2y = h * (0.5 + 0.22 * Math.sin(t * 1.1 + 1.4));

      ctx.strokeStyle = "rgba(255,255,255,0.14)";
      ctx.lineWidth = 1;

      for (let r = 1; r < rows; r++) {
        for (let c = 1; c < cols; c++) {
          const bx = c * cellW;
          const by = r * cellH;
          const d1 = Math.hypot(bx - p1x, by - p1y);
          const d2 = Math.hypot(bx - p2x, by - p2y);
          const force =
            Math.sin(d1 * 0.04 - t * 3.5) * Math.exp(-d1 * 0.008) +
            Math.sin(d2 * 0.04 - t * 3.2) * Math.exp(-d2 * 0.008);

          const nx = bx + force * 14;
          const ny = by + force * 14;
          const radius = Math.max(1.2, 2.2 + force * 2.4);

          ctx.fillStyle =
            force > 0.25 ? "#FFFFFF" : "rgba(255,255,255,0.38)";
          ctx.beginPath();
          ctx.arc(nx, ny, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Multi-touch target rings
      [
        [p1x, p1y, "NODE 01"],
        [p2x, p2y, "NODE 02"],
      ].forEach(([px, py, tag], i) => {
        const x = Number(px);
        const y = Number(py);
        const r = 18 + 8 * Math.sin(t * 3 + i);
        ctx.strokeStyle = "rgba(255,255,255,0.85)";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.stroke();
        drawCrosshair(ctx, x, y, 6, "#FFFFFF");

        ctx.font = "600 10px ui-monospace, monospace";
        ctx.fillStyle = "#FFFFFF";
        ctx.textAlign = "left";
        ctx.fillText(String(tag), x + r + 6, y + 3);
      });

      // Connecting vector between active nodes
      ctx.strokeStyle = "rgba(255,255,255,0.35)";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(p1x, p1y);
      ctx.lineTo(p2x, p2y);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = "700 11px ui-monospace, monospace";
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      ctx.textAlign = "left";
      ctx.fillText("SYNC // LEVEL 03", 16, h - 14);
      break;
    }

    case "type-pressure": {
      // Work 02: Typography Under Pressure — Schultzschultz variable compression matrix
      ctx.fillStyle = "#0A0A0C";
      ctx.fillRect(0, 0, w, h);

      const cols = 5;
      const rows = 4;
      const weightsX: number[] = [];
      const weightsY: number[] = [];
      let sumX = 0;
      let sumY = 0;

      for (let c = 0; c < cols; c++) {
        const wx = 1 + 0.72 * Math.sin(t * 2.1 + c * 1.15);
        weightsX.push(wx);
        sumX += wx;
      }
      for (let r = 0; r < rows; r++) {
        const wy = 1 + 0.65 * Math.cos(t * 1.8 + r * 1.3);
        weightsY.push(wy);
        sumY += wy;
      }

      const glyphs = "TYPEPRESSUREMDW2026!";
      let curY = 12;
      const availW = w - 24;
      const availH = h - 24;

      for (let r = 0; r < rows; r++) {
        const cellH = (weightsY[r] / sumY) * availH;
        let curX = 12;
        for (let c = 0; c < cols; c++) {
          const cellW = (weightsX[c] / sumX) * availW;
          const idx = (r * cols + c) % glyphs.length;
          const ch = glyphs[idx];

          ctx.strokeStyle = "rgba(255,255,255,0.2)";
          ctx.lineWidth = 1;
          ctx.strokeRect(curX, curY, cellW, cellH);

          ctx.save();
          ctx.translate(curX + cellW / 2, curY + cellH / 2);
          ctx.scale(Math.max(0.3, cellW / 44), Math.max(0.3, cellH / 44));
          ctx.font = "700 34px Outfit, -apple-system, sans-serif";
          ctx.fillStyle = (r + c) % 3 === 0 ? "#FFFFFF" : "rgba(255,255,255,0.72)";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(ch, 0, 2);
          ctx.restore();

          curX += cellW;
        }
        curY += cellH;
      }
      break;
    }

    case "visual-system": {
      // Work 03: My Digital World // Visual System — Animated Swiss modular ratios
      ctx.fillStyle = "#0F0F12";
      ctx.fillRect(0, 0, w, h);

      const pad = 16;
      const iw = w - pad * 2;
      const ih = h - pad * 2;
      const splitA = 0.32 + 0.16 * Math.sin(t * 1.25);
      const splitB = 0.45 + 0.18 * Math.cos(t * 1.05);

      const x1 = pad + iw * splitA;
      const y1 = pad + ih * splitB;

      // High-contrast active Swiss module
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(pad, pad, iw * splitA, ih * splitB);

      ctx.fillStyle = "#0F0F12";
      ctx.font = `700 ${Math.max(14, Math.min(26, iw * splitA * 0.24))}px Outfit, -apple-system, sans-serif`;
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText("MDW", pad + 10, pad + 10);

      // Secondary striped raster module
      ctx.save();
      ctx.beginPath();
      ctx.rect(x1, y1, pad + iw - x1, pad + ih - y1);
      ctx.clip();
      ctx.strokeStyle = "rgba(255,255,255,0.28)";
      ctx.lineWidth = 1.5;
      const step = 8;
      const offset = (t * 24) % step;
      for (let lx = x1 - ih; lx < pad + iw + ih; lx += step) {
        ctx.beginPath();
        ctx.moveTo(lx + offset, y1);
        ctx.lineTo(lx + offset + ih, pad + ih);
        ctx.stroke();
      }
      ctx.restore();

      // Crisp outer & subdivision lines
      ctx.strokeStyle = "rgba(255,255,255,0.75)";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(pad, pad, iw, ih);
      ctx.beginPath();
      ctx.moveTo(x1, pad);
      ctx.lineTo(x1, pad + ih);
      ctx.moveTo(pad, y1);
      ctx.lineTo(pad + iw, y1);
      ctx.stroke();

      ctx.font = "600 10px ui-monospace, monospace";
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      ctx.fillText(
        `GRID // ${(splitA * 12).toFixed(1)} : ${((1 - splitA) * 12).toFixed(1)}`,
        x1 + 10,
        pad + 10
      );
      ctx.fillText("8PT TOKEN ARCHITECTURE", pad + 10, pad + ih - 18);
      break;
    }

    case "services-system": {
      // Services right-aligned video: Clean light/monochrome Figma Auto-Layout & Design System live inspector
      ctx.fillStyle = "#111114";
      ctx.fillRect(0, 0, w, h);

      const pad = 22;
      const pulse = 0.5 + 0.5 * Math.sin(t * 1.6);
      const boxW = (w - pad * 2) * (0.48 + 0.22 * pulse);
      const boxH = (h - pad * 2) * 0.56;
      const bx = pad;
      const by = pad + 20;

      // Fine dot grid
      ctx.fillStyle = "rgba(255,255,255,0.16)";
      for (let gx = pad; gx < w - pad; gx += 20) {
        for (let gy = pad; gy < h - pad; gy += 20) {
          ctx.fillRect(gx, gy, 1.5, 1.5);
        }
      }

      // Live expanding Auto-Layout Component Frame
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx, by, boxW, boxH);

      // Corner resize handles
      const hs = 5;
      ctx.fillStyle = "#FFFFFF";
      [
        [bx, by],
        [bx + boxW, by],
        [bx, by + boxH],
        [bx + boxW, by + boxH],
      ].forEach(([hx, hy]) => {
        ctx.fillRect(hx - hs / 2, hy - hs / 2, hs, hs);
      });

      // Inner responsive child blocks
      const gap = 10;
      const innerW = (boxW - gap * 3) / 2;
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.fillRect(bx + gap, by + gap, innerW, boxH - gap * 2);
      ctx.fillRect(bx + gap * 2 + innerW, by + gap, innerW, boxH - gap * 2);
      ctx.strokeStyle = "rgba(255,255,255,0.45)";
      ctx.strokeRect(bx + gap, by + gap, innerW, boxH - gap * 2);
      ctx.strokeRect(bx + gap * 2 + innerW, by + gap, innerW, boxH - gap * 2);

      // Dimension readout
      ctx.font = "600 11px ui-monospace, monospace";
      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "left";
      ctx.fillText(
        `AUTO LAYOUT // ${Math.round(boxW)} × ${Math.round(boxH)} PX`,
        bx,
        by - 8
      );
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      ctx.fillText("FIGMA TOKENS -> NEXT.JS + GSAP", bx, h - pad);
      break;
    }

    case "workflow-pipeline": {
      // Workflow wide 16:9 video: 3-stage creative technology timeline & keyframe curves
      ctx.fillStyle = "#0B0B0E";
      ctx.fillRect(0, 0, w, h);

      const padX = w < 640 ? 20 : 40;
      const stages = ["01. IDENTITY", "02. MOTION", "03. WEBGL / CODE"];
      const trackTop = h * 0.22;
      const trackH = (h * 0.58) / 3;

      // Stage vertical columns
      for (let i = 0; i <= 3; i++) {
        const sx = padX + ((w - padX * 2) / 3) * i;
        ctx.strokeStyle = "rgba(255,255,255,0.12)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(sx, trackTop - 24);
        ctx.lineTo(sx, h - 28);
        ctx.stroke();

        if (i < 3) {
          ctx.font = "700 11px ui-monospace, monospace";
          ctx.fillStyle = "rgba(255,255,255,0.75)";
          ctx.textAlign = "left";
          ctx.fillText(stages[i], sx + 10, trackTop - 10);
        }
      }

      // Three synchronized kinetic waveform / keyframe tracks
      for (let tr = 0; tr < 3; tr++) {
        const cy = trackTop + trackH * (tr + 0.5);
        ctx.strokeStyle = "rgba(255,255,255,0.15)";
        ctx.beginPath();
        ctx.moveTo(padX, cy);
        ctx.lineTo(w - padX, cy);
        ctx.stroke();

        ctx.strokeStyle = tr === 1 ? "#FFFFFF" : "rgba(255,255,255,0.6)";
        ctx.lineWidth = tr === 1 ? 2 : 1.25;
        ctx.beginPath();
        const span = w - padX * 2;
        for (let px = 0; px <= span; px += 4) {
          const norm = px / span;
          const amp =
            Math.sin(norm * Math.PI * (3 + tr) - t * (2.2 + tr * 0.4)) *
            (trackH * 0.34);
          const y = cy + amp;
          if (px === 0) ctx.moveTo(padX + px, y);
          else ctx.lineTo(padX + px, y);
        }
        ctx.stroke();
      }

      // Sweeping playhead
      const playProgress = (t * 0.18) % 1;
      const playX = padX + (w - padX * 2) * playProgress;
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(playX, trackTop - 20);
      ctx.lineTo(playX, h - 24);
      ctx.stroke();

      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(playX - 4, trackTop - 24, 8, 8);
      break;
    }

    case "tool-grid": {
      // Tools 01: GridEngine // 08pt — Procedural Swiss layout instrument
      ctx.fillStyle = "#121215";
      ctx.fillRect(0, 0, w, h);

      const stepIndex = Math.floor(t * 1.4) % 4;
      const configs = [
        [3, 4],
        [4, 3],
        [6, 4],
        [5, 5],
      ];
      const [cols, rows] = configs[stepIndex];
      const pad = 16;
      const cw = (w - pad * 2) / cols;
      const ch = (h - pad * 2) / rows;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const active = (r * cols + c + stepIndex) % 5 === 0;
          if (active) {
            ctx.fillStyle = "#FFFFFF";
            ctx.fillRect(pad + c * cw + 1, pad + r * ch + 1, cw - 2, ch - 2);
          } else {
            ctx.strokeStyle = "rgba(255,255,255,0.24)";
            ctx.lineWidth = 1;
            ctx.strokeRect(pad + c * cw, pad + r * ch, cw, ch);
          }
        }
      }

      ctx.font = "700 10px ui-monospace, monospace";
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText(`GRIDENGINE // ${cols}×${rows} MODULES`, pad, h - 5);
      break;
    }

    case "tool-type": {
      // Tools 02: KinetiType // Lab — Variable Axis & Step-Easing Specimen
      ctx.fillStyle = "#0D0D10";
      ctx.fillRect(0, 0, w, h);

      // Top ruler ticks
      ctx.strokeStyle = "rgba(255,255,255,0.3)";
      for (let x = 16; x < w - 16; x += 12) {
        const tall = x % 48 === 16;
        ctx.beginPath();
        ctx.moveTo(x, 14);
        ctx.lineTo(x, tall ? 26 : 20);
        ctx.stroke();
      }

      const quant = Math.round((0.5 + 0.5 * Math.sin(t * 2.2)) * 6) / 6;
      const scaleX = 0.55 + quant * 0.9;

      ctx.save();
      ctx.translate(w / 2, h * 0.54);
      ctx.scale(scaleX, 1);
      const fs = Math.max(32, Math.min(64, w * 0.18));
      ctx.font = `700 ${fs}px Outfit, -apple-system, sans-serif`;
      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("MDW", 0, 0);
      ctx.restore();

      ctx.font = "600 10px ui-monospace, monospace";
      ctx.fillStyle = "rgba(255,255,255,0.7)";
      ctx.textAlign = "left";
      ctx.fillText(`WDTH AXIS // ${Math.round(scaleX * 100)}%`, 16, h - 12);
      break;
    }

    case "tool-scan": {
      // Tools 03: FrameScan // GL — Monochrome scanline & halftone displacement
      ctx.fillStyle = "#0F0F12";
      ctx.fillRect(0, 0, w, h);

      const lines = 22;
      const pad = 18;
      const stepY = (h - pad * 2) / lines;

      ctx.strokeStyle = "#FFFFFF";
      for (let i = 0; i <= lines; i++) {
        const y = pad + i * stepY;
        const ny = (i / lines) * 2 - 1;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (let x = pad; x <= w - pad; x += 6) {
          const nx = ((x - pad) / (w - pad * 2)) * 2 - 1;
          const dist = Math.hypot(nx, ny);
          const ring = Math.cos(dist * 7 - t * 3.4) * Math.exp(-dist * 1.4);
          const dy = ring * 10;
          if (x === pad) ctx.moveTo(x, y + dy);
          else ctx.lineTo(x, y + dy);
        }
        ctx.stroke();
      }
      break;
    }

    case "studio-reel": {
      // Studio right-aligned video: Filmic viewfinder & shutter cadence
      ctx.fillStyle = "#0B0B0D";
      ctx.fillRect(0, 0, w, h);

      const pad = 22;
      // Viewfinder corner brackets
      const br = 18;
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 2;
      ctx.beginPath();
      // Top-left
      ctx.moveTo(pad, pad + br);
      ctx.lineTo(pad, pad);
      ctx.lineTo(pad + br, pad);
      // Top-right
      ctx.moveTo(w - pad - br, pad);
      ctx.lineTo(w - pad, pad);
      ctx.lineTo(w - pad, pad + br);
      // Bottom-left
      ctx.moveTo(pad, h - pad - br);
      ctx.lineTo(pad, h - pad);
      ctx.lineTo(pad + br, h - pad);
      // Bottom-right
      ctx.moveTo(w - pad - br, h - pad);
      ctx.lineTo(w - pad, h - pad);
      ctx.lineTo(w - pad, h - pad - br);
      ctx.stroke();

      // Kinetic aperture / typographic reel cadence
      const words = ["FILM", "SYSTEM", "CODE", "MOTION"];
      const activeWord = words[Math.floor(t * 1.25) % words.length];
      const pulse = 0.92 + 0.08 * Math.sin(t * Math.PI * 2.5);

      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.scale(pulse, pulse);
      const fs = Math.max(28, Math.min(54, w * 0.13));
      ctx.font = `700 ${fs}px Outfit, -apple-system, sans-serif`;
      ctx.strokeStyle = "rgba(255,255,255,0.85)";
      ctx.lineWidth = 1.5;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.strokeText(activeWord, 0, 0);
      ctx.restore();

      drawCrosshair(ctx, w / 2, h / 2, 10, "rgba(255,255,255,0.45)");

      ctx.font = "600 10px ui-monospace, monospace";
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.textAlign = "left";
      ctx.fillText("EINDHOVEN // MEIJEL — 51.44°N", pad + 8, h - pad - 8);
      break;
    }

    case "portrait-max":
    case "portrait-network": {
      // Soft #F1F1F1 studio surface so mix-blend-multiply melts seamlessly into #A5F4FF cyan
      ctx.fillStyle = "#F1F1F1";
      ctx.fillRect(0, 0, w, h);

      const isFounder = preset === "portrait-max";
      const pad = 20;

      // Subtle architectural concentric / grid rings in dark ink
      ctx.strokeStyle = "rgba(0,0,0,0.16)";
      ctx.lineWidth = 1.2;
      for (let i = 1; i <= 4; i++) {
        const r = i * Math.min(w, h) * 0.1 + Math.sin(t * 1.2 + i) * 3;
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, Math.max(4, r), 0, Math.PI * 2);
        ctx.stroke();
      }

      drawCrosshair(
        ctx,
        w / 2,
        h / 2,
        Math.min(w, h) * 0.36,
        "rgba(0,0,0,0.18)"
      );

      ctx.font = `600 ${Math.max(28, Math.min(46, w * 0.16))}px Outfit, -apple-system, sans-serif`;
      ctx.fillStyle = "#0A0A0C";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(isFounder ? "MD" : "MDW+", w / 2, h / 2);

      ctx.font = "500 10px ui-monospace, monospace";
      ctx.fillStyle = "rgba(0,0,0,0.55)";
      ctx.textAlign = "left";
      ctx.fillText(
        isFounder ? "FOUNDER // 01" : "NETWORK // 02",
        pad,
        h - pad + 2
      );
      break;
    }
  }

  ctx.restore();
}

export function KineticCanvas({ preset, className = "" }: KineticCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId: number | null = null;
    let isVisible = true;
    const startOffset = performance.now();

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderFrame(
        ctx,
        width,
        height,
        (performance.now() - startOffset) / 1000,
        preset
      );
    };

    updateSize();

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
    });
    resizeObserver.observe(canvas);

    const loop = (now: number) => {
      if (!isVisible) {
        rafId = null;
        return;
      }
      const elapsedSec = (now - startOffset) / 1000;
      renderFrame(ctx, width, height, elapsedSec, preset);
      rafId = requestAnimationFrame(loop);
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && !prefersReducedMotion && rafId === null) {
          rafId = requestAnimationFrame(loop);
        } else if (!isVisible && rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(canvas);

    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [preset]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block h-full w-full ${className}`}
    />
  );
}
