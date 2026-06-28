import React, { useRef, useMemo } from 'react';
import { Canvas, useLoader, useFrame } from '@react-three/fiber';
import { TextureLoader, Quaternion, Euler } from 'three';

// BoxGeometry material order: +X, -X, +Y, -Y, +Z, -Z
const FACE_ROTATIONS = {
  1: new Euler(0, -Math.PI / 2, 0),  // +X face → rotate -90° around Y
  2: new Euler(0,  Math.PI / 2, 0),  // -X face → rotate +90° around Y
  3: new Euler( Math.PI / 2, 0, 0),  // +Y face → rotate +90° around X
  4: new Euler(-Math.PI / 2, 0, 0),  // -Y face → rotate -90° around X
  5: new Euler(0, 0, 0),             // +Z face → already facing camera
  6: new Euler(0, Math.PI, 0),       // -Z face → rotate 180° around Y
};

function DiceMesh({ value }) {
  const meshRef = useRef();

  const targetQuat = useMemo(() => {
    return new Quaternion().setFromEuler(FACE_ROTATIONS[value] ?? new Euler());
  }, [value]);

  const textures = useLoader(TextureLoader, [
    '/textures/dice1.png',
    '/textures/dice2.png',
    '/textures/dice3.png',
    '/textures/dice4.png',
    '/textures/dice5.png',
    '/textures/dice6.png',
  ]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const speed = 5;
    meshRef.current.quaternion.slerp(targetQuat, 1 - Math.exp(-speed * delta));
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2, 2, 2]} />
      {textures.map((texture, i) => (
        <meshStandardMaterial key={i} attach={`material-${i}`} map={texture} />
      ))}
    </mesh>
  );
}

function Dice({ value }) {
  return (
    <div className="dice-canvas">
      <Canvas camera={{ position: [3, 3, 3], fov: 50 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <DiceMesh value={value} />
      </Canvas>
    </div>
  );
}

export default Dice;
