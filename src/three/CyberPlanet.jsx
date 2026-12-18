import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createGlowSpriteTexture, createPlanetNetworkData } from './proceduralTextures';

const ATMOSPHERE_VERTEX = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const ATMOSPHERE_FRAGMENT = /* glsl */ `
  uniform vec3 uRimColor;
  uniform vec3 uHighlightColor;
  uniform vec3 uLightDir;
  uniform float uIntensity;

  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(vViewDir);
    float ndv = max(dot(N, V), 0.0);
    float rimWide = pow(1.0 - ndv, 3.2);
    float rimSharp = pow(1.0 - ndv, 7.5);
    float sunAlign = smoothstep(-0.2, 0.95, dot(N, normalize(uLightDir)));
    float hotArc = pow(sunAlign, 2.8);

    vec3 col = mix(uRimColor, uHighlightColor, hotArc * 0.88);
    float alpha = (rimWide * (0.35 + sunAlign * 0.85) + rimSharp * hotArc * 1.45) * uIntensity;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;

export function CyberPlanet({
  position = [1.62, 0.42, -0.1],
  scale = 1,
  accentHex = '#00E5FF',
  networkLevel = 'full', // 'full' | 'half' | 'none'
  useTransmissionGlass = false,
  onBurstTrigger,
}) {
  const rootRef = useRef(null);
  const sphereGroupRef = useRef(null);
  const rippleRef = useRef(null);
  const burstRef = useRef(null);

  const interaction = useRef({
    hovered: false,
    dragging: false,
    lastPointerPos: { x: 0, y: 0 },
    dragDistance: 0,
    velX: 0,
    velY: 0,
    tiltX: 0,
    tiltY: 0,
    pulse: 0,
    rippleProgress: 1,
    burstProgress: 1,
  });

  const pointSprite = useMemo(
    () => createGlowSpriteTexture(48, 'rgba(255,255,255,1)', 'rgba(0,229,255,0.75)'),
    []
  );

  const networkData = useMemo(() => {
    if (networkLevel === 'none') return null;
    const nodeCount = networkLevel === 'full' ? 560 : 320;
    const maxEdgeDist = networkLevel === 'full' ? 0.36 : 0.4;
    const maxConn = networkLevel === 'full' ? 4 : 3;
    return createPlanetNetworkData(nodeCount, 1.705, maxEdgeDist, maxConn);
  }, [networkLevel]);

  const pointsGeo = useMemo(() => {
    if (!networkData) return null;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(networkData.pointPositions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(networkData.pointColors, 3));
    return geo;
  }, [networkData]);

  const linesGeo = useMemo(() => {
    if (!networkData) return null;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(networkData.linePositions, 3));
    return geo;
  }, [networkData]);

  const burstData = useMemo(() => {
    const count = 48;
    const dirs = new Float32Array(count * 3);
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      dirs[i * 3] = Math.sin(phi) * Math.cos(theta);
      dirs[i * 3 + 1] = Math.cos(phi);
      dirs[i * 3 + 2] = Math.sin(phi) * Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return { count, dirs, positions, geo };
  }, []);

  const rimUniforms = useMemo(
    () => ({
      uRimColor: { value: new THREE.Color('#00E5FF') },
      uHighlightColor: { value: new THREE.Color('#F0F9FF') },
      uLightDir: { value: new THREE.Vector3(-0.78, 0.68, 0.35) },
      uIntensity: { value: 1.12 },
    }),
    []
  );

  const targetAccent = useMemo(() => new THREE.Color(accentHex), [accentHex]);

  useEffect(() => {
    return () => {
      pointSprite.dispose();
      pointsGeo?.dispose();
      linesGeo?.dispose();
      burstData.geo.dispose();
    };
  }, [pointSprite, pointsGeo, linesGeo, burstData]);

  const triggerClickPulse = () => {
    interaction.current.pulse = 1;
    interaction.current.rippleProgress = 0;
    interaction.current.burstProgress = 0;
    onBurstTrigger?.();
  };

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const st = interaction.current;

    rimUniforms.uRimColor.value.lerp(targetAccent, dt * 3.0);
    const targetGlow = st.hovered ? 1.45 : 1.12;
    rimUniforms.uIntensity.value = THREE.MathUtils.lerp(
      rimUniforms.uIntensity.value,
      targetGlow + st.pulse * 0.45,
      dt * 6
    );
    st.pulse = Math.max(0, st.pulse - dt * 2.2);

    if (rootRef.current) {
      const targetScale = scale * (st.hovered ? 1.035 : 1.0) * (1 + st.pulse * 0.035);
      const nextScale = THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, dt * 7);
      rootRef.current.scale.setScalar(nextScale);
    }

    if (sphereGroupRef.current && !st.dragging) {
      sphereGroupRef.current.rotation.y += (0.08 + st.velY) * dt;
      sphereGroupRef.current.rotation.x += st.velX * dt;
      st.velX *= Math.pow(0.06, dt);
      st.velY *= Math.pow(0.06, dt);
      sphereGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        sphereGroupRef.current.rotation.x,
        st.tiltX * 0.14 + 0.12,
        dt * 2.4
      );
      sphereGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        sphereGroupRef.current.rotation.z,
        -st.tiltY * 0.08 - 0.18,
        dt * 2.4
      );
    }

    if (rippleRef.current) {
      if (st.rippleProgress < 1) {
        st.rippleProgress = Math.min(1, st.rippleProgress + dt * 1.45);
        const s = 1 + st.rippleProgress * 0.95;
        rippleRef.current.scale.setScalar(s);
        rippleRef.current.material.opacity = (1 - st.rippleProgress) * 0.65;
        rippleRef.current.visible = true;
      } else {
        rippleRef.current.visible = false;
      }
    }

    if (burstRef.current) {
      if (st.burstProgress < 1) {
        st.burstProgress = Math.min(1, st.burstProgress + dt * 1.6);
        const radius = 1.72 + st.burstProgress * 1.25;
        const posAttr = burstData.geo.attributes.position;
        for (let i = 0; i < burstData.count; i += 1) {
          posAttr.array[i * 3] = burstData.dirs[i * 3] * radius;
          posAttr.array[i * 3 + 1] = burstData.dirs[i * 3 + 1] * radius;
          posAttr.array[i * 3 + 2] = burstData.dirs[i * 3 + 2] * radius;
        }
        posAttr.needsUpdate = true;
        burstRef.current.material.opacity = (1 - st.burstProgress) * 0.95;
        burstRef.current.visible = true;
      } else {
        burstRef.current.visible = false;
      }
    }
  });

  const handlePointerDown = (e) => {
    e.stopPropagation();
    e.target.setPointerCapture?.(e.pointerId);
    const st = interaction.current;
    st.dragging = true;
    st.dragDistance = 0;
    st.lastPointerPos = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e) => {
    const st = interaction.current;
    if (e.uv) {
      st.tiltX = (e.uv.y - 0.5) * 2;
      st.tiltY = (e.uv.x - 0.5) * 2;
    }
    if (!st.dragging || !sphereGroupRef.current) return;
    const dx = e.clientX - st.lastPointerPos.x;
    const dy = e.clientY - st.lastPointerPos.y;
    st.dragDistance += Math.hypot(dx, dy);
    sphereGroupRef.current.rotation.y += dx * 0.0085;
    sphereGroupRef.current.rotation.x += dy * 0.0065;
    st.velY = dx * 0.09;
    st.velX = dy * 0.07;
    st.lastPointerPos = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e) => {
    const st = interaction.current;
    if (!st.dragging) return;
    st.dragging = false;
    e.target.releasePointerCapture?.(e.pointerId);
    if (st.dragDistance < 8) {
      triggerClickPulse();
    }
  };

  return (
    <group ref={rootRef} position={position} scale={scale}>
      {/* Interactive rotating sphere core + cyber network */}
      <group
        ref={sphereGroupRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          interaction.current.hovered = true;
          document.body.style.cursor = 'grab';
        }}
        onPointerOut={() => {
          interaction.current.hovered = false;
          interaction.current.dragging = false;
          document.body.style.cursor = 'auto';
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* Deep obsidian core */}
        <mesh>
          <sphereGeometry args={[1.68, 48, 48]} />
          <meshStandardMaterial
            color="#020714"
            emissive="#04122E"
            emissiveIntensity={0.28}
            roughness={0.62}
            metalness={0.22}
          />
        </mesh>

        {/* Crisp glowing cyan network points */}
        {pointsGeo ? (
          <points geometry={pointsGeo}>
            <pointsMaterial
              size={0.072}
              map={pointSprite}
              vertexColors
              transparent
              opacity={1}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              sizeAttenuation
            />
          </points>
        ) : null}

        {/* Delicate micro-constellation links */}
        {linesGeo ? (
          <lineSegments geometry={linesGeo}>
            <lineBasicMaterial
              color={accentHex}
              transparent
              opacity={0.44}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </lineSegments>
        ) : null}
      </group>

      {/* Razor-sharp upper-left blue-white crescent Fresnel rim */}
      <mesh>
        <sphereGeometry args={[1.725, 48, 48]} />
        <shaderMaterial
          vertexShader={ATMOSPHERE_VERTEX}
          fragmentShader={ATMOSPHERE_FRAGMENT}
          uniforms={rimUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.FrontSide}
        />
      </mesh>

      {/* Outer Glass Orb shell */}
      <mesh>
        <sphereGeometry args={[1.8, 40, 40]} />
        {useTransmissionGlass ? (
          <meshPhysicalMaterial
            color="#67E8F9"
            transparent
            opacity={0.18}
            transmission={0.38}
            ior={1.36}
            thickness={0.28}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.05}
            depthWrite={false}
          />
        ) : (
          <meshPhysicalMaterial
            color="#38BDF8"
            transparent
            opacity={0.11}
            roughness={0.08}
            metalness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.06}
            ior={1.45}
            depthWrite={false}
          />
        )}
      </mesh>

      {/* Click expanding light ripple */}
      <mesh ref={rippleRef} visible={false} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.84, 1.92, 64]} />
        <meshBasicMaterial
          color="#00E5FF"
          transparent
          opacity={0.6}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Click particle burst */}
      <points ref={burstRef} geometry={burstData.geo} visible={false}>
        <pointsMaterial
          size={0.1}
          map={pointSprite}
          color="#67E8F9"
          transparent
          opacity={0.9}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
