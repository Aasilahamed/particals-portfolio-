import React from 'react';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';

const PostEffects = () => {
    return (
        <EffectComposer disableNormalPass>
            <Bloom
                luminanceThreshold={1}
                mipmapBlur
                intensity={1.5}
                radius={0.6}
            />
            <Noise opacity={0.05} blendFunction={BlendFunction.OVERLAY} />
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>
    );
};

export default PostEffects;
