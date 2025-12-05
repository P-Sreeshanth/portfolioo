'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function FloatingOrbs() {
  const orbsRef = useRef<THREE.Group>(null);
  
  const orbData = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 20,
        Math.random() * 8 - 1,
        (Math.random() - 0.5) * 15 - 5,
      ] as [number, number, number],
      scale: 0.1 + Math.random() * 0.2,
      speed: 0.2 + Math.random() * 0.4,
      // Beach Sunset color palette
      color: ['#f39c12', '#e94560', '#fab1a0', '#ff7675', '#533483'][Math.floor(Math.random() * 5)],
      phase: Math.random() * Math.PI * 2,
    }));
  }, []);

  useFrame((state) => {
    if (orbsRef.current) {
      orbsRef.current.children.forEach((orb, i) => {
        const data = orbData[i];
        if (data) {
          // Gentle floating motion
          orb.position.y = data.position[1] + Math.sin(state.clock.elapsedTime * data.speed + data.phase) * 0.5;
          orb.rotation.y = state.clock.elapsedTime * 0.1;
        }
      });
    }
  });

  return (
    <group ref={orbsRef}>
      {orbData.map((orb, i) => (
        <mesh key={i} position={orb.position} scale={orb.scale}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial 
            color={orb.color}
            emissive={orb.color}
            emissiveIntensity={0.8}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}
    </group>
  );
}
