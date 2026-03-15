
import React, { useEffect, useRef } from 'react';

interface FogCanvasProps {
    text: string;
    scrollProgress: number;
    isActive: boolean;
}

const FogCanvas: React.FC<FogCanvasProps> = ({ text, scrollProgress, isActive }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationRef = useRef<number>();
    const mouseRef = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = canvas.width;
        let height = canvas.height;

        // Performance: Create an offscreen buffer for the text once
        const textLayer = document.createElement('canvas');
        const tCtx = textLayer.getContext('2d');

        // Fog properties
        const fogParticles: { x: number, y: number, r: number, vx: number, vy: number, alpha: number }[] = [];
        const fogCount = 25; // Low count = high performance

        const init = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            textLayer.width = width;
            textLayer.height = height;

            if (tCtx) {
                const fontSize = Math.min(width / (text.length * 0.9), height * 0.3);
                tCtx.font = `900 ${fontSize}px "Inter", sans-serif`;
                tCtx.textAlign = 'center';
                tCtx.textBaseline = 'middle';
                tCtx.fillStyle = 'white';

                // Add a glow to the text
                tCtx.shadowColor = "rgba(255, 255, 255, 0.5)";
                tCtx.shadowBlur = 20;
                tCtx.fillText(text, width / 2, height / 2);
                tCtx.shadowBlur = 0;
            }

            // Init giant fog blobs
            fogParticles.length = 0;
            for (let i = 0; i < fogCount; i++) {
                fogParticles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    r: Math.random() * 300 + 100, // Giant blobs
                    vx: (Math.random() - 0.5) * 0.5, // Very slow drift
                    vy: (Math.random() - 0.5) * 0.2,
                    alpha: Math.random() * 0.3 + 0.1
                });
            }
        };

        const animate = () => {
            // 1. Calculate Scroll Physics (Local)
            const scrollY = window.scrollY;
            const docHeight = window.innerHeight;

            // Vanish faster: Gone by 60% of viewport
            const fadeThreshold = docHeight * 0.6;
            const opacity = Math.max(0, 1 - scrollY / fadeThreshold);

            // Go Backwards: Scale down to 0.8 as it fades
            const scale = 1 - (scrollY / docHeight) * 0.4;

            // Clear Screen
            ctx.clearRect(0, 0, width, height);

            if (opacity <= 0.001) {
                animationRef.current = requestAnimationFrame(animate);
                return;
            }

            ctx.save();
            // Apply Scale from Center
            ctx.translate(width / 2, height / 2);
            ctx.scale(scale, scale);
            ctx.translate(-width / 2, -height / 2);

            // 2. Draw Text (Crisp Base)
            // We reduce opacity slightly to make it look "behind" the window
            ctx.globalAlpha = opacity * 0.3;
            ctx.drawImage(textLayer, 0, 0);

            // 3. The "Flashlight" Effect
            ctx.save();
            ctx.globalAlpha = opacity;
            ctx.beginPath();
            // Masking logic
            const grad = ctx.createRadialGradient(
                mouseRef.current.x, mouseRef.current.y, 0,
                mouseRef.current.x, mouseRef.current.y, 300
            );
            grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
            grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

            ctx.arc(mouseRef.current.x, mouseRef.current.y, 250, 0, Math.PI * 2);
            ctx.clip();
            ctx.drawImage(textLayer, 0, 0); // Draw bright clear text
            ctx.restore();

            // Restore scale for Fog? 
            // Actually, keeping fog scaled with the text looks like the whole room is moving away. 
            // That's good.
            ctx.restore();

            // 4. Fog Overlay
            ctx.globalCompositeOperation = 'source-over';

            fogParticles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < -p.r) p.x = width + p.r;
                if (p.x > width + p.r) p.x = -p.r;
                if (p.y < -p.r) p.y = height + p.r;
                if (p.y > height + p.r) p.y = -p.r;

                const dx = mouseRef.current.x - p.x;
                const dy = mouseRef.current.y - p.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 400) {
                    const force = (400 - dist) / 400;
                    p.x -= (dx / dist) * force * 2;
                    p.y -= (dy / dist) * force * 2;
                }

                // Fog also scales/fades
                ctx.globalAlpha = opacity; // Fade fog with scroll too
                ctx.fillStyle = `rgba(0, 0, 0, ${p.alpha})`;
                ctx.beginPath();
                // Apply manual scaling to fog positions/sizes? 
                // Since we ctx.restore() above, fog is drawn normally.
                // This creates a nice parallax: Text recedes, Fog stays (or just fades).
                // user said "text should go a bit backwards". 
                // So fog staying stationary (just fading) adds depth.
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            });

            animationRef.current = requestAnimationFrame(animate);
        };

        init();
        animate();

        const handleResize = () => init();
        const handleMouseMove = (e: MouseEvent) => {
            mouseRef.current.x = e.clientX;
            mouseRef.current.y = e.clientY;
        };

        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            if (animationRef.current) cancelAnimationFrame(animationRef.current);
        };
    }, [text, scrollProgress]);

    return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" />;
};

export default FogCanvas;
