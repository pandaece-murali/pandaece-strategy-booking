"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  phase: number;
  shape: "circle" | "square" | "triangle" | "cross" | "sparkle";
};

export default function ConfettiCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let time = 0;
    let particles: Particle[] = [];
    const mouse = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
      lastX: -9999,
      lastY: -9999,
      vx: 0,
      vy: 0,
      active: false,
    };
    let scrollOffset = 0;
    let targetScrollOffset = 0;

    function createParticles() {
      const count = Math.min(520, Math.floor((width * height) / 1450));
      const shapes: Particle["shape"][] = [
        "circle",
        "square",
        "triangle",
        "cross",
        "sparkle",
        "sparkle",
      ];
      particles = Array.from({ length: count }, () => {
        const x = Math.random() * width;
        const wave = Math.sin((x / Math.max(1, width)) * Math.PI * 2) * 32;
        const y = height * 0.36 + Math.random() * (height * 0.64) + wave * 0.35;
        return {
          x,
          y,
          baseX: x,
          baseY: y,
          vx: 0,
          vy: 0,
          size: 2.5 + Math.random() * 6.5,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.012,
          phase: Math.random() * Math.PI * 2,
          shape: shapes[Math.floor(Math.random() * shapes.length)],
        };
      });
    }

    function resize() {
      const parent = canvas?.parentElement;
      if (!parent || !canvas) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    }

    function onPointerMove(e: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (!mouse.active) {
        mouse.x = nx;
        mouse.y = ny;
        mouse.lastX = nx;
        mouse.lastY = ny;
      }
      mouse.targetX = nx;
      mouse.targetY = ny;
      mouse.active = true;
    }

    function onPointerLeave() {
      mouse.active = false;
      mouse.vx = 0;
      mouse.vy = 0;
      mouse.x = -9999;
      mouse.y = -9999;
    }

    function onScroll() {
      const parent = canvas?.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(0, 1 - rect.top / window.innerHeight)
      );
      targetScrollOffset = (1 - progress) * 44;
    }

    function drawShape(p: Particle) {
      if (!ctx) return;
      const floatY =
        Math.sin(time * 0.018 + p.phase + p.baseX * 0.008) * 5;
      const floatX =
        Math.cos(time * 0.013 + p.phase + p.baseY * 0.006) * 3;
      const twinkle = 0.65 + 0.35 * Math.sin(time * 0.045 + p.phase);
      ctx.save();
      ctx.translate(p.x + floatX, p.y + floatY + scrollOffset);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = twinkle;
      ctx.fillStyle = "rgba(255, 255, 255, 0.96)";
      ctx.strokeStyle = "rgba(255, 255, 255, 0.96)";
      ctx.lineWidth = 1.5;

      if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.52, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === "square") {
        const s = p.size * 0.9;
        ctx.fillRect(-s / 2, -s / 2, s, s);
      } else if (p.shape === "triangle") {
        const s = p.size * 1.05;
        ctx.beginPath();
        ctx.moveTo(0, -s / 2);
        ctx.lineTo(s / 2, s / 2);
        ctx.lineTo(-s / 2, s / 2);
        ctx.closePath();
        ctx.fill();
      } else if (p.shape === "sparkle") {
        const outer = p.size * 0.95;
        const inner = outer * 0.24;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const r = i % 2 === 0 ? outer : inner;
          const a = (i * Math.PI) / 4;
          const sx = Math.cos(a) * r;
          const sy = Math.sin(a) * r;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.closePath();
        ctx.fill();
      } else {
        const s = p.size * 0.55;
        ctx.beginPath();
        ctx.moveTo(-s, 0);
        ctx.lineTo(s, 0);
        ctx.moveTo(0, -s);
        ctx.lineTo(0, s);
        ctx.stroke();
      }
      ctx.restore();
    }

    function animate() {
      if (!ctx) return;
      time += 1;
      scrollOffset += (targetScrollOffset - scrollOffset) * 0.06;
      if (mouse.active) {
        mouse.lastX = mouse.x;
        mouse.lastY = mouse.y;
        mouse.x += (mouse.targetX - mouse.x) * 0.14;
        mouse.y += (mouse.targetY - mouse.y) * 0.14;
        mouse.vx = (mouse.x - mouse.lastX) * 0.85;
        mouse.vy = (mouse.y - mouse.lastY) * 0.85;
      } else {
        mouse.vx *= 0.94;
        mouse.vy *= 0.94;
      }

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          const radius = 190;
          if (dist < radius && dist > 0.01) {
            const influence = Math.pow(1 - dist / radius, 2.2);
            // Extra-smooth fluid wake
            p.vx += (dx / dist) * influence * 1.8 + mouse.vx * influence * 0.5;
            p.vy += (dy / dist) * influence * 1.8 + mouse.vy * influence * 0.5;
            p.rotation += (mouse.vx - mouse.vy) * influence * 0.007;
          }
        }

        // Ultra-smooth water return & damping
        p.vx += (p.baseX - p.x) * 0.008;
        p.vy += (p.baseY - p.y) * 0.008;
        p.vx *= 0.955;
        p.vy *= 0.955;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;

        drawShape(p);
      }

      rafId = requestAnimationFrame(animate);
    }

    const parent = canvas.parentElement;
    resize();
    onScroll();
    rafId = requestAnimationFrame(animate);

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    parent?.addEventListener("pointermove", onPointerMove);
    parent?.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      parent?.removeEventListener("pointermove", onPointerMove);
      parent?.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="contact-confetti-canvas"
      aria-hidden="true"
    />
  );
}
