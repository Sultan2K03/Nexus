import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/* ────────────────────────────────────────────── */
/*  Interactive 3D Globe — mouse + scroll driven  */
/* ────────────────────────────────────────────── */

interface GlobeProps {
  scrollRef: React.MutableRefObject<number>;
}

function Scene({ scrollRef }: GlobeProps) {
  const group = useRef<THREE.Group>(null);
  const dots = useRef<THREE.Points>(null);
  const { mouse } = useThree();

  // Famous logistics hub coordinates (lat, lng) for landmark dots
  const hubs = useMemo(
    () => [
      { name: "Shanghai", lat: 31.2, lng: 121.5 },
      { name: "Singapore", lat: 1.35, lng: 103.8 },
      { name: "Rotterdam", lat: 51.9, lng: 4.5 },
      { name: "Dubai", lat: 25.2, lng: 55.3 },
      { name: "Los Angeles", lat: 33.7, lng: -118.2 },
      { name: "Hamburg", lat: 53.5, lng: 9.9 },
      { name: "New York", lat: 40.7, lng: -74.0 },
      { name: "Mumbai", lat: 19.1, lng: 72.9 },
      { name: "Santos", lat: -23.9, lng: -46.3 },
      { name: "Sydney", lat: -33.9, lng: 151.2 },
      { name: "Tokyo", lat: 35.7, lng: 139.7 },
      { name: "Cape Town", lat: -33.9, lng: 18.4 },
    ],
    []
  );

  const radius = 1.6;

  // Build great-circle arcs between random pairs of hubs
  const arcs = useMemo(() => {
    const data: { curve: THREE.CatmullRomCurve3 }[] = [];
    for (let i = 0; i < 18; i++) {
      const a = hubs[Math.floor(Math.random() * hubs.length)];
      let b = hubs[Math.floor(Math.random() * hubs.length)];
      while (b === a) b = hubs[Math.floor(Math.random() * hubs.length)];
      const va = latLngToVec3(a.lat, a.lng, radius);
      const vb = latLngToVec3(b.lat, b.lng, radius);
      const mid = va.clone().add(vb).multiplyScalar(0.5).normalize().multiplyScalar(radius * 1.55);
      data.push({ curve: new THREE.CatmullRomCurve3([va, mid, vb]) });
    }
    return data;
  }, [hubs]);

  // Sphere surface dots (continent silhouette feel)
  const surfacePositions = useMemo(() => {
    const arr = new Float32Array(1200 * 3);
    for (let i = 0; i < 1200; i++) {
      const p = randomPointOnSphere(radius * 1.005);
      arr[i * 3] = p.x;
      arr[i * 3 + 1] = p.y;
      arr[i * 3 + 2] = p.z;
    }
    return arr;
  }, []);

  // Hub dot positions
  const hubPositions = useMemo(
    () => hubs.map((h) => latLngToVec3(h.lat, h.lng, radius * 1.01)),
    [hubs]
  );

  useFrame((_, delta) => {
    if (!group.current) return;
    const scroll = scrollRef.current;
    // continuous slow spin + scroll tilt + mouse parallax
    group.current.rotation.y += delta * 0.18;
    const targetX = mouse.y * 0.4 + scroll * 0.6;
    const targetZ = mouse.x * 0.15;
    group.current.rotation.x += (targetX - group.current.rotation.x) * 0.06;
    group.current.rotation.z += (targetZ - group.current.rotation.z) * 0.06;

    if (dots.current) {
      const m = dots.current.material as THREE.PointsMaterial;
      m.opacity = 0.55 + Math.sin(performance.now() * 0.002) * 0.2;
    }
  });

  return (
    <group ref={group}>
      {/* Inner solid sphere — keeps backside arcs hidden */}
      <mesh>
        <sphereGeometry args={[radius * 0.99, 64, 64]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.5} metalness={0.3} />
      </mesh>
      {/* Wireframe shell */}
      <mesh>
        <sphereGeometry args={[radius, 48, 48]} />
        <meshBasicMaterial color="#dc2626" wireframe transparent opacity={0.18} />
      </mesh>
      {/* Surface dot field */}
      <points ref={dots}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[surfacePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.018} color="#ffffff" transparent opacity={0.6} sizeAttenuation />
      </points>

      {/* Hub markers (pulsing red dots) */}
      {hubPositions.map((p, i) => (
        <HubDot key={i} position={p} delay={i * 0.2} />
      ))}

      {/* Animated route arcs */}
      {arcs.map((a, i) => (
        <ArcLine key={i} curve={a.curve} delay={i * 0.18} />
      ))}
    </group>
  );
}

function HubDot({ position, delay }: { position: THREE.Vector3; delay: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(() => {
    if (!ref.current) return;
    const t = (performance.now() * 0.002 + delay) % 1;
    const s = 1 + Math.sin(t * Math.PI * 2) * 0.4;
    ref.current.scale.setScalar(s);
  });
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.025, 12, 12]} />
      <meshBasicMaterial color="#ff3838" />
    </mesh>
  );
}

function ArcLine({ curve, delay }: { curve: THREE.CatmullRomCurve3; delay: number }) {
  const ref = useRef<THREE.Line>(null);
  const points = useMemo(() => curve.getPoints(80), [curve]);
  const geom = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points]);

  useFrame(() => {
    if (!ref.current) return;
    const mat = ref.current.material as THREE.LineBasicMaterial;
    const t = (performance.now() * 0.0006 + delay) % 1;
    mat.opacity = 0.25 + Math.abs(Math.sin(t * Math.PI * 2)) * 0.55;
  });

  return (
    // @ts-expect-error r3f intrinsic line element typing
    (<line ref={ref} geometry={geom}>
      <lineBasicMaterial color="#ff3838" transparent opacity={0.5} />
    </line>)
  );
}

function latLngToVec3(lat: number, lng: number, r: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
     r * Math.cos(phi),
     r * Math.sin(phi) * Math.sin(theta)
  );
}

function randomPointOnSphere(r: number) {
  const u = Math.random();
  const v = Math.random();
  const theta = 2 * Math.PI * u;
  const phi = Math.acos(2 * v - 1);
  return new THREE.Vector3(
    r * Math.sin(phi) * Math.cos(theta),
    r * Math.sin(phi) * Math.sin(theta),
    r * Math.cos(phi),
  );
}

export function Globe3D({ scrollRef }: GlobeProps) {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 4, 5]} intensity={1.1} color="#ff5050" />
      <directionalLight position={[-4, -2, -4]} intensity={0.4} color="#ffffff" />
      <pointLight position={[0, 0, 4]} intensity={2.4} color="#ff2a2a" />
      <Scene scrollRef={scrollRef} />
    </Canvas>
  );
}
