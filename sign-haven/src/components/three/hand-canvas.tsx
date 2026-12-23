import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber/native";
import type { Mesh } from "three";

function SpinningCube() {
  const ref = useRef<Mesh>(null);
  // useFrame runs every frame; delta = seconds since the last frame
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta;
    ref.current.rotation.y += delta;
  });
  return (
    <mesh ref={ref}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#208AEF" />
    </mesh>
  );
}

export function HandCanvas() {
  return (
    <Canvas>
      <ambientLight />
      <pointLight position={[10, 10, 10]} />
      <SpinningCube />
    </Canvas>
  );
}