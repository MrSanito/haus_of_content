'use client';

import { useEffect, useRef } from 'react';
import { BRAND_COLORS } from '@/data/content';

const CANVAS_SIZE = 600;
const TOTAL_DOTS = 2500;
const COLUMNS = 50;
const CELL_SIZE = 12;
const DOT_RADIUS = 3.6;

const DOT_COLORS = [
  BRAND_COLORS.pink,
  BRAND_COLORS.pink,
  BRAND_COLORS.pink,
  BRAND_COLORS.lilac,
  BRAND_COLORS.tang,
  BRAND_COLORS.sun,
  BRAND_COLORS.white,
] as const;

export function CreatorDots() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = CANVAS_SIZE * dpr;
    canvas.height = CANVAS_SIZE * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    for (let i = 0; i < TOTAL_DOTS; i++) {
      ctx.fillStyle = DOT_COLORS[(i * 7919 + (i >> 3) * 31) % 7];
      ctx.beginPath();
      ctx.arc(
        (i % COLUMNS) * CELL_SIZE + CELL_SIZE / 2,
        Math.floor(i / COLUMNS) * CELL_SIZE + CELL_SIZE / 2,
        DOT_RADIUS,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
  }, []);

  return (
    <figure>
      <canvas
        ref={canvasRef}
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        role="img"
        className="w-full h-auto aspect-square block"
        aria-label="2,500 dots, one per creator"
      />
      <figcaption className="text-sm mt-2">Each dot is one creator</figcaption>
    </figure>
  );
}
