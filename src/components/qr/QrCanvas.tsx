"use client";

import { useEffect, useRef, type RefObject } from "react";
import { NAME_COLUMNS, NAME_ROWS, namePoints, type QrMatrix } from "./modules";

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

type Props = { matrix: QrMatrix; track: RefObject<HTMLElement | null>; still: boolean };

export function QrCanvas({ matrix, track, still }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const { width, height } = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(width * ratio)) canvas.width = Math.round(width * ratio);
      if (canvas.height !== Math.round(height * ratio)) canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);

      const box = track.current?.getBoundingClientRect();
      const distance = box ? box.height - window.innerHeight : 0;
      const progress = still || !box || distance <= 0 ? 0 : clamp(-box.top / distance);
      const t = ease(clamp((progress - 0.05) / 0.75));

      const { size, cells } = matrix;
      const quiet = 4; // marge blanche exigée pour une lecture fiable
      const cell = Math.floor(Math.min(width, height) / (size + quiet * 2));
      const side = cell * (size + quiet * 2);
      const left = Math.round((width - side) / 2);
      const top = Math.round((height - side) / 2);

      context.globalAlpha = 1 - clamp(t * 3);
      context.fillStyle = "#F2F0E9";
      context.fillRect(left, top, side, side);
      context.globalAlpha = 1;

      const nameCell = Math.floor(width / (NAME_COLUMNS + 2));
      const nameLeft = (width - nameCell * NAME_COLUMNS) / 2;
      const nameTop = (height - nameCell * NAME_ROWS) / 2;
      const burst = Math.sin(t * Math.PI) * Math.min(width, height) * 0.35;

      cells.forEach((position, i) => {
        const [nx, ny] = namePoints[i % namePoints.length];
        const extra = i >= namePoints.length; // les modules en trop disparaissent en arrivant
        const fromX = left + ((position % size) + quiet) * cell;
        const fromY = top + (Math.floor(position / size) + quiet) * cell;
        const angle = i * 2.399963; // angle d’or : dispersion régulière sans hasard
        const x = mix(fromX, nameLeft + nx * nameCell, t) + Math.cos(angle) * burst;
        const y = mix(fromY, nameTop + ny * nameCell, t) + Math.sin(angle) * burst;
        const dot = mix(cell, nameCell * 0.86, t);
        context.globalAlpha = extra ? 1 - t : 1;
        context.fillStyle = t < 0.12 ? "#0B0D12" : "#C6FF3D";
        context.fillRect(x, y, dot, dot);
      });
      context.globalAlpha = 1;
    };

    const schedule = () => {
      frame ||= requestAnimationFrame(draw);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(canvas);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
    };
  }, [matrix, track, still]);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="QR code qui ouvre une conversation WhatsApp avec Joël"
      className="h-full w-full"
    />
  );
}
