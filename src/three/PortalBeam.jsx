import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createGlowSpriteTexture } from './proceduralTextures';

const BEAM_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const BEAM_FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewPos);
    float edgeFade = pow(abs(dot(N, V)), 2.2);
    float verticalFade = smoothstep(0.0, 0.08, vUv.y) * pow(1.0 - vUv.y, 1.55);
    float alpha = edgeFade * verticalFade * uOpacity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

export function PortalBeam({
  position = [1.85, -1.92, 1.48],
  ringCount = 4,
  beamParticleCount = 700,
  showBeam = true,
  accentHex = '#00E5FF',
}) {
  const ringsRef = useRef([]);
  const particlesRef = useRef(null);

  const particleSprite = useMemo(
    () => createGlowSpriteTexture(32, 'rgba(255,255,255,1)', 'rgba(0,229,255,0.85)'),
    []
  );

  const outerBeamUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color('#00E5FF') },
      uOpacity: { value: 0.42 },
    }),
    []
  );

  const innerBeamUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color('#E0F2FE') },
      uOpacity: { value: 0.68 },
    }),
    []
  );

  const { particleGeo, particleSpeeds, particleHeights } = useMemo(() => {
    const count = Math.max(0, beamParticleCount);
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const heights = new Float32Array(count);

    const cCyan = new THREE.Color('#00E5FF');
    const cWhite = new THREE.Color('#F0F9FF');
    const cBlue = new THREE.Color('#38BDF8');

    for (let i = 0; i < count; i += 1) {
      const angle = (i * 2.39996) % (Math.PI * 2);
      const rNorm = ((i * 37) % 100) / 100;
      const radius = 0.018 + Math.pow(rNorm, 1.6) * 0.34;
      const y = ((i * 19) % 370) / 100;

      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(angle) * radius;

      heights[i] = y;
      speeds[i] = 0.8 + ((i * 13) % 100) / 65;

      const c = i % 4 === 0 ? cWhite : i % 3 === 0 ? cBlue : cCyan;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    return { particleGeo: geo, particleSpeeds: speeds, particleHeights: heights };
  }, [beamParticleCount]);

  useEffect(() => {
    return () => {
      particleSprite.dispose();
      particleGeo.dispose();
    };
  }, [particleSprite, particleGeo]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);

    ringsRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const pulse = 1 + Math.sin(t * 1.6 - idx * 0.65) * 0.032;
      mesh.scale.set(pulse, pulse, 1);
      mesh.rotation.z = t * (idx % 2 === 0 ? 0.16 : -0.12);
    });

    outerBeamUniforms.uOpacity.value = 0.4 + Math.sin(t * 2.1) * 0.06;
    innerBeamUniforms.uOpacity.value = 0.65 + Math.sin(t * 2.6) * 0.08;

    if (particlesRef.current && beamParticleCount > 0) {
      const posAttr = particleGeo.attributes.position;
      for (let i = 0; i < beamParticleCount; i += 1) {
        let y = particleHeights[i] - particleSpeeds[i] * dt;
        if (y < 0) y += 3.7;
        particleHeights[i] = y;
        posAttr.array[i * 3 + 1] = y;
      }
      posAttr.needsUpdate = true;
    }
  });

  const ringRadii = useMemo(
    () => [0.46, 0.86, 1.28, 1.72].slice(0, ringCount),
    [ringCount]
  );

  return (
    <group position={position}>
      {/* Central portal bright core */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <circleGeometry args={[0.36, 48]} />
        <meshBasicMaterial
          color="#67E8F9"
          transparent
          opacity={0.78}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Concentric glowing rings on ground plane */}
      {ringRadii.map((radius, idx) => (
        <mesh
          key={radius}
          ref={(el) => {
            ringsRef.current[idx] = el;
          }}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.005 * (idx + 1), 0]}
        >
          <ringGeometry args={[radius - 0.035, radius, 72]} />
          <meshBasicMaterial
            color={idx === 0 ? '#E0F2FE' : accentHex}
            transparent
            opacity={0.82 - idx * 0.14}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {/* Soft shader-faded vertical light beam + falling digital data particles */}
      {showBeam ? (
        <group>
          <mesh position={[0, 1.85, 0]}>
            <cylinderGeometry args={[0.16, 0.3, 3.7, 24, 1, true]} />
            <shaderMaterial
              vertexShader={BEAM_VERTEX}
              fragmentShader={BEAM_FRAGMENT}
              uniforms={outerBeamUniforms}
              transparent
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              side={THREE.DoubleSide}
            />
          </mesh>

          <mesh position={[0, 1.85, 0]}>
            <cylinderGeometry args={[0.04, 0.09, 3.7, 16, 1, true]} />
            <shaderMaterial
              vertexShader={BEAM_VERTEX}
              fragmentShader={BEAM_FRAGMENT}
              uniforms={innerBeamUniforms}
              transparent
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              side={THREE.DoubleSide}
            />
          </mesh>

          {beamParticleCount > 0 ? (
            <points ref={particlesRef} geometry={particleGeo} frustumCulled={false}>
              <pointsMaterial
                size={0.072}
                map={particleSprite}
                vertexColors
                transparent
                opacity={0.95}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                sizeAttenuation
              />
            </points>
          ) : null}
        </group>
      ) : null}
    </group>
  );
}
