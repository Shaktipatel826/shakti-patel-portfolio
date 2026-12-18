import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ORB_RIM_VERTEX = /* glsl */ `
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vN = normalize(mat3(modelMatrix) * normal);
    vV = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const ORB_RIM_FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  uniform float uGlow;
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    float fresnel = pow(1.0 - max(dot(normalize(vN), normalize(vV)), 0.0), 2.8);
    gl_FragColor = vec4(uColor, clamp(fresnel * uGlow, 0.0, 0.95));
  }
`;

function InteractiveContactOrb() {
  const groupRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const rippleRef = useRef(null);

  const stateRef = useRef({
    hovered: false,
    dragging: false,
    lastPos: { x: 0, y: 0 },
    velX: 0,
    velY: 0,
    dragDist: 0,
    ripple: 1,
    pulse: 0,
  });

  const uniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color('#00E5FF') },
      uGlow: { value: 1.05 },
    }),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const st = stateRef.current;

    uniforms.uGlow.value = THREE.MathUtils.lerp(
      uniforms.uGlow.value,
      st.hovered ? 1.45 : 1.05 + st.pulse * 0.4,
      dt * 7
    );
    st.pulse = Math.max(0, st.pulse - dt * 2.2);

    if (groupRef.current) {
      const targetScale = (st.hovered ? 1.06 : 1) * (1 + st.pulse * 0.05);
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, dt * 8)
      );

      if (!st.dragging) {
        groupRef.current.rotation.y += (0.25 + st.velY) * dt;
        groupRef.current.rotation.x += st.velX * dt;
        st.velX *= Math.pow(0.06, dt);
        st.velY *= Math.pow(0.06, dt);
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          0.18,
          dt * 2.5
        );
      }
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z = state.clock.elapsedTime * 0.3;
    if (ring2Ref.current) ring2Ref.current.rotation.z = -state.clock.elapsedTime * 0.22;

    if (rippleRef.current) {
      if (st.ripple < 1) {
        st.ripple = Math.min(1, st.ripple + dt * 1.6);
        rippleRef.current.scale.setScalar(1 + st.ripple * 0.85);
        rippleRef.current.material.opacity = (1 - st.ripple) * 0.7;
        rippleRef.current.visible = true;
      } else {
        rippleRef.current.visible = false;
      }
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={() => {
        stateRef.current.hovered = true;
        document.body.style.cursor = 'grab';
      }}
      onPointerOut={() => {
        stateRef.current.hovered = false;
        stateRef.current.dragging = false;
        document.body.style.cursor = 'auto';
      }}
      onPointerDown={(e) => {
        e.target.setPointerCapture?.(e.pointerId);
        stateRef.current.dragging = true;
        stateRef.current.dragDist = 0;
        stateRef.current.lastPos = { x: e.clientX, y: e.clientY };
      }}
      onPointerMove={(e) => {
        if (!stateRef.current.dragging || !groupRef.current) return;
        const dx = e.clientX - stateRef.current.lastPos.x;
        const dy = e.clientY - stateRef.current.lastPos.y;
        stateRef.current.dragDist += Math.hypot(dx, dy);
        groupRef.current.rotation.y += dx * 0.01;
        groupRef.current.rotation.x += dy * 0.008;
        stateRef.current.velY = dx * 0.08;
        stateRef.current.velX = dy * 0.06;
        stateRef.current.lastPos = { x: e.clientX, y: e.clientY };
      }}
      onPointerUp={(e) => {
        if (!stateRef.current.dragging) return;
        stateRef.current.dragging = false;
        e.target.releasePointerCapture?.(e.pointerId);
        if (stateRef.current.dragDist < 8) {
          stateRef.current.pulse = 1;
          stateRef.current.ripple = 0;
        }
      }}
    >
      {/* Core dark orb */}
      <mesh>
        <sphereGeometry args={[1.05, 36, 36]} />
        <meshStandardMaterial
          color="#040C22"
          emissive="#07214D"
          emissiveIntensity={0.55}
          roughness={0.4}
          metalness={0.28}
        />
      </mesh>

      {/* Fresnel cyan rim */}
      <mesh>
        <sphereGeometry args={[1.09, 36, 36]} />
        <shaderMaterial
          vertexShader={ORB_RIM_VERTEX}
          fragmentShader={ORB_RIM_FRAGMENT}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Glass outer shell */}
      <mesh>
        <sphereGeometry args={[1.15, 32, 32]} />
        <meshPhysicalMaterial
          color="#38BDF8"
          transparent
          opacity={0.16}
          roughness={0.08}
          clearcoat={1}
          ior={1.4}
          depthWrite={false}
        />
      </mesh>

      {/* Tilted signal rings */}
      <mesh ref={ring1Ref} rotation={[1.1, 0.25, 0]}>
        <torusGeometry args={[1.42, 0.012, 12, 72]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.55} />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-0.95, 0.35, 0]}>
        <torusGeometry args={[1.65, 0.01, 12, 72]} />
        <meshBasicMaterial color="#8B5CF6" transparent opacity={0.42} />
      </mesh>

      {/* Click ripple */}
      <mesh ref={rippleRef} visible={false} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.18, 1.26, 48]} />
        <meshBasicMaterial
          color="#00E5FF"
          transparent
          opacity={0.7}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

export default function ContactOrbCanvas({ dprCap = 1.5, isActive = true, reducedMotion = false }) {
  const [hovered] = useState(false);
  void hovered;

  return (
    <Canvas
      dpr={[1, dprCap]}
      camera={{ position: [0, 0, 4.4], fov: 42 }}
      frameloop={isActive && !reducedMotion ? 'always' : 'demand'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full touch-pan-y"
    >
      <ambientLight intensity={0.45} color="#1E3A8A" />
      <directionalLight position={[-4, 4, 3]} intensity={2.2} color="#E0F2FE" />
      <pointLight position={[2, -2, 2]} intensity={1.2} color="#00E5FF" />
      <InteractiveContactOrb />
    </Canvas>
  );
}
