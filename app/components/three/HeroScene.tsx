'use client';

import { useMemo, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls, RoundedBox, Sphere, Torus, Cylinder } from '@react-three/drei';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

const pseudoRandom = (seed: number) => {
  const x = Math.sin(seed * 1337.13) * 43758.5453123;
  return x - Math.floor(x);
};

function ScanParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 260;
    const buffer = new Float32Array(count * 3);

    for (let i = 0; i < count; i += 1) {
      const theta = pseudoRandom(i + 1) * Math.PI * 2;
  const radius = 1.35 + pseudoRandom(i + 20) * 0.68;
  const y = (pseudoRandom(i + 53) - 0.5) * 1.5;
      buffer[i * 3] = Math.cos(theta) * radius;
      buffer[i * 3 + 1] = y;
      buffer[i * 3 + 2] = Math.sin(theta) * radius;
    }

    return buffer;
  }, []);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const t = clock.getElapsedTime();
  pointsRef.current.rotation.y = t * 0.02;
  pointsRef.current.rotation.x = Math.sin(t * 0.2) * 0.03;
  pointsRef.current.position.y = Math.sin(t * 0.34) * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial color="#f6f9ff" size={0.01} transparent opacity={0.42} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function SkinDetectionRig() {
  const groupRef = useRef<THREE.Group>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const lensRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock, pointer }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, t * 0.06 + pointer.x * 0.24, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, pointer.y * 0.12, 0.05);

    if (haloRef.current) {
      haloRef.current.rotation.z += 0.0024;
    }

    if (lensRef.current) {
      lensRef.current.position.y = 0.44 + Math.sin(t * 1.2) * 0.06;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={0.7} rotationIntensity={0.04} floatIntensity={0.15}>
        <RoundedBox args={[2.8, 0.34, 2.2]} radius={0.12} smoothness={6} position={[0, -0.46, 0]}>
          <meshStandardMaterial color="#e3e9f4" metalness={0.3} roughness={0.38} emissive="#ced7e8" emissiveIntensity={0.08} />
        </RoundedBox>

        <Sphere args={[0.52, 80, 80]} position={[0, 0.22, 0]}>
          <meshStandardMaterial color="#d69788" metalness={0.06} roughness={0.62} emissive="#b68075" emissiveIntensity={0.18} />
        </Sphere>

        <Sphere args={[0.2, 64, 64]} position={[0.17, 0.31, 0.27]}>
          <meshStandardMaterial color="#b45f63" metalness={0.08} roughness={0.45} emissive="#b2575f" emissiveIntensity={0.2} />
        </Sphere>

        <Cylinder ref={lensRef} args={[0.14, 0.14, 0.28, 48]} position={[0.96, 0.46, 0]} rotation={[0, 0, 1.16]}>
          <meshStandardMaterial color="#f8fbff" metalness={0.5} roughness={0.24} emissive="#dbe6f8" emissiveIntensity={0.16} />
        </Cylinder>

        <Torus args={[0.24, 0.018, 20, 120]} position={[0.78, 0.39, 0]} rotation={[0.42, 0.26, 1.3]}>
          <meshStandardMaterial color="#f5f8ff" metalness={0.8} roughness={0.18} emissive="#dae4f6" emissiveIntensity={0.16} />
        </Torus>

        <Torus ref={haloRef} args={[0.68, 0.014, 24, 160]} position={[0, 0.21, 0]} rotation={[1.1, 0.2, 0.15]}>
          <meshStandardMaterial color="#2b3e67" metalness={0.66} roughness={0.23} emissive="#293f6f" emissiveIntensity={0.24} />
        </Torus>

        <RoundedBox args={[0.72, 0.08, 0.42]} radius={0.05} smoothness={4} position={[-0.86, 0.05, 0.28]} rotation={[0.15, -0.55, 0.16]}>
          <meshStandardMaterial color="#f4f7fe" metalness={0.45} roughness={0.25} emissive="#d9e3f6" emissiveIntensity={0.14} />
        </RoundedBox>

        <RoundedBox args={[0.72, 0.08, 0.42]} radius={0.05} smoothness={4} position={[-0.76, -0.06, -0.36]} rotation={[-0.12, -0.25, -0.08]}>
          <meshStandardMaterial color="#f4f7fe" metalness={0.45} roughness={0.25} emissive="#d9e3f6" emissiveIntensity={0.14} />
        </RoundedBox>
      </Float>
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0.2, 3.2], fov: 42 }}
        style={{ background: 'transparent' }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.58} color="#f6f9ff" />
        <directionalLight position={[3.8, 2.8, 3]} intensity={1.06} color="#f0f6ff" />
        <pointLight position={[-2.5, 0.2, 2.5]} intensity={0.42} color="#c7d7f2" />
        <pointLight position={[2.5, 1.2, 2]} intensity={0.46} color="#ffe2ea" />
        <SkinDetectionRig />
        <ScanParticles />
        <OrbitControls
          enablePan={false}
          minDistance={2.5}
          maxDistance={4.2}
          minPolarAngle={Math.PI / 3.2}
          maxPolarAngle={Math.PI / 1.7}
          autoRotate
          autoRotateSpeed={0.8}
        />
      </Canvas>
    </div>
  );
}
