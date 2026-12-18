import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { HERO_ORBIT_PLANETS } from '../data/portfolioData';

function OrbitingNavPlanet({ planet, onSelect }) {
  const planetRef = useRef(null);
  const angleRef = useRef(planet.initialAngle);
  const pausedRef = useRef(false);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!pausedRef.current) {
      angleRef.current += planet.speed * dt;
    }

    if (planetRef.current) {
      const a = angleRef.current;
      const x = Math.cos(a) * planet.radius;
      const z = Math.sin(a) * planet.radius * 0.56;
      planetRef.current.position.set(x, 0, z);
      const targetScale = pausedRef.current ? 1.35 : 1;
      planetRef.current.scale.setScalar(
        THREE.MathUtils.lerp(planetRef.current.scale.x, targetScale, dt * 8)
      );
    }
  });

  const ringPoints = useMemo(() => {
    const pts = [];
    const segs = 96;
    for (let i = 0; i <= segs; i += 1) {
      const theta = (i / segs) * Math.PI * 2;
      pts.push(
        new THREE.Vector3(
          Math.cos(theta) * planet.radius,
          0,
          Math.sin(theta) * planet.radius * 0.56
        )
      );
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [planet.radius]);

  useEffect(() => () => ringPoints.dispose(), [ringPoints]);

  const setHoverState = (active) => {
    pausedRef.current = active;
    setHovered(active);
    document.body.style.cursor = active ? 'pointer' : 'auto';
  };

  return (
    <group rotation={[planet.tiltX, 0, planet.tiltZ]}>
      {/* Thin orbital ring */}
      <line geometry={ringPoints}>
        <lineBasicMaterial
          color={planet.color}
          transparent
          opacity={hovered ? 0.55 : 0.22}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </line>

      {/* Interactive mini-planet */}
      <group
        ref={planetRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoverState(true);
        }}
        onPointerOut={() => setHoverState(false)}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(planet.id);
        }}
      >
        <mesh>
          <sphereGeometry args={[planet.size, 24, 24]} />
          <meshStandardMaterial
            color={planet.color}
            emissive={planet.color}
            emissiveIntensity={hovered ? 1.6 : 0.9}
            roughness={0.25}
            metalness={0.35}
          />
        </mesh>

        <mesh>
          <sphereGeometry args={[planet.size * 1.45, 20, 20]} />
          <meshBasicMaterial
            color={planet.color}
            transparent
            opacity={hovered ? 0.35 : 0.16}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2.3, 0.2, 0]}>
          <ringGeometry args={[planet.size * 1.55, planet.size * 1.85, 32]} />
          <meshBasicMaterial
            color="#E0F2FE"
            transparent
            opacity={hovered ? 0.75 : 0.35}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>

        <Html
          position={[0, planet.size + 0.2, 0]}
          center
          distanceFactor={8}
          zIndexRange={[30, 20]}
        >
          <button
            type="button"
            onPointerEnter={() => setHoverState(true)}
            onPointerLeave={() => setHoverState(false)}
            onFocus={() => setHoverState(true)}
            onBlur={() => setHoverState(false)}
            onPointerDown={(e) => {
              e.stopPropagation();
              pausedRef.current = true;
            }}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(planet.id);
            }}
            className={`pointer-events-auto inline-flex items-center gap-1 whitespace-nowrap rounded-md border px-2 py-0.5 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${
              hovered
                ? 'border-cyan-300 bg-[#050B1F]/95 text-cyan-200 shadow-[0_0_16px_rgba(0,229,255,0.45)]'
                : 'border-cyan-400/35 bg-[#050B1F]/80 text-slate-200/90'
            }`}
          >
            <span>{planet.label}</span>
            <span
              aria-hidden="true"
              className={`text-[9px] text-cyan-400 transition-opacity ${
                hovered ? 'opacity-100' : 'opacity-45'
              }`}
            >
              ↗
            </span>
          </button>
        </Html>
      </group>
    </group>
  );
}

export function OrbitNavPlanets({ position = [1.85, 0.38, -0.1], scale = 1, onNavigateSection }) {
  return (
    <group position={position} scale={scale}>
      {HERO_ORBIT_PLANETS.map((planet) => (
        <OrbitingNavPlanet
          key={planet.id}
          planet={planet}
          onSelect={onNavigateSection}
        />
      ))}
    </group>
  );
}
