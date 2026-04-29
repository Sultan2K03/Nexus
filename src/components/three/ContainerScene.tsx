import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function Container({ position, rotationSpeed, color, scrollRef }: {
  position: [number, number, number];
  rotationSpeed: number;
  color: string;
  scrollRef: React.MutableRefObject<number>;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * rotationSpeed;
    ref.current.position.y = position[1] + Math.sin(performance.now() * 0.001 + position[0]) * 0.15;
    ref.current.rotation.x = scrollRef.current * 0.3;
  });

  return (
    <group ref={ref} position={position}>
      {/* Main container body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.4, 1.1, 1.1]} />
        <meshStandardMaterial color={color} roughness={0.55} metalness={0.45} />
      </mesh>
      {/* Corrugation lines (simulated with thin boxes) */}
      {Array.from({ length: 10 }).map((_, i) => (
        <mesh key={i} position={[-1.1 + i * 0.24, 0, 0.56]}>
          <boxGeometry args={[0.02, 1.05, 0.02]} />
          <meshStandardMaterial color="#0a0a0a" roughness={0.6} metalness={0.7} />
        </mesh>
      ))}
      {/* Corner posts */}
      {[
        [-1.2, 0.55, 0.55], [1.2, 0.55, 0.55], [-1.2, -0.55, 0.55], [1.2, -0.55, 0.55],
        [-1.2, 0.55, -0.55], [1.2, 0.55, -0.55], [-1.2, -0.55, -0.55], [1.2, -0.55, -0.55],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <boxGeometry args={[0.08, 0.08, 0.08]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.3} />
        </mesh>
      ))}
      {/* Doors hint */}
      <mesh position={[1.21, 0, 0]}>
        <planeGeometry args={[1.05, 1.05]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.7} roughness={0.4} />
      </mesh>
    </group>
  );
}

export function ContainerScene({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  return (
    <Canvas shadows camera={{ position: [4, 3, 6], fov: 40 }} dpr={[1, 2]}>
      <ambientLight intensity={0.2} />
      <directionalLight
        position={[8, 10, 5]}
        intensity={1.5}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-3, 2, -3]} intensity={3} color="#ff2222" />
      <pointLight position={[3, -2, 3]} intensity={1.5} color="#ff5555" />

      <Container position={[-1.8, 0.6, 0]} rotationSpeed={0.2} color="#dc2626" scrollRef={scrollRef} />
      <Container position={[1.8, 0, 0.5]} rotationSpeed={-0.15} color="#1a1a1a" scrollRef={scrollRef} />
      <Container position={[0, -0.8, -1]} rotationSpeed={0.1} color="#7a1010" scrollRef={scrollRef} />

      {/* Floor reflection plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#050505" roughness={0.2} metalness={0.8} />
      </mesh>
    </Canvas>
  );
}
