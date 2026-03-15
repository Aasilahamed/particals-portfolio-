
import React, { useEffect, useRef, useState } from 'react';

interface SoundControllerProps {
    scrollProgress: number; // 0 to 1 related to page scroll
}

const SoundController: React.FC<SoundControllerProps> = ({ scrollProgress }) => {
    const [isMuted, setIsMuted] = useState(true);
    const audioCtxRef = useRef<AudioContext | null>(null);
    const lastScrollY = useRef(0);

    // Nodes
    const warpGainRef = useRef<GainNode | null>(null);
    const warpFilterRef = useRef<BiquadFilterNode | null>(null);

    // Initialize Audio Engine
    const initAudio = () => {
        if (audioCtxRef.current) return;

        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioContext();
        audioCtxRef.current = ctx;

        // --- 1. WARP DRIVE (Pink Noise for Meteors) ---
        const bufferSize = 2 * ctx.sampleRate;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let lastOut = 0;
        for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            output[i] = (lastOut + (0.02 * white)) / 1.02;
            lastOut = output[i];
            output[i] *= 3.5;
        }

        const noiseSrc = ctx.createBufferSource();
        noiseSrc.buffer = noiseBuffer;
        noiseSrc.loop = true;

        const warpFilter = ctx.createBiquadFilter();
        warpFilter.type = 'lowpass';
        warpFilter.frequency.value = 50;

        const warpGain = ctx.createGain();
        warpGain.gain.value = 0;

        noiseSrc.connect(warpFilter);
        warpFilter.connect(warpGain);
        warpGain.connect(ctx.destination);

        noiseSrc.start();
        warpGainRef.current = warpGain;
        warpFilterRef.current = warpFilter;

        setIsMuted(false);
    };

    const toggleAudio = () => {
        if (!audioCtxRef.current) {
            initAudio();
        } else {
            if (audioCtxRef.current.state === 'suspended') {
                audioCtxRef.current.resume();
                setIsMuted(false);
            } else if (audioCtxRef.current.state === 'running') {
                audioCtxRef.current.suspend();
                setIsMuted(true);
            }
        }
    };

    // --- SFX GENERATORS ---

    const playClick = () => {
        if (!audioCtxRef.current || isMuted) return;
        const ctx = audioCtxRef.current;
        const t = ctx.currentTime;

        // High click
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.setValueAtTime(800, t);
        osc.frequency.exponentialRampToValueAtTime(100, t + 0.1);
        gain.gain.setValueAtTime(0.1, t);
        gain.gain.exponentialRampToValueAtTime(0.01, t + 0.1);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.1);
    };

    const playHover = () => {
        if (!audioCtxRef.current || isMuted) return;
        const ctx = audioCtxRef.current;
        const t = ctx.currentTime;

        // Subtle chirp
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, t);
        osc.frequency.linearRampToValueAtTime(600, t + 0.05);
        gain.gain.setValueAtTime(0.05, t);
        gain.gain.linearRampToValueAtTime(0, t + 0.05);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.05);
    };

    const playWhoosh = (velocity: number) => {
        if (!audioCtxRef.current || isMuted) return;
        const ctx = audioCtxRef.current;
        const t = ctx.currentTime;

        // Filtered noise swoosh
        // We reuse a short noise buffer or generate one
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        // Use low frequency noise if possible, plain sine for now
        osc.frequency.setValueAtTime(100, t);
        osc.frequency.linearRampToValueAtTime(50, t + 0.5);

        gain.gain.setValueAtTime(Math.min(0.2, velocity * 0.005), t);
        gain.gain.exponentialRampToValueAtTime(0.01, t + 0.5);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.5);
    };

    // Global Listeners for UI interaction
    useEffect(() => {
        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.closest('a') || target.closest('button') || target.classList.contains('cursor-pointer')) {
                playHover();
            }
        };

        const handleMouseDown = (e: MouseEvent) => {
            playClick(); // General click sound
        };

        window.addEventListener('mouseover', handleMouseOver);
        window.addEventListener('mousedown', handleMouseDown);

        return () => {
            window.removeEventListener('mouseover', handleMouseOver);
            window.removeEventListener('mousedown', handleMouseDown);
        };
    }, [isMuted]);

    // Scroll Whoosh Logic
    useEffect(() => {
        if (!audioCtxRef.current || isMuted) return;

        const handleScroll = () => {
            const currentY = window.scrollY;
            const delta = Math.abs(currentY - lastScrollY.current);
            lastScrollY.current = currentY;

            // If scrolling very fast, trigger whoosh
            if (delta > 50) {
                // Rate limit whooshes? 
                // Simple implementation: sound plays every frame is bad.
                // We rely on the ambient noise for continuous scroll
                // But could add a discrete whoosh on HUGE jumps
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isMuted]);

    // Ambient Logic (Warp, etc)
    useEffect(() => {
        if (!audioCtxRef.current || isMuted) return;

        const scrollY = window.scrollY;
        const wh = window.innerHeight;

        // Warp Noise Logic reused
        const warpStart = wh * 0.8;
        const warpEnd = wh * 3.5;
        let warpVol = 0;
        let cutoff = 50;

        if (scrollY > warpStart && scrollY < warpEnd) {
            const progress = (scrollY - warpStart) / (warpEnd - warpStart);
            const intensity = Math.min(1, progress);
            warpVol = intensity * 0.4;
            cutoff = 50 + (intensity * 4000);
        } else if (scrollY > warpEnd) {
            warpVol = 0;
        }

        warpGainRef.current?.gain.setTargetAtTime(warpVol, audioCtxRef.current.currentTime, 0.1);
        warpFilterRef.current?.frequency.setTargetAtTime(cutoff, audioCtxRef.current.currentTime, 0.1);

    }, [scrollProgress, isMuted]);

    return (
        <button
            onClick={toggleAudio}
            className="fixed bottom-8 left-8 z-[200] group flex items-center space-x-3 mix-blend-difference cursor-pointer"
        >
            <div className={`w-12 h-12 rounded-full border border-white/20 flex items-center justify-center transition-all duration-300 ${!isMuted ? 'bg-white text-black border-white' : 'text-white hover:border-white'}`}>
                {isMuted ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                    </svg>
                ) : (
                    <div className="flex space-x-[2px] items-center h-4">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="w-[2px] bg-black animate-pulse" style={{ height: `${Math.random() * 100}%`, animationDuration: `${0.5 + Math.random()}s` }}></div>
                        ))}
                    </div>
                )}
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity -translate-x-4 group-hover:translate-x-0">
                {isMuted ? 'Init Audio' : 'Audio Active'}
            </span>
        </button>
    );
};

export default SoundController;
