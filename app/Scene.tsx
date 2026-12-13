import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef, useState } from "react";
import type { Mesh } from "three";
import { useReducedMotion } from "motion/react";
function Knot({ wire, spin }: { wire: boolean; spin: boolean }) {
  const ref = useRef<Mesh>(null);
  useFrame((_, dt) => {
    if (spin) ref.current!.rotation.y += dt * 0.32;
  });
  return (
    <mesh ref={ref}>
      <torusKnotGeometry args={[1, 0.31, 160, 18]} />
      <meshStandardMaterial
        color="#ffae3d"
        wireframe={wire}
        roughness={0.23}
        metalness={0.6}
      />
    </mesh>
  );
}
export default function Scene() {
  const [wire, set] = useState(false),
    reduce = useReducedMotion(),
    [spin, toggle] = useState(!reduce);
  const [supported] = useState(
    () => !!document.createElement("canvas").getContext("webgl2"),
  );
  if (!supported)
    return (
      <p>WebGL 2 is unavailable. Try the sorting lab or request simulator.</p>
    );
  return (
    <>
      <p>Drag to orbit the torus knot. Pinch or scroll to zoom.</p>
      <div style={{ height: 320 }} data-lenis-prevent>
        <Canvas
          frameloop={spin ? "always" : "demand"}
          fallback={<p>WebGL unavailable. Try the sorting lab.</p>}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 4.5] }}
        >
          <ambientLight intensity={1.4} />
          <pointLight position={[2, 4, 3]} intensity={85} />
          <directionalLight position={[-3, -2, 0]} intensity={3} />
          <Knot wire={wire} spin={spin} />
          <OrbitControls minDistance={3} maxDistance={8} />
        </Canvas>
      </div>
      <div className="tabs">
        <button aria-pressed={wire} onClick={() => set(!wire)}>
          Wireframe
        </button>
        <button onClick={() => toggle(!spin)}>
          {spin ? "Pause" : "Rotate"}
        </button>
      </div>
    </>
  );
}
