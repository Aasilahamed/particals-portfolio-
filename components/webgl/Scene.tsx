import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import Particles from './Particles';
import FloatingTitle from './FloatingTitle';
import PostEffects from './PostEffects';

interface SceneProps {
    scrollProgress: number; // 0 to 1
    isHeroActive: boolean;
    warpSpeed: number; // Controlled by App speed
}

const Scene: React.FC<SceneProps> = ({ scrollProgress, isHeroActive, warpSpeed }) => {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none">
            <Canvas
                camera={{ position: [0, 0, 10], fov: 45 }}
                gl={{
                    powerPreference: "high-performance",
                    alpha: true,
                    antialias: false,
                    stencil: false,
                    depth: false
                }}
                dpr={[1, 2]} // Optimize pixel ratio
            >
                <Suspense fallback={null}>
                    <color attach="background" args={['#000000']} />

                    <ambientLight intensity={0.5} />

                    {/* Main Particles Field (Warp Tunnel) */}
                    <Particles count={1500} speed={warpSpeed} />

                    {/* Hero Title (Only visible near top) */}
                    <FloatingTitle scrollProgress={scrollProgress} />

                    {/* Post Processing */}
                    <PostEffects />
                </Suspense>
            </Canvas>
        </div>
    );
};

export default Scene;
