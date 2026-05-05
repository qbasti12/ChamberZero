// components/game/Table.tsx
import React, { forwardRef } from 'react';
import { animated } from '@react-spring/three';

export const Table = forwardRef<any, any>((props, ref) => {
  const { opponentSpring, playerSpring } = props;

  return (
    <group>
      {/* Floor - Gritty concrete look */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.8, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.9} metalness={0.1} />
      </mesh>
      
      {/* Low Ceiling - Closes the space */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 2.5, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#0a0a0a" roughness={1} />
      </mesh>

      {/* Close Walls - Claustrophobic basement */}
      <mesh position={[0, 1, -4]}>
        <planeGeometry args={[12, 6]} />
        <meshStandardMaterial color="#0f0f0f" roughness={1} />
      </mesh>
      <mesh position={[-4, 1, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[12, 6]} />
        <meshStandardMaterial color="#0f0f0f" roughness={1} />
      </mesh>
      <mesh position={[4, 1, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[12, 6]} />
        <meshStandardMaterial color="#0f0f0f" roughness={1} />
      </mesh>

      {/* Support Pillars */}
      <mesh position={[-3.8, 0.8, -3.8]}>
        <boxGeometry args={[0.4, 4, 0.4]} />
        <meshStandardMaterial color="#050505" />
      </mesh>
      <mesh position={[3.8, 0.8, -3.8]}>
        <boxGeometry args={[0.4, 4, 0.4]} />
        <meshStandardMaterial color="#050505" />
      </mesh>

      {/* Poker Table */}
      <group position={[0, -0.4, 0]}>
        <mesh receiveShadow castShadow>
          <cylinderGeometry args={[1.3, 1.25, 0.15, 64]} />
          <meshStandardMaterial color="#1a110a" roughness={0.4} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0.08, 0]} receiveShadow>
          <cylinderGeometry args={[1.2, 1.2, 0.02, 64]} />
          <meshStandardMaterial color="#300808" roughness={0.9} />
        </mesh>
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[0.4, 0.5, 0.8, 32]} />
          <meshStandardMaterial color="#050505" />
        </mesh>
      </group>

      {/* Opponent Silhouette - Animatable */}
      <animated.group position={opponentSpring?.position ?? [0, -0.3, -2]} rotation={opponentSpring?.rotation ?? [0, 0, 0]}>
        {/* Torso */}
        <mesh position={[0, 0.5, 0]} castShadow>
          <capsuleGeometry args={[0.3, 0.7, 8, 16]} />
          <meshStandardMaterial color="#111111" roughness={0.8} />
        </mesh>
        {/* Head */}
        <mesh position={[0, 1.1, 0]} castShadow>
          <sphereGeometry args={[0.18, 32, 32]} />
          <meshStandardMaterial color="#151515" roughness={0.7} />
        </mesh>
        {/* Arms */}
        <mesh position={[-0.4, 0.4, 0.5]} rotation={[0.5, 0.2, -0.3]}>
          <capsuleGeometry args={[0.08, 0.4, 4, 8]} />
          <meshStandardMaterial color="#0a0a0a" />
        </mesh>
        <mesh position={[0.4, 0.4, 0.5]} rotation={[0.5, -0.2, 0.3]}>
          <capsuleGeometry args={[0.08, 0.4, 4, 8]} />
          <meshStandardMaterial color="#0a0a0a" />
        </mesh>
      </animated.group>

      {/* Local Player Placeholder */}
      <group position={[0, -0.3, 2]}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <capsuleGeometry args={[0.4, 0.9, 8, 16]} />
          <meshStandardMaterial color="#0a0a0a" roughness={1} />
        </mesh>
      </group>

      {/* Atmospheric particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={200}
            array={new Float32Array(Array.from({ length: 600 }, () => (Math.random() - 0.5) * 8))}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.02} color="#ffcc88" transparent opacity={0.2} sizeAttenuation />
      </points>
    </group>
  );
});

Table.displayName = 'Table';
