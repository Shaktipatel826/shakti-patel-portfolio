import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createGlowSpriteTexture } from './proceduralTextures';

export function StarfieldBackdrop({ starCount = 900, enableParallax = true, showNebula = true }) {
  const groupRef = useRef(null);
  const pointerTarget = useRef({ x: 0, y: 0 });

  const starTexture = useMemo(
    () => createGlowSpriteTexture(48, 'rgba(255,255,255,1)', 'rgba(125,211,252,0.5)'),
    []
  );
  const nebulaTexture = useMemo(
    () => createGlowSpriteTexture(128, 'rgba(139,92,246,0.34)', 'rgba(37,99,235,0.22)'),
    []
  );
  const cyanNebulaTexture = useMemo(
    () => createGlowSpriteTexture(128, 'rgba(0,229,255,0.28)', 'rgba(59,130,246,0.16)'),
    []
  );

  const starGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);

    const palette = [
      new THREE.Color('#E0F2FE'),
      new THREE.Color('#38BDF8'),
      new THREE.Color('#60A5FA'),
      new THREE.Color('#A78BFA'),
    ];

    for (let i = 0; i < starCount; i += 1) {
      // Deterministic pseudo-random spread across deep space
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233 + 1.3) * 24634.6345;
      const s3 = Math.sin(i * 45.164 + 2.7) * 19534.1234;
      const rx = s1 - Math.floor(s1);
      const ry = s2 - Math.floor(s2);
      const rz = s3 - Math.floor(s3);

      positions[i * 3] = (rx - 0.5) * 26;
      positions[i * 3 + 1] = (ry - 0.5) * 16;
      positions[i * 3 + 2] = -2 - rz * 14;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geom;
  }, [starCount]);

  useEffect(() => {
    return () => {
      starGeometry.dispose();
      starTexture.dispose();
      nebulaTexture.dispose();
      cyanNebulaTexture.dispose();
    };
  }, [starGeometry, starTexture, nebulaTexture, cyanNebulaTexture]);

  useEffect(() => {
    if (!enableParallax) return undefined;
    const onPointerMove = (e) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      pointerTarget.current.x = nx * 0.35;
      pointerTarget.current.y = -ny * 0.22;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [enableParallax]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    if (enableParallax) {
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        -pointerTarget.current.x,
        Math.min(1, delta * 3.5)
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        -pointerTarget.current.y,
        Math.min(1, delta * 3.5)
      );
    }
    groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.04) * 0.015;
  });

  return (
    <group ref={groupRef}>
      <points geometry={starGeometry} frustumCulled={false}>
        <pointsMaterial
          size={0.09}
          map={starTexture}
          vertexColors
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      {showNebula ? (
        <>
          <sprite position={[-1.4, 2.2, -6.5]} scale={[9.5, 9.5, 1]}>
            <spriteMaterial
              map={nebulaTexture}
              transparent
              opacity={0.55}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </sprite>
          <sprite position={[2.2, 0.9, -5.8]} scale={[11.5, 11.5, 1]}>
            <spriteMaterial
              map={cyanNebulaTexture}
              transparent
              opacity={0.62}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </sprite>
        </>
      ) : null}
    </group>
  );
}
