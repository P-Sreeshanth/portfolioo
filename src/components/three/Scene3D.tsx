'use client';

import { Canvas } from '@react-three/fiber';
import { 
  OrbitControls, 
  Environment, 
  Float,
  Text3D,
  Center,
  useGLTF,
  Html,
  Stars,
  Sparkles
} from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration, Scanline } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { Suspense, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import ServerRack from './ServerRack';
import HolographicDesk from './HolographicDesk';
import FloatingOrbs from './FloatingOrbs';
import Avatar3D from './Avatar3D';

function CyberGrid() {
  const gridRef = useRef<THREE.GridHelper>(null);
  
  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.position.z = (state.clock.elapsedTime * 0.5) % 2;
    }
  });

  return (
    <gridHelper 
      ref={gridRef}
      args={[100, 100, '#00E5FF', '#1B1B41']} 
      position={[0, -2, 0]}
      rotation={[0, 0, 0]}
    />
  );
}

function NeonRing({ position, color, scale = 1 }: { position: [number, number, number], color: string, scale?: number }) {
  const ringRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.x = state.clock.elapsedTime * 0.5;
      ringRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <mesh ref={ringRef} position={position} scale={scale}>
      <torusGeometry args={[2, 0.02, 16, 100]} />
      <meshStandardMaterial 
        color={color} 
        emissive={color}
        emissiveIntensity={2}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}

function DataStream() {
  const particles = useRef<THREE.Points>(null);
  const count = 500;
  
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 50;
    positions[i * 3 + 1] = Math.random() * 30 - 5;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 50;
  }

  useFrame((state) => {
    if (particles.current) {
      const positions = particles.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] -= 0.05;
        if (positions[i * 3 + 1] < -5) {
          positions[i * 3 + 1] = 25;
        }
      }
      particles.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={particles}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.05} 
        color="#8A2BE2" 
        transparent 
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function InteractiveObject({ 
  position, 
  onClick, 
  children, 
  hoverColor = '#ccff00',
  tooltip 
}: { 
  position: [number, number, number], 
  onClick: () => void, 
  children: React.ReactNode,
  hoverColor?: string,
  tooltip?: string
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <group 
      position={position}
      onClick={onClick}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'default';
      }}
    >
      {children}
      {hovered && tooltip && (
        <Html position={[0, 1.5, 0]} center>
          <div className="bg-void-light/90 border border-acid px-3 py-1 rounded font-mono text-sm text-acid whitespace-nowrap">
            {tooltip}
          </div>
        </Html>
      )}
    </group>
  );
}

function CoffeeMug() {
  return (
    <group>
      {/* Mug body */}
      <mesh>
        <cylinderGeometry args={[0.15, 0.12, 0.3, 32]} />
        <meshStandardMaterial color="#333" metalness={0.3} roughness={0.7} />
      </mesh>
      {/* Handle */}
      <mesh position={[0.18, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.08, 0.02, 16, 32, Math.PI]} />
        <meshStandardMaterial color="#333" metalness={0.3} roughness={0.7} />
      </mesh>
      {/* Steam particles */}
      <Sparkles 
        count={10} 
        scale={0.3} 
        size={1} 
        speed={0.3} 
        position={[0, 0.3, 0]}
        color="#ffffff"
        opacity={0.3}
      />
    </group>
  );
}

export default function Scene3D() {
  const handleGitHubClick = () => {
    window.open(process.env.NEXT_PUBLIC_GITHUB_URL || 'https://github.com/P-Sreeshanth', '_blank');
  };

  const handleResumeClick = () => {
    window.open('/resume.pdf', '_blank');
  };

  const handleLinkedInClick = () => {
    window.open(process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://linkedin.com', '_blank');
  };

  return (
    <div className="three-canvas">
      <Canvas
        camera={{ position: [0, 1, 8], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          {/* Lighting - Beach Sunset Theme */}
          <ambientLight intensity={0.4} />
          <pointLight position={[0, 8, 0]} intensity={2} color="#f39c12" />
          <pointLight position={[10, 5, 10]} intensity={0.8} color="#e94560" />
          <pointLight position={[-10, 3, -5]} intensity={0.5} color="#fab1a0" />
          <directionalLight position={[0, 10, 5]} intensity={1} color="#f39c12" />

          {/* Soft Stars (fewer, subtle) */}
          <Stars 
            radius={100} 
            depth={50} 
            count={500} 
            factor={3} 
            saturation={0.2} 
            fade 
            speed={0.2}
          />
          
          {/* Simple Ocean Floor */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
            <planeGeometry args={[100, 100]} />
            <meshStandardMaterial 
              color="#0c2461" 
              transparent 
              opacity={0.6}
            />
          </mesh>

          {/* Floating Orbs - Sunset colors */}
          <FloatingOrbs />

          {/* Sun Sphere */}
          <mesh position={[0, 6, -15]}>
            <sphereGeometry args={[3, 32, 32]} />
            <meshStandardMaterial 
              color="#f39c12"
              emissive="#f39c12"
              emissiveIntensity={2}
            />
          </mesh>

          {/* 3D Avatar - FRONT AND CENTER */}
          <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.2}>
            <Avatar3D position={[0, 0.5, 2]} />
          </Float>

          {/* Interactive Objects */}
          <Float speed={2} rotationIntensity={0.1} floatIntensity={0.3}>
            <InteractiveObject 
              position={[3, 0, 1]} 
              onClick={handleGitHubClick}
              tooltip="☕ GitHub"
              hoverColor="#f39c12"
            >
              <CoffeeMug />
            </InteractiveObject>
          </Float>

          <InteractiveObject 
            position={[-3, -0.5, 0]} 
            onClick={handleResumeClick}
            tooltip="📄 Resume"
            hoverColor="#e94560"
          >
            <ServerRack />
          </InteractiveObject>

          {/* Controls */}
          <OrbitControls 
            enablePan={false}
            enableZoom={true}
            minDistance={4}
            maxDistance={15}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 2.2}
            autoRotate
            autoRotateSpeed={0.3}
          />

          {/* Subtle Post Processing */}
          <EffectComposer>
            <Bloom 
              intensity={0.3} 
              luminanceThreshold={0.2} 
              luminanceSmoothing={0.9} 
            />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
