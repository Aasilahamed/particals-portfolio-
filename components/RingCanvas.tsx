
import React, { useEffect, useRef, useCallback } from 'react';

interface RingCanvasProps {
  scrollProgress: number;
  isActive: boolean;
}

interface Ring {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  startX: number;
  startY: number;
  size: number;
  angle: number;
  glow: string;
}

const RingCanvas: React.FC<RingCanvasProps> = ({ scrollProgress, isActive }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ringsRef = useRef<Ring[]>([]);
  const animationRef = useRef<number | null>(null);
  
  const progressRef = useRef(scrollProgress);
  const activeRef = useRef(isActive);

  useEffect(() => {
    progressRef.current = scrollProgress;
    activeRef.current = isActive;
  }, [scrollProgress, isActive]);

  const initRings = useCallback((width: number, height: number) => {
    if (width <= 0 || height <= 0) return;
    const rings: Ring[] = [];
    const count = 10;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) * 0.3;

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const side = Math.floor(Math.random() * 4);
      let sx = 0, sy = 0;
      // Start further away for a more cinematic entrance
      if (side === 0) { sx = -800; sy = Math.random() * height; }
      else if (side === 1) { sx = width + 800; sy = Math.random() * height; }
      else if (side === 2) { sx = Math.random() * width; sy = -800; }
      else { sx = Math.random() * width; sy = height + 800; }

      rings.push({
        x: sx, y: sy,
        startX: sx, startY: sy,
        targetX: centerX + Math.cos(angle) * radius,
        targetY: centerY + Math.sin(angle) * radius,
        size: 30 + Math.random() * 20,
        angle: angle,
        glow: `rgba(255, 170, 40, ${0.5 + Math.random() * 0.3})`
      });
    }
    ringsRef.current = rings;
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Always clear with transparency to allow underlying ParticleCanvas to show through
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!activeRef.current) {
      animationRef.current = requestAnimationFrame(draw);
      return;
    }

    const p = progressRef.current;
    ringsRef.current.forEach((ring, i) => {
      let currentX, currentY, opacity;

      // Phase transitions: 0.0 -> 0.4 (Assemble), 0.4 -> 0.7 (Hold), 0.7 -> 1.0 (Disperse)
      if (p < 0.4) {
        const t = p / 0.4;
        const ease = 1 - Math.pow(1 - t, 4);
        currentX = ring.startX + (ring.targetX - ring.startX) * ease;
        currentY = ring.startY + (ring.targetY - ring.startY) * ease;
        opacity = t;
      } else if (p < 0.7) {
        currentX = ring.targetX;
        currentY = ring.targetY;
        opacity = 1;
        const orbit = (Date.now() * 0.0008) + (i * 0.6);
        currentX += Math.cos(orbit) * 12;
        currentY += Math.sin(orbit) * 12;
      } else {
        const t = (p - 0.7) / 0.3;
        const ease = Math.pow(t, 2.5);
        const dirX = ring.targetX - (canvas.width / 2);
        const dirY = ring.targetY - (canvas.height / 2);
        currentX = ring.targetX + dirX * ease * 20;
        currentY = ring.targetY + dirY * ease * 20;
        opacity = 1 - t;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, opacity));
      ctx.shadowBlur = 30;
      ctx.shadowColor = ring.glow;
      ctx.strokeStyle = ring.glow;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(currentX, currentY, ring.size, 0, Math.PI * 2);
      ctx.stroke();
      
      // Secondary highlight for magic feel
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(currentX, currentY, ring.size * 0.9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    animationRef.current = requestAnimationFrame(draw);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const resize = () => {
      if (window.innerWidth === 0 || window.innerHeight === 0) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initRings(canvas.width, canvas.height);
    };

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [draw, initRings]);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" />;
};

export default RingCanvas;
