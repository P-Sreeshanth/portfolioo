'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

interface Avatar3DProps {
  position?: [number, number, number];
  isSpeaking?: boolean;
}

export default function Avatar3D({ position = [0, 0, 0], isSpeaking = false }: Avatar3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Mesh>(null);
  const mouthRef = useRef<THREE.Mesh>(null);
  const eyeLeftRef = useRef<THREE.Mesh>(null);
  const eyeRightRef = useRef<THREE.Mesh>(null);
  const [blinkTimer, setBlinkTimer] = useState(0);
  const [isBlinking, setIsBlinking] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      // Subtle idle animation
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.08;
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.03;
    }

    if (headRef.current) {
      // Head follows a gentle pattern
      headRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.03;
      headRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.02;
    }

    // Lip sync simulation when speaking
    if (mouthRef.current) {
      const mouthScale = isSpeaking 
        ? 1 + Math.sin(state.clock.elapsedTime * 15) * 0.3 
        : 1;
      mouthRef.current.scale.y = mouthScale;
    }

    // Blinking logic
    if (state.clock.elapsedTime - blinkTimer > 3 + Math.random() * 2) {
      setIsBlinking(true);
      setBlinkTimer(state.clock.elapsedTime);
      setTimeout(() => setIsBlinking(false), 150);
    }

    // Eye scale for blinking
    if (eyeLeftRef.current && eyeRightRef.current) {
      const eyeScale = isBlinking ? 0.1 : 1;
      eyeLeftRef.current.scale.y = eyeScale;
      eyeRightRef.current.scale.y = eyeScale;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={1.5}>
      {/* Head - Larger and brighter */}
      <mesh ref={headRef}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial 
          color="#2d3436"
          metalness={0.4}
          roughness={0.6}
        />
      </mesh>

      {/* Face plate / visor - Golden accent */}
      <mesh position={[0, 0, 0.38]}>
        <planeGeometry args={[0.75, 0.45]} />
        <meshStandardMaterial 
          color="#1a1a2e"
          metalness={0.8}
          roughness={0.2}
          transparent
          opacity={0.95}
        />
      </mesh>

      {/* Eyes - Sunset Gold */}
      <mesh ref={eyeLeftRef} position={[-0.15, 0.08, 0.42]}>
        <circleGeometry args={[0.07, 16]} />
        <meshStandardMaterial 
          color="#f39c12"
          emissive="#f39c12"
          emissiveIntensity={isSpeaking ? 3 : 2}
        />
      </mesh>
      <mesh ref={eyeRightRef} position={[0.15, 0.08, 0.42]}>
        <circleGeometry args={[0.07, 16]} />
        <meshStandardMaterial 
          color="#f39c12"
          emissive="#f39c12"
          emissiveIntensity={isSpeaking ? 3 : 2}
        />
      </mesh>

      {/* Mouth / Speaker - Coral */}
      <mesh ref={mouthRef} position={[0, -0.12, 0.42]}>
        <planeGeometry args={[0.22, 0.06]} />
        <meshStandardMaterial 
          color={isSpeaking ? '#e94560' : '#f39c12'}
          emissive={isSpeaking ? '#e94560' : '#f39c12'}
          emissiveIntensity={isSpeaking ? 2.5 : 1}
        />
      </mesh>

      {/* Antenna / neural link indicator */}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.2, 8]} />
        <meshStandardMaterial color="#636e72" metalness={0.9} />
      </mesh>
      <mesh position={[0, 0.75, 0]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial 
          color="#e94560"
          emissive="#e94560"
          emissiveIntensity={2}
        />
      </mesh>

      {/* Neck / body hint */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[0.15, 0.2, 0.3, 16]} />
        <meshStandardMaterial 
          color="#2d3436"
          metalness={0.5}
          roughness={0.5}
        />
      </mesh>

      {/* Shoulder plates */}
      <mesh position={[-0.35, -0.75, 0]} rotation={[0, 0, 0.3]}>
        <boxGeometry args={[0.3, 0.1, 0.2]} />
        <meshStandardMaterial color="#2d3436" metalness={0.7} />
      </mesh>
      <mesh position={[0.35, -0.75, 0]} rotation={[0, 0, -0.3]}>
        <boxGeometry args={[0.3, 0.1, 0.2]} />
        <meshStandardMaterial color="#2d3436" metalness={0.7} />
      </mesh>

      {/* Status ring around head - Golden */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.65, 0.025, 8, 32]} />
        <meshStandardMaterial 
          color="#f39c12"
          emissive="#f39c12"
          emissiveIntensity={1}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Name tag */}
      <Html position={[0, -1.3, 0]} center>
        <div className="bg-black/80 border border-amber-400/50 px-4 py-2 rounded-lg font-sans text-sm text-amber-400 whitespace-nowrap shadow-lg">
          Sreeshanth • AI
        </div>
      </Html>
    </group>
  );
}
