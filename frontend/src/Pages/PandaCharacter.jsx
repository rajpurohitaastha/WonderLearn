
import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

function PandaModel({ expression = "happy", speaking = false }) {
  const pandaRef = useRef();
  const headRef = useRef();
  const mouthRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    // Gentle body movement
    if (pandaRef.current) {
      pandaRef.current.position.y = Math.sin(time * 2) * 0.06;
      pandaRef.current.rotation.y = Math.sin(time * 0.7) * 0.12;
    }

    // Head movement
    if (headRef.current) {
      headRef.current.rotation.z = speaking
        ? Math.sin(time * 2) * 0.08
        : Math.sin(time) * 0.025;
    }

    // Mouth movement while speaking
    if (mouthRef.current) {
      const movement = speaking
        ? 0.15 + Math.abs(Math.sin(time * 12)) * 0.8
        : expression === "surprised"
        ? 1.2
        : expression === "laughing"
        ? 0.9
        : 0.25;

      mouthRef.current.scale.y = movement;
    }

    // Eye blinking
    const blink = Math.sin(time * 2.5) > 0.985 ? 0.08 : 1;

    if (leftEyeRef.current) {
      leftEyeRef.current.scale.y =
        expression === "sleepy" ? 0.2 : blink;
    }

    if (rightEyeRef.current) {
      rightEyeRef.current.scale.y =
        expression === "sleepy" ? 0.2 : blink;
    }

    // Hand gestures while speaking
    if (leftArmRef.current && rightArmRef.current) {
      if (speaking) {
        leftArmRef.current.rotation.z =
          0.5 + Math.sin(time * 4) * 0.25;

        rightArmRef.current.rotation.z =
          -0.5 - Math.sin(time * 4 + 1) * 0.25;
      } else {
        leftArmRef.current.rotation.z =
          0.1 + Math.sin(time * 1.5) * 0.04;

        rightArmRef.current.rotation.z =
          -0.1 - Math.sin(time * 1.5) * 0.04;
      }
    }
  });

  return (
    <group ref={pandaRef} position={[0, -0.3, 0]}>

      {/* Body */}
      <mesh position={[0, -0.65, 0]}>
        <sphereGeometry args={[0.72, 32, 32]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Belly */}
      <mesh position={[0, -0.65, 0.55]}>
        <sphereGeometry args={[0.48, 32, 32]} />
        <meshStandardMaterial color="#f2f2f2" />
      </mesh>

      {/* Left Arm */}
      <group ref={leftArmRef} position={[-0.65, -0.35, 0]}>
        <mesh position={[-0.08, -0.18, 0]}>
          <sphereGeometry args={[0.23, 32, 32]} />
          <meshStandardMaterial color="#171717" />
        </mesh>
      </group>

      {/* Right Arm */}
      <group ref={rightArmRef} position={[0.65, -0.35, 0]}>
        <mesh position={[0.08, -0.18, 0]}>
          <sphereGeometry args={[0.23, 32, 32]} />
          <meshStandardMaterial color="#171717" />
        </mesh>
      </group>

      {/* Head */}
      <group ref={headRef} position={[0, 0.55, 0]}>

        <mesh>
          <sphereGeometry args={[0.85, 48, 48]} />
          <meshStandardMaterial color="#ffffff" roughness={0.7} />
        </mesh>

        {/* Left Ear */}
        <mesh position={[-0.65, 0.63, 0]}>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshStandardMaterial color="#171717" />
        </mesh>

        {/* Right Ear */}
        <mesh position={[0.65, 0.63, 0]}>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshStandardMaterial color="#171717" />
        </mesh>

        {/* Left Eye Patch */}
        <mesh position={[-0.34, 0.10, 0.72]} rotation={[0, 0, 0.3]}>
          <sphereGeometry args={[0.24, 32, 32]} />
          <meshStandardMaterial color="#171717" />
        </mesh>

        {/* Right Eye Patch */}
        <mesh position={[0.34, 0.10, 0.72]} rotation={[0, 0, -0.3]}>
          <sphereGeometry args={[0.24, 32, 32]} />
          <meshStandardMaterial color="#171717" />
        </mesh>

        {/* Left Eye */}
        <mesh ref={leftEyeRef} position={[-0.34, 0.10, 0.91]}>
          <sphereGeometry args={[0.085, 24, 24]} />
          <meshBasicMaterial color="white" />
        </mesh>

        {/* Right Eye */}
        <mesh ref={rightEyeRef} position={[0.34, 0.10, 0.91]}>
          <sphereGeometry args={[0.085, 24, 24]} />
          <meshBasicMaterial color="white" />
        </mesh>

        {/* Nose */}
        <mesh position={[0, -0.17, 0.94]}>
          <sphereGeometry args={[0.105, 24, 24]} />
          <meshStandardMaterial color="#171717" />
        </mesh>

        {/* Mouth */}
        <mesh ref={mouthRef} position={[0, -0.37, 0.94]}>
          <sphereGeometry args={[0.13, 24, 24]} />
          <meshBasicMaterial color="#7f1d1d" />
        </mesh>

        {/* Cheeks */}
        <mesh position={[-0.55, -0.27, 0.68]}>
          <sphereGeometry args={[0.13, 24, 24]} />
          <meshBasicMaterial color="#ffb6c1" />
        </mesh>

        <mesh position={[0.55, -0.27, 0.68]}>
          <sphereGeometry args={[0.13, 24, 24]} />
          <meshBasicMaterial color="#ffb6c1" />
        </mesh>

      </group>
    </group>
  );
}

export default function PandaCharacter({
  expression = "happy",
  speaking = false,
}) {
  return (
    <div className="w-full h-[350px]">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
        <ambientLight intensity={1.5} />

        <directionalLight
          position={[3, 5, 5]}
          intensity={2}
        />

        <PandaModel
          expression={expression}
          speaking={speaking}
        />
      </Canvas>
    </div>
  );
}
