'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ServerRack() {
  const groupRef = useRef<THREE.Group>(null);
  const lightsRef = useRef<THREE.Mesh[]>([]);

  useFrame((state) => {
    // Blink server lights randomly
    lightsRef.current.forEach((light, i) => {
      if (light) {
        const material = light.material as THREE.MeshStandardMaterial;
        material.emissiveIntensity = Math.sin(state.clock.elapsedTime * (i + 1) * 2) > 0.5 ? 2 : 0.5;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {/* Main rack body */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[1.5, 3, 0.8]} />
        <meshStandardMaterial 
          color="#2d1f1f" 
          metalness={0.8} 
          roughness={0.3}
        />
      </mesh>

      {/* Server units */}
      {[0, 0.5, 1, 1.5, 2].map((y, i) => (
        <group key={i} position={[0, y, 0.1]}>
          {/* Server unit */}
          <mesh>
            <boxGeometry args={[1.3, 0.35, 0.6]} />
            <meshStandardMaterial 
              color="#1a1212" 
              metalness={0.9} 
              roughness={0.2}
            />
          </mesh>
          
          {/* LED indicators */}
          {[-0.4, -0.2, 0, 0.2, 0.4].map((x, j) => (
            <mesh 
              key={j} 
              position={[x, 0.1, 0.31]}
              ref={(el) => {
                if (el) lightsRef.current[i * 5 + j] = el;
              }}
            >
              <sphereGeometry args={[0.03, 8, 8]} />
              <meshStandardMaterial 
                color={j % 2 === 0 ? '#FFD93D' : '#4ECDC4'}
                emissive={j % 2 === 0 ? '#FFD93D' : '#4ECDC4'}
                emissiveIntensity={1}
              />
            </mesh>
          ))}

          {/* Ventilation lines */}
          <mesh position={[0.5, 0, 0.31]}>
            <boxGeometry args={[0.2, 0.25, 0.01]} />
            <meshStandardMaterial color="#4a3333" metalness={0.5} />
          </mesh>
        </group>
      ))}

      {/* Rack frame */}
      <mesh position={[-0.8, 1, 0]}>
        <boxGeometry args={[0.05, 3.2, 0.85]} />
        <meshStandardMaterial color="#4a3333" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0.8, 1, 0]}>
        <boxGeometry args={[0.05, 3.2, 0.85]} />
        <meshStandardMaterial color="#4a3333" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Top light bar */}
      <mesh position={[0, 2.7, 0.2]}>
        <boxGeometry args={[1.5, 0.05, 0.05]} />
        <meshStandardMaterial 
          color="#FF6B6B" 
          emissive="#FF6B6B"
          emissiveIntensity={2}
        />
      </mesh>
    </group>
  );
}
