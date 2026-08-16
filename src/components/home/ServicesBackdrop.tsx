'use client';

import React, { useEffect, useRef } from 'react';

/**
 * ServicesBackdrop — A cinematic, ambient canvas that renders:
 *   1. Slowly drifting, morphing gradient orbs (warm gold + cool charcoal)
 *   2. Floating bokeh circles that fade in/out like a camera lens
 *   3. Decorative "viewfinder" corner marks framing the section
 *
 * The canvas is hidden on mobile (<1024px) to keep performance tight
 * on smaller devices where the blank space doesn't exist anyway.
 */

interface Orb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

interface Bokeh {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  fadeSpeed: number;
  fadingIn: boolean;
  drift: number;
}

export function ServicesBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.parentElement?.getBoundingClientRect();
      w = rect?.width || window.innerWidth;
      h = rect?.height || window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // ── Gradient Orbs ──────────────────────────────────────
    const orbs: Orb[] = [
      { x: w * 0.12, y: h * 0.25, vx: 0.15, vy: 0.08, radius: Math.max(280, w * 0.22), color: 'rgba(226,192,141,0.18)' },
      { x: w * 0.88, y: h * 0.65, vx: -0.12, vy: -0.06, radius: Math.max(260, w * 0.2), color: 'rgba(180,160,200,0.08)' },
      { x: w * 0.08, y: h * 0.75, vx: 0.08, vy: -0.1, radius: Math.max(240, w * 0.18), color: 'rgba(226,192,141,0.12)' },
      { x: w * 0.92, y: h * 0.2, vx: -0.1, vy: 0.12, radius: Math.max(200, w * 0.15), color: 'rgba(226,192,141,0.1)' },
    ];

    // ── Bokeh Particles ────────────────────────────────────
    const numBokeh = 28;
    const bokehs: Bokeh[] = Array.from({ length: numBokeh }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      radius: 4 + Math.random() * 18,
      opacity: Math.random() * 0.4,
      fadeSpeed: 0.001 + Math.random() * 0.002,
      fadingIn: Math.random() > 0.5,
      drift: (Math.random() - 0.5) * 0.4,
    }));

    // ── Viewfinder Corner Marks ────────────────────────────
    const drawCornerMark = (cx: number, cy: number, size: number, rotation: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotation);
      ctx.strokeStyle = 'rgba(226,192,141,0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, size);
      ctx.lineTo(0, 0);
      ctx.lineTo(size, 0);
      ctx.stroke();
      // Small circle at the corner
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    };

    const drawCrosshair = (cx: number, cy: number) => {
      ctx.save();
      ctx.strokeStyle = 'rgba(226,192,141,0.2)';
      ctx.lineWidth = 1;
      // Horizontal line
      ctx.beginPath();
      ctx.moveTo(cx - 18, cy);
      ctx.lineTo(cx + 18, cy);
      ctx.stroke();
      // Vertical line
      ctx.beginPath();
      ctx.moveTo(cx, cy - 18);
      ctx.lineTo(cx, cy + 18);
      ctx.stroke();
      // Small center circle
      ctx.beginPath();
      ctx.arc(cx, cy, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    };

    // ── Animation Loop ─────────────────────────────────────
    const animate = () => {
      ctx.clearRect(0, 0, w, h);

      // 1. Draw gradient orbs
      for (const orb of orbs) {
        orb.x += orb.vx;
        orb.y += orb.vy;
        // Bounce softly off edges
        if (orb.x < -orb.radius * 0.5 || orb.x > w + orb.radius * 0.5) orb.vx *= -1;
        if (orb.y < -orb.radius * 0.5 || orb.y > h + orb.radius * 0.5) orb.vy *= -1;

        const gradient = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius);
        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Draw bokeh particles
      for (const b of bokehs) {
        if (b.fadingIn) {
          b.opacity += b.fadeSpeed;
          if (b.opacity >= 0.55) b.fadingIn = false;
        } else {
          b.opacity -= b.fadeSpeed;
          if (b.opacity <= 0.01) {
            b.fadingIn = true;
            // Reposition when fully faded
            b.x = Math.random() * w;
            b.y = Math.random() * h;
          }
        }
        b.y += b.drift;
        if (b.y < -10) b.y = h + 10;
        if (b.y > h + 10) b.y = -10;

        ctx.save();
        ctx.globalAlpha = b.opacity;
        ctx.strokeStyle = 'rgba(226,192,141,0.7)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.stroke();
        // Inner glow
        const bokehGrad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius);
        bokehGrad.addColorStop(0, 'rgba(226,192,141,0.35)');
        bokehGrad.addColorStop(1, 'rgba(226,192,141,0)');
        ctx.fillStyle = bokehGrad;
        ctx.fill();
        ctx.restore();
      }

      // 3. Draw viewfinder corner marks (desktop only)
      if (w >= 1024) {
        const markSize = 40;
        const inset = 60;
        // Top-left
        drawCornerMark(inset, inset, markSize, 0);
        // Top-right
        drawCornerMark(w - inset, inset, markSize, Math.PI / 2);
        // Bottom-right
        drawCornerMark(w - inset, h - inset, markSize, Math.PI);
        // Bottom-left
        drawCornerMark(inset, h - inset, markSize, -Math.PI / 2);

        // Center crosshair marks on each side
        drawCrosshair(inset, h / 2);
        drawCrosshair(w - inset, h / 2);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        display: 'block',
      }}
    />
  );
}
