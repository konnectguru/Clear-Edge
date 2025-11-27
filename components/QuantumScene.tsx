
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Torus, Environment, Icosahedron } from '@react-three/drei';
import * as THREE from 'three';

// Augment the JSX namespace to include the intrinsic elements used by React Three Fiber
// This fixes TypeScript errors where these elements are not recognized on JSX.IntrinsicElements
declare global {
  namespace JSX {
    interface IntrinsicElements {
      meshStandardMaterial: any;
      ambientLight: any;
      spotLight: any;
      pointLight: any;
      directionalLight: any;
      group: any;
      fog: any;
    }
  }
}

const FloatingShape = ({ position, color, speed = 1 }: { position: [number, number, number]; color: string; speed?: number }) => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.getElapsedTime();
      ref.current.rotation.x = t * 0.2 * speed;
      ref.current.rotation.y = t * 0.3 * speed;
      // Gentle floating
      ref.current.position.y = position[1] + Math.sin(t * 0.5 + position[0]) * 0.2;
    }
  });

  return (
    <Icosahedron ref={ref} args={[1, 0]} position={position}>
      <MeshDistortMaterial
        color={color}
        envMapIntensity={1}
        clearcoat={1}
        clearcoatRoughness={0.1}
        metalness={0.2}
        roughness={0.2}
        distort={0.3}
        speed={1.5}
      />
    </Icosahedron>
  );
};

const GuidanceRing = () => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
       const t = state.clock.getElapsedTime();
       ref.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.1) * 0.1;
       ref.current.rotation.y = t * 0.05;
    }
  });

  return (
    <Torus ref={ref} args={[3.5, 0.02, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
      <meshStandardMaterial color="#C5A059" emissive="#C5A059" emissiveIntensity={0.2} transparent opacity={0.4} />
    </Torus>
  );
}

export const HeroScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 opacity-80 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 6], fov: 40 }}>
        <ambientLight intensity={0.7} />
        <spotLight position={[10, 10, 10]} angle={0.5} penumbra={1} intensity={1} color="#fff" />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#C5A059" />
        
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
          {/* Main abstract form representing the self */}
          <Sphere args={[1.2, 64, 64]} position={[0, 0, 0]}>
             <MeshDistortMaterial 
                color="#e5e5e5" 
                distort={0.4} 
                speed={1} 
                roughness={0.2}
                metalness={0.8}
             />
          </Sphere>
          <GuidanceRing />
        </Float>
        
        {/* Background elements representing skills/pieces of life */}
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
           <FloatingShape position={[-3, 1, -2]} color="#C5A059" speed={0.8} />
           <FloatingShape position={[3.5, -1.5, -3]} color="#334155" speed={0.6} />
           <FloatingShape position={[-2, -2, -4]} color="#94a3b8" speed={0.4} />
        </Float>

        <Environment preset="city" />
        {/* Soft fog for depth */}
        <fog attach="fog" args={['#F9F8F4', 5, 20]} />
      </Canvas>
    </div>
  );
};

export const FrameworkScene: React.FC = () => {
  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas camera={{ position: [4, 2, 5], fov: 45 }}>
        <ambientLight intensity={1} />
        <directionalLight position={[5, 5, 5]} intensity={1} color="#fff" />
        
        <Float rotationIntensity={0.2} floatIntensity={0.2} speed={1}>
            {/* Abstract structure representing the Blueprint */}
            <group position={[2, 0, 0]}>
                <Torus args={[2, 0.1, 16, 100]} rotation={[Math.PI/2, 0.2, 0]} position={[0,0,0]}>
                    <meshStandardMaterial color="#e2e8f0" transparent opacity={0.3} />
                </Torus>
                <Torus args={[1.5, 0.1, 16, 100]} rotation={[Math.PI/2, -0.2, 0]} position={[0,0,0]}>
                    <meshStandardMaterial color="#cbd5e1" transparent opacity={0.4} />
                </Torus>
                <Sphere args={[0.3, 32, 32]}>
                    <meshStandardMaterial color="#C5A059" metalness={0.8} roughness={0.2} />
                </Sphere>
            </group>
        </Float>
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
