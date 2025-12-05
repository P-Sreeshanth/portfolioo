'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Text, RoundedBox } from '@react-three/drei';

interface HolographicDeskProps {
  position?: [number, number, number];
}

export default function HolographicDesk({ position = [0, 0, 0] }: HolographicDeskProps) {
  const holoRef = useRef<THREE.Mesh>(null);
  const screenRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (holoRef.current) {
      holoRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
    if (screenRef.current) {
      const material = screenRef.current.material as THREE.MeshStandardMaterial;
      material.opacity = 0.3 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <group position={position}>
      {/* Desk surface */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4, 2]} />
        <meshStandardMaterial 
          color="#2d1f1f" 
          metalness={0.9} 
          roughness={0.1}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Desk frame/legs */}
      <mesh position={[-1.8, -0.5, 0]}>
        <boxGeometry args={[0.1, 1, 0.1]} />
        <meshStandardMaterial color="#4a3333" metalness={0.8} />
      </mesh>
      <mesh position={[1.8, -0.5, 0]}>
        <boxGeometry args={[0.1, 1, 0.1]} />
        <meshStandardMaterial color="#4a3333" metalness={0.8} />
      </mesh>

      {/* Holographic display stand */}
      <mesh position={[0, 0.5, -0.5]}>
        <cylinderGeometry args={[0.05, 0.1, 1, 16]} />
        <meshStandardMaterial 
          color="#FFD93D" 
          emissive="#FFD93D"
          emissiveIntensity={0.5}
          metalness={0.9}
        />
      </mesh>

      {/* Holographic screen */}
      <mesh ref={screenRef} position={[0, 1.2, -0.5]}>
        <planeGeometry args={[2, 1.2]} />
        <meshStandardMaterial 
          color="#4ECDC4"
          emissive="#4ECDC4"
          emissiveIntensity={0.3}
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Screen border */}
      <mesh position={[0, 1.2, -0.49]}>
        <ringGeometry args={[0.9, 1, 4]} />
        <meshStandardMaterial 
          color="#FF6B6B"
          emissive="#FF6B6B"
          emissiveIntensity={1}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Floating data cube */}
      <mesh ref={holoRef} position={[1.2, 0.5, 0.3]}>
        <boxGeometry args={[0.2, 0.2, 0.2]} />
        <meshStandardMaterial 
          color="#FFD93D"
          emissive="#FFD93D"
          emissiveIntensity={1}
          transparent
          opacity={0.6}
          wireframe
        />
      </mesh>

      {/* Keyboard area glow */}
      <mesh position={[0, 0.01, 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.5, 0.5]} />
        <meshStandardMaterial 
          color="#FFD93D"
          emissive="#FFD93D"
          emissiveIntensity={0.2}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Status indicators */}
      {[-0.6, -0.3, 0, 0.3, 0.6].map((x, i) => (
        <mesh key={i} position={[x, 0.02, 0.8]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial 
            color={i === 2 ? '#FF6B6B' : '#FFD93D'}
            emissive={i === 2 ? '#FF6B6B' : '#FFD93D'}
            emissiveIntensity={2}
          />
        </mesh>
      ))}
    </group>
  );
}
