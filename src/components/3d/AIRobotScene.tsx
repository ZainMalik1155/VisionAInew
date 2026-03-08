import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

const Particles = () => {
  const count = 200;
  const mesh = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  useFrame((_, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.05;
      mesh.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#4d8bff" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
};

const RobotHead = () => {
  const headRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame(() => {
    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, pointer.x * 0.3, 0.05);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -pointer.y * 0.15, 0.05);
    }
  });

  return (
    <group ref={headRef}>
      {/* Head */}
      <mesh position={[0, 0.9, 0]}>
        <boxGeometry args={[0.8, 0.7, 0.7]} />
        <meshStandardMaterial color="#1a2a4a" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Visor */}
      <mesh position={[0, 0.95, 0.36]}>
        <boxGeometry args={[0.6, 0.2, 0.05]} />
        <meshStandardMaterial color="#4d8bff" emissive="#4d8bff" emissiveIntensity={2} />
      </mesh>
      {/* Eye left */}
      <mesh position={[-0.15, 0.95, 0.37]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={3} />
      </mesh>
      {/* Eye right */}
      <mesh position={[0.15, 0.95, 0.37]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={3} />
      </mesh>
      {/* Antenna */}
      <mesh position={[0, 1.35, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.2]} />
        <meshStandardMaterial color="#4d8bff" />
      </mesh>
      <mesh position={[0, 1.48, 0]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color="#4d8bff" emissive="#4d8bff" emissiveIntensity={2} />
      </mesh>
    </group>
  );
};

const RobotBody = () => {
  const bodyRef = useRef<THREE.Group>(null);
  const armLeftRef = useRef<THREE.Group>(null);
  const armRightRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (armLeftRef.current) {
      armLeftRef.current.rotation.x = Math.sin(t * 1.5) * 0.1;
    }
    if (armRightRef.current) {
      armRightRef.current.rotation.x = Math.sin(t * 1.5 + Math.PI) * 0.1;
    }
  });

  return (
    <group ref={bodyRef}>
      {/* Torso */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[0.9, 0.9, 0.5]} />
        <meshStandardMaterial color="#162040" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Chest glow */}
      <mesh position={[0, 0.2, 0.26]}>
        <circleGeometry args={[0.12, 32]} />
        <meshStandardMaterial color="#4d8bff" emissive="#4d8bff" emissiveIntensity={3} />
      </mesh>
      {/* Chest lines */}
      {[-0.15, 0, 0.15].map((y, i) => (
        <mesh key={i} position={[0, y - 0.05, 0.26]}>
          <boxGeometry args={[0.5, 0.015, 0.01]} />
          <meshStandardMaterial color="#4d8bff" emissive="#4d8bff" emissiveIntensity={1} transparent opacity={0.5} />
        </mesh>
      ))}
      {/* Neck */}
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.1, 0.15, 0.15]} />
        <meshStandardMaterial color="#1a2a4a" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Left arm */}
      <group ref={armLeftRef} position={[-0.6, 0.2, 0]}>
        <mesh>
          <boxGeometry args={[0.15, 0.7, 0.2]} />
          <meshStandardMaterial color="#1a2a4a" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.35, 0]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#4d8bff" emissive="#4d8bff" emissiveIntensity={1} />
        </mesh>
      </group>
      {/* Right arm */}
      <group ref={armRightRef} position={[0.6, 0.2, 0]}>
        <mesh>
          <boxGeometry args={[0.15, 0.7, 0.2]} />
          <meshStandardMaterial color="#1a2a4a" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.35, 0]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#4d8bff" emissive="#4d8bff" emissiveIntensity={1} />
        </mesh>
      </group>
      {/* Lower body */}
      <mesh position={[0, -0.5, 0]}>
        <boxGeometry args={[0.7, 0.3, 0.4]} />
        <meshStandardMaterial color="#162040" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
};

const GlowOrb = () => {
  return (
    <Float speed={2} rotationIntensity={0} floatIntensity={1}>
      <mesh position={[2.5, 1, -2]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <MeshDistortMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={0.5} transparent opacity={0.3} distort={0.4} speed={2} />
      </mesh>
      <mesh position={[-2.5, -1, -2]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <MeshDistortMaterial color="#4d8bff" emissive="#4d8bff" emissiveIntensity={0.5} transparent opacity={0.3} distort={0.4} speed={3} />
      </mesh>
    </Float>
  );
};

const AIRobotScene = () => {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0.5, 4], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />
        <pointLight position={[-3, 2, 2]} intensity={1} color="#4d8bff" />
        <pointLight position={[3, -1, 2]} intensity={0.5} color="#7c3aed" />
        <spotLight position={[0, 5, 3]} angle={0.3} penumbra={1} intensity={0.5} color="#00e5ff" />
        
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
          <group>
            <RobotHead />
            <RobotBody />
            {/* Scan effect ring */}
            <mesh position={[0, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.8, 0.82, 64]} />
              <meshStandardMaterial color="#4d8bff" emissive="#4d8bff" emissiveIntensity={1} transparent opacity={0.3} side={THREE.DoubleSide} />
            </mesh>
          </group>
        </Float>

        <Particles />
        <GlowOrb />
      </Canvas>
    </div>
  );
};

export default AIRobotScene;
