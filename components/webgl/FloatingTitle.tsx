import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text } from '@react-three/drei';
import * as THREE from 'three';

interface FloatingTitleProps {
    scrollProgress: number;
}

const FloatingTitle: React.FC<FloatingTitleProps> = ({ scrollProgress }) => {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            // Parallax effect based on mouse or scroll
            const t = state.clock.getElapsedTime();

            // Subtle float is handled by <Float>, but we add scroll-away logic
            // As user scrolls down (progress 0 -> 1), text moves back and fades
            const zOffset = -scrollProgress * 50;
            const opacity = Math.max(0, 1 - scrollProgress * 3);

            groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, zOffset, 0.1);

            // We can't easily fade <Text> material globally without accessing children, 
            // but we can move it out of view.
        }
    });

    return (
        <group ref={groupRef}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <Text
                    font="https://fonts.gstatic.com/s/syne/v16/8vIS7w4qzV6RZvIbz1yd.woff"
                    fontSize={2}
                    letterSpacing={-0.05}
                    color="#ffffff"
                    anchorX="center"
                    anchorY="middle"
                >
                    S AASIL AHAMED
                    <meshStandardMaterial color="#ffffff" toneMapped={false} />
                </Text>

                <Text
                    font="https://fonts.gstatic.com/s/spacegrotesk/v13/V8mQoQDjQSkFtoMM3T6r8E7mF71Q-gOoraIAEj4o.woff"
                    fontSize={0.25}
                    position={[0, -1.5, 0]}
                    letterSpacing={0.2}
                    color="rgba(255,255,255,0.5)"
                    anchorX="center"
                >
                    DIGITAL ARCHITECT
                </Text>
            </Float>
        </group>
    );
};

export default FloatingTitle;
