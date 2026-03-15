
import React, { useEffect, useRef } from 'react';

interface MeteorTransitionProps {
    scrollProgress: number; // 0 to 1 based on page scroll
}

const MeteorTransition: React.FC<MeteorTransitionProps> = ({ scrollProgress }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationRef = useRef<number>();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = canvas.width;
        let height = canvas.height;

        // Meteors
        const meteors: { x: number, y: number, length: number, speed: number, alpha: number }[] = [];
        const maxMeteors = 800;

        // Initialize pool
        for (let i = 0; i < maxMeteors; i++) {
            meteors.push({
                x: Math.random() * width,
                y: height + Math.random() * height, // Start below screen
                length: Math.random() * 300 + 100, // HYPER LENGTH
                speed: Math.random() * 40 + 20, // HYPER SPEED
                alpha: Math.random()
            });
        }

        const init = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };

        const animate = () => {
            // We need Global Scroll Y to determine phase
            const scrollY = window.scrollY;

            // Tuning for Section 2 (Warp Zone)
            // Starts after Hero (100vh)
            const triggerStart = window.innerHeight * 0.8;
            // Peaks/Ends before Rings (Extended to 3.5 to match CSS layout)
            const triggerEnd = window.innerHeight * 3.5;

            let intensity = 0;

            if (scrollY > triggerStart && scrollY < triggerEnd + window.innerHeight) {
                // Ramp up then down? No, ramp UP to whiteout, then clear.
                // Map scroll to 0-1 intensity
                intensity = Math.min(1, (scrollY - triggerStart) / (triggerEnd - triggerStart));
            }

            // Fix: If we passed the zone, kill meteors so Rings are clear
            if (scrollY > triggerEnd) {
                intensity = Math.max(0, 1 - (scrollY - triggerEnd) / 500); // Fade out quickly
            }

            ctx.clearRect(0, 0, width, height);

            if (intensity <= 0) {
                animationRef.current = requestAnimationFrame(animate);
                return;
            }

            // Draw Meteors
            ctx.globalCompositeOperation = 'lighter';
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = '#ffffff';

            // As intensity increases, we draw more meteors
            // And we fill the screen with white opacity at the ver end

            const activeCount = Math.floor(maxMeteors * Math.pow(intensity, 2)); // Exponential buildup

            // Update & Draw
            for (let i = 0; i < maxMeteors; i++) {
                const m = meteors[i];

                // Move Up
                m.y -= m.speed * (1 + intensity * 2); // Speed up as intensity rises

                // Loop logic: If above screen, reset directly below screen
                if (m.y < -m.length) {
                    // If we are in high intensity, respawn immediately
                    // If low intensity, scarce respawn
                    if (i < activeCount) {
                        m.y = height + Math.random() * height * 0.5;
                        m.x = Math.random() * width;
                    }
                }

                // Only draw if active
                if (i < activeCount) {
                    ctx.beginPath();
                    ctx.lineWidth = 2; // thick bright stars
                    ctx.globalAlpha = m.alpha * intensity;
                    ctx.moveTo(m.x, m.y);
                    ctx.lineTo(m.x, m.y + m.length);
                    ctx.stroke();
                }
            }

            // Flash Whiteout at peak
            if (intensity > 0.8) {
                const whiteout = (intensity - 0.8) * 5; // 0 to 1 rapidly
                ctx.globalCompositeOperation = 'source-over';
                ctx.fillStyle = `rgba(255, 255, 255, ${whiteout})`;
                ctx.fillRect(0, 0, width, height);
            }

            animationRef.current = requestAnimationFrame(animate);
        };

        init();
        animate();

        const handleResize = () => init();
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            if (animationRef.current) cancelAnimationFrame(animationRef.current);
        };
    }, []);

    return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-50 mix-blend-screen" />;
};

export default MeteorTransition;
