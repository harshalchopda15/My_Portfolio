import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, useState, useEffect } from "react";
import * as THREE from "three";

function Particles({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const ref = useRef<THREE.Points>(null!);
  const lineRef = useRef<THREE.LineSegments>(null!);
  const count = 90;

  const { positions, velocities } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
      velocities[i * 3] = (Math.random() - 0.5) * 0.004;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.004;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.002;
    }
    return { positions, velocities };
  }, []);

  const lineGeom = useMemo(() => new THREE.BufferGeometry(), []);
  const linePositions = useMemo(() => new Float32Array(count * count * 6), []);

  useFrame(() => {
    const pts = ref.current;
    if (!pts) return;
    const pos = pts.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      pos[i * 3] += velocities[i * 3];
      pos[i * 3 + 1] += velocities[i * 3 + 1];
      pos[i * 3 + 2] += velocities[i * 3 + 2];
      if (Math.abs(pos[i * 3]) > 7) velocities[i * 3] *= -1;
      if (Math.abs(pos[i * 3 + 1]) > 4) velocities[i * 3 + 1] *= -1;
      if (Math.abs(pos[i * 3 + 2]) > 2) velocities[i * 3 + 2] *= -1;
    }
    pts.geometry.attributes.position.needsUpdate = true;
    pts.rotation.y = mouse.current.x * 0.15;
    pts.rotation.x = mouse.current.y * 0.1;

    // build connecting lines
    let vIdx = 0;
    const maxDist = 1.6;
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = pos[i * 3] - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < maxDist * maxDist) {
          linePositions[vIdx++] = pos[i * 3];
          linePositions[vIdx++] = pos[i * 3 + 1];
          linePositions[vIdx++] = pos[i * 3 + 2];
          linePositions[vIdx++] = pos[j * 3];
          linePositions[vIdx++] = pos[j * 3 + 1];
          linePositions[vIdx++] = pos[j * 3 + 2];
        }
      }
    }
    lineGeom.setAttribute(
      "position",
      new THREE.BufferAttribute(linePositions.slice(0, vIdx), 3),
    );
    lineGeom.attributes.position.needsUpdate = true;
    if (lineRef.current) {
      lineRef.current.rotation.copy(pts.rotation);
    }
  });

  return (
    <>
      <points ref={ref}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
            count={count}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.06} color="#60a5fa" transparent opacity={0.9} />
      </points>
      <lineSegments ref={lineRef} geometry={lineGeom}>
        <lineBasicMaterial color="#3b82f6" transparent opacity={0.25} />
      </lineSegments>
    </>
  );
}

export function ParticleNetwork() {
  const mouse = useRef({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    const handler = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  if (!ready) return null;

  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.8]}
    >
      <Particles mouse={mouse} />
    </Canvas>
  );
}
