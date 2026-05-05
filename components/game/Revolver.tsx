// components/game/Revolver.tsx
import React, { forwardRef } from 'react';
import { Group } from 'three';
import { animated } from '@react-spring/three';

interface Props {
  cylinderRotation?: any;
  [key: string]: any;
}

export const Revolver = forwardRef<Group, Props>(({ cylinderRotation, ...props }, ref) => {
  return (
    <group ref={ref} {...props} dispose={null}>
      {/* Handle / Grip (Dark Polished Wood) */}
      <mesh position={[0, -0.4, -0.2]}>
        <boxGeometry args={[0.12, 0.6, 0.22]} />
        <meshStandardMaterial color="#1a110a" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Frame (Deep Gunmetal) */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.14, 0.25, 0.5]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.2} metalness={0.9} />
      </mesh>

      {/* Cylinder / Drum (Brushed Steel with slots) */}
      <animated.group 
        position={[0, 0.05, 0.05]} 
        rotation={cylinderRotation ? cylinderRotation.to((y: number) => [Math.PI / 2, y, 0]) : [Math.PI / 2, 0, 0]}
      >
        <mesh name="cylinder">
          <cylinderGeometry args={[0.11, 0.11, 0.24, 8]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.1} metalness={1.0} />
        </mesh>
        {/* Subtle cylinder detail */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <mesh 
            key={i} 
            position={[
              Math.cos((i * Math.PI) / 3) * 0.08,
              0,
              Math.sin((i * Math.PI) / 3) * 0.08
            ]}
          >
            <cylinderGeometry args={[0.02, 0.02, 0.25, 8]} />
            <meshStandardMaterial color="#000000" metalness={0.5} />
          </mesh>
        ))}
      </animated.group>

      {/* Barrel (Heavy Steel) */}
      <mesh position={[0, 0.1, 0.45]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.5, 16]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.2} metalness={0.9} />
      </mesh>

      {/* Trigger Guard & Mechanical Details */}
      <mesh position={[0, -0.12, 0.1]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.07, 0.015, 16, 32, Math.PI]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.2} metalness={0.9} />
      </mesh>
      
      {/* Hammer (Visible at the back) */}
      <mesh position={[0, 0.1, -0.2]} rotation={[-0.4, 0, 0]}>
        <boxGeometry args={[0.04, 0.1, 0.04]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.1} metalness={1.0} />
      </mesh>

      {/* Trigger */}
      <mesh position={[0, -0.05, 0.1]}>
        <boxGeometry args={[0.02, 0.08, 0.02]} />
        <meshStandardMaterial color="#050505" />
      </mesh>
    </group>
  );
});

Revolver.displayName = 'Revolver';
