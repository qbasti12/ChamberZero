// components/game/GameScene.tsx
import React, { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette, DepthOfField } from '@react-three/postprocessing';
import { CameraShake } from '@react-three/drei';
import { AnimationController } from './AnimationController';
import { useGameStore } from '../../stores/gameStore';

export const GameScene = () => {
  const revolverRef = useRef(null);

  return (
    <div className="w-full h-full bg-[#020202]">
      <Canvas 
        shadows 
        camera={{ position: [0, 0.7, 1.4], fov: 55 }}
        onCreated={({ gl }) => {
          gl.setClearColor('#020202');
        }}
      >
        <Suspense fallback={null}>
          {/* Intense Overhead Light */}
          <group position={[0, 2.5, 0]}>
            <spotLight
              angle={0.5}
              penumbra={0.6}
              intensity={20}
              color="#fff2cc"
              castShadow
            />
            {/* Lamp fixture */}
            <mesh position={[0, 0, 0]}>
              <cylinderGeometry args={[0.2, 0.2, 0.05, 16]} />
              <meshStandardMaterial color="#111111" />
            </mesh>
          </group>
          
          <ambientLight intensity={0.4} />
          
          <AnimationController revolverRef={revolverRef} />

          <CameraShake 
            maxYaw={0.005} 
            maxPitch={0.005} 
            maxRoll={0.005} 
            yawFrequency={0.1} 
            pitchFrequency={0.1} 
            rollFrequency={0.1} 
            intensity={0.5} 
          />

          <EffectComposer>
            {/* Reduced effects for performance */}
            <DepthOfField 
              focusDistance={0.01} 
              focalLength={0.4} 
              bokehScale={1.5} 
            />
            <Bloom intensity={0.8} luminanceThreshold={0.8} />
            <Vignette eskil={false} offset={0.2} darkness={0.9} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
};
