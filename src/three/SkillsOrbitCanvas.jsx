import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, PerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { CATEGORY_ACCENTS } from '../utils/skillIcons';
import { createGlowSpriteTexture } from './proceduralTextures';
import { createSkillSpriteTexture } from './skillSpriteTexture';

const ORBIT_CONFIG = [
  { radius: 1.08, speed: 0.34, opacity: 0.52 }, // Frontend (4)
  { radius: 1.52, speed: -0.27, opacity: 0.48 }, // Backend (4)
  { radius: 1.96, speed: 0.22, opacity: 0.44 }, // Programming Languages (3)
  { radius: 2.4, speed: -0.18, opacity: 0.4 }, // Database (5)
  { radius: 2.86, speed: 0.14, opacity: 0.36 }, // Tools & Office (6)
  { radius: 3.3, speed: -0.11, opacity: 0.32 }, // Professional (4)
  { radius: 3.78, speed: 0.085, opacity: 0.3 }, // Data & AI (9)
];

function SkillSpriteNode({
  skillName,
  categoryName,
  accentHex,
  radius,
  baseAngle,
  spriteScale,
  isHighlighted,
  isDimmed,
  onHoverChange,
  onSelect,
}) {
  const spriteRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const texture = useMemo(
    () => createSkillSpriteTexture(skillName, accentHex),
    [skillName, accentHex]
  );

  useEffect(() => () => texture.dispose(), [texture]);

  const x = Math.cos(baseAngle) * radius;
  const z = Math.sin(baseAngle) * radius;

  useFrame((_, delta) => {
    if (!spriteRef.current) return;
    const dt = Math.min(delta, 0.05);
    const targetScale = hovered ? spriteScale * 1.38 : isHighlighted ? spriteScale * 1.1 : spriteScale;
    const next = THREE.MathUtils.lerp(spriteRef.current.scale.x, targetScale, dt * 10);
    spriteRef.current.scale.set(next, next, 1);

    const targetOpacity = isDimmed ? 0.2 : 1;
    spriteRef.current.material.opacity = THREE.MathUtils.lerp(
      spriteRef.current.material.opacity,
      targetOpacity,
      dt * 8
    );
  });

  return (
    <group position={[x, 0, z]}>
      <sprite
        ref={spriteRef}
        scale={[spriteScale, spriteScale, 1]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          onHoverChange(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          onHoverChange(false);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          const worldPos = new THREE.Vector3();
          e.object.getWorldPosition(worldPos);
          onSelect({ name: skillName, category: categoryName, accentHex }, worldPos);
        }}
      >
        <spriteMaterial
          map={texture}
          transparent
          opacity={1}
          depthWrite={false}
        />
      </sprite>

      {hovered ? (
        <Html position={[0, spriteScale * 0.72, 0]} center zIndexRange={[30, 20]}>
          <div className="pointer-events-none whitespace-nowrap rounded-lg border border-cyan-300/60 bg-[#050B1F]/95 px-2.5 py-1 text-center shadow-[0_0_20px_rgba(0,229,255,0.35)] backdrop-blur-md">
            <p className="font-mono text-[11px] font-semibold text-[#E6F1FF]">
              {skillName}
            </p>
            <p className="font-mono text-[9px] tracking-[0.14em] uppercase" style={{ color: accentHex }}>
              {categoryName}
            </p>
          </div>
        </Html>
      ) : null}
    </group>
  );
}

function OrbitRing({
  category,
  config,
  orbitIndex,
  spriteScale,
  highlightedCategoryId,
  onSelectSkill,
}) {
  const ringRef = useRef(null);
  const pausedRef = useRef(false);

  const accentHex = CATEGORY_ACCENTS[category.accent] || '#00E5FF';
  const hasHighlight = Boolean(highlightedCategoryId);
  const isHighlighted = highlightedCategoryId === category.id;
  const isDimmed = hasHighlight && !isHighlighted;

  const lineGeometry = useMemo(() => {
    const pts = [];
    const segs = 128;
    for (let i = 0; i <= segs; i += 1) {
      const a = (i / segs) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * config.radius, 0, Math.sin(a) * config.radius));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    return geo;
  }, [config.radius]);

  const lineObj = useMemo(() => {
    const mat = new THREE.LineDashedMaterial({
      color: accentHex,
      dashSize: 0.14,
      gapSize: 0.1,
      transparent: true,
      opacity: config.opacity,
      depthWrite: false,
    });
    const line = new THREE.Line(lineGeometry, mat);
    line.computeLineDistances();
    return line;
  }, [lineGeometry, accentHex, config.opacity]);

  useEffect(() => {
    return () => {
      lineGeometry.dispose();
      lineObj.material.dispose();
    };
  }, [lineGeometry, lineObj]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (ringRef.current && !pausedRef.current) {
      ringRef.current.rotation.y += config.speed * dt;
    }
    const targetOpacity = isHighlighted ? 0.92 : isDimmed ? 0.12 : config.opacity;
    lineObj.material.opacity = THREE.MathUtils.lerp(lineObj.material.opacity, targetOpacity, dt * 8);
  });

  const phaseOffset = orbitIndex * 0.72;

  return (
    <group ref={ringRef}>
      <primitive object={lineObj} />

      {category.skills.map((skillName, idx) => {
        const angle = phaseOffset + (idx / category.skills.length) * Math.PI * 2;
        return (
          <SkillSpriteNode
            key={skillName}
            skillName={skillName}
            categoryName={category.name}
            accentHex={accentHex}
            radius={config.radius}
            baseAngle={angle}
            spriteScale={spriteScale}
            isHighlighted={isHighlighted}
            isDimmed={isDimmed}
            onHoverChange={(hovered) => {
              pausedRef.current = hovered;
            }}
            onSelect={onSelectSkill}
          />
        );
      })}
    </group>
  );
}

function OrbitSystem({
  tier,
  enableParallax,
  highlightedCategoryId,
  onSelectSkill,
}) {
  const tiltGroupRef = useRef(null);
  const burstRef = useRef(null);
  const rippleRef = useRef(null);

  const interaction = useRef({
    dragging: false,
    lastPos: { x: 0, y: 0 },
    velX: 0,
    velY: 0,
    parallaxX: 0,
    parallaxY: 0,
    burstProgress: 1,
    burstOrigin: new THREE.Vector3(),
  });

  const burstSprite = useMemo(
    () => createGlowSpriteTexture(32, 'rgba(255,255,255,1)', 'rgba(0,229,255,0.8)'),
    []
  );

  const burstData = useMemo(() => {
    const count = 28;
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
    return { count, dirs, geo };
  }, []);

  useEffect(() => {
    return () => {
      burstSprite.dispose();
      burstData.geo.dispose();
    };
  }, [burstSprite, burstData]);

  useEffect(() => {
    if (!enableParallax) return undefined;
    const onMove = (e) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      interaction.current.parallaxY = nx * 0.12;
      interaction.current.parallaxX = ny * 0.08;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [enableParallax]);

  const baseTiltX = 0.98; // ~56 degrees perspective tilt

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const st = interaction.current;

    if (tiltGroupRef.current && !st.dragging) {
      tiltGroupRef.current.rotation.x += st.velX * dt;
      tiltGroupRef.current.rotation.z += st.velY * dt;
      st.velX *= Math.pow(0.05, dt);
      st.velY *= Math.pow(0.05, dt);

      tiltGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        tiltGroupRef.current.rotation.x,
        baseTiltX + st.parallaxX,
        dt * 3
      );
      tiltGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        tiltGroupRef.current.rotation.z,
        st.parallaxY,
        dt * 3
      );
    }

    if (burstRef.current && rippleRef.current) {
      if (st.burstProgress < 1) {
        st.burstProgress = Math.min(1, st.burstProgress + dt * 2.1);
        const r = st.burstProgress * 0.72;
        const posAttr = burstData.geo.attributes.position;
        for (let i = 0; i < burstData.count; i += 1) {
          posAttr.array[i * 3] = st.burstOrigin.x + burstData.dirs[i * 3] * r;
          posAttr.array[i * 3 + 1] = st.burstOrigin.y + burstData.dirs[i * 3 + 1] * r;
          posAttr.array[i * 3 + 2] = st.burstOrigin.z + burstData.dirs[i * 3 + 2] * r;
        }
        posAttr.needsUpdate = true;
        burstRef.current.material.opacity = (1 - st.burstProgress) * 0.95;
        burstRef.current.visible = true;

        rippleRef.current.position.copy(st.burstOrigin);
        rippleRef.current.scale.setScalar(0.25 + st.burstProgress * 1.1);
        rippleRef.current.material.opacity = (1 - st.burstProgress) * 0.75;
        rippleRef.current.visible = true;
      } else {
        burstRef.current.visible = false;
        rippleRef.current.visible = false;
      }
    }
  });

  const handleSelectSkill = (skillInfo, worldPos) => {
    if (worldPos) {
      interaction.current.burstOrigin.copy(worldPos);
      interaction.current.burstProgress = 0;
    }
    onSelectSkill(skillInfo);
  };

  const spriteScale = tier === 'tablet' ? 0.36 : tier === 'laptop' ? 0.41 : 0.44;
  const systemScale = tier === 'tablet' ? 0.78 : tier === 'laptop' ? 0.85 : 0.9;

  return (
    <>
      <group
        ref={tiltGroupRef}
        rotation={[baseTiltX, 0, 0]}
        scale={systemScale}
        onPointerDown={(e) => {
          e.target.setPointerCapture?.(e.pointerId);
          interaction.current.dragging = true;
          interaction.current.lastPos = { x: e.clientX, y: e.clientY };
        }}
        onPointerMove={(e) => {
          if (!interaction.current.dragging || !tiltGroupRef.current) return;
          const dx = e.clientX - interaction.current.lastPos.x;
          const dy = e.clientY - interaction.current.lastPos.y;
          tiltGroupRef.current.rotation.z -= dx * 0.004;
          tiltGroupRef.current.rotation.x = THREE.MathUtils.clamp(
            tiltGroupRef.current.rotation.x + dy * 0.004,
            0.45,
            1.38
          );
          interaction.current.velY = -dx * 0.04;
          interaction.current.velX = dy * 0.04;
          interaction.current.lastPos = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => {
          interaction.current.dragging = false;
          e.target.releasePointerCapture?.(e.pointerId);
        }}
        onPointerCancel={() => {
          interaction.current.dragging = false;
        }}
      >
        {/* Drag hit plane */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} visible={false}>
          <circleGeometry args={[4.2, 32]} />
          <meshBasicMaterial transparent opacity={0} />
        </mesh>

        {/* Central SP Glass Orb */}
        <group>
          <mesh>
            <sphereGeometry args={[0.52, 32, 32]} />
            <meshStandardMaterial
              color="#04102A"
              emissive="#00E5FF"
              emissiveIntensity={0.42}
              roughness={0.3}
              metalness={0.3}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.58, 32, 32]} />
            <meshPhysicalMaterial
              color="#67E8F9"
              transparent
              opacity={0.22}
              roughness={0.08}
              clearcoat={1}
              ior={1.4}
              depthWrite={false}
            />
          </mesh>

          <Html center zIndexRange={[15, 10]}>
            <div className="pointer-events-none flex flex-col items-center justify-center rounded-full bg-[#050B1F]/70 px-3 py-2 text-center border border-cyan-400/50 shadow-[0_0_24px_rgba(0,229,255,0.45)] backdrop-blur-sm">
              <span className="font-display text-sm font-extrabold tracking-[0.18em] text-[#E6F1FF]">
                SP
              </span>
              <span className="font-mono text-[8px] tracking-[0.2em] text-cyan-300 uppercase">
                FULL-STACK
              </span>
            </div>
          </Html>
        </group>

        {/* 7 Concentric Category Orbits */}
        {SKILL_CATEGORIES.map((category, idx) => (
          <OrbitRing
            key={category.id}
            category={category}
            config={ORBIT_CONFIG[idx]}
            orbitIndex={idx}
            spriteScale={spriteScale}
            highlightedCategoryId={highlightedCategoryId}
            onSelectSkill={handleSelectSkill}
          />
        ))}
      </group>

      {/* Click burst & ripple */}
      <points ref={burstRef} geometry={burstData.geo} visible={false}>
        <pointsMaterial
          size={0.1}
          map={burstSprite}
          color="#00E5FF"
          transparent
          opacity={0.95}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <mesh ref={rippleRef} visible={false}>
        <ringGeometry args={[0.35, 0.42, 32]} />
        <meshBasicMaterial
          color="#00E5FF"
          transparent
          opacity={0.75}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </>
  );
}

export default function SkillsOrbitCanvas({
  deviceTier,
  isActive = true,
  reducedMotion = false,
  highlightedCategoryId,
  onSelectSkill,
}) {
  const [dpr, setDpr] = useState(deviceTier.dprCap);

  return (
    <Canvas
      dpr={[1, Math.min(deviceTier.dprCap, dpr)]}
      camera={{ position: [0, 0.45, 8.5], fov: 44, near: 0.1, far: 40 }}
      frameloop={isActive && !reducedMotion ? 'always' : 'demand'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full touch-pan-y cursor-grab active:cursor-grabbing"
    >
      <PerformanceMonitor
        onDecline={() => setDpr((prev) => Math.max(1, prev - 0.25))}
        onIncline={() => setDpr(deviceTier.dprCap)}
      />

      <ambientLight intensity={0.65} color="#93C5FD" />
      <pointLight position={[0, 3, 4]} intensity={2.2} color="#00E5FF" distance={15} />
      <pointLight position={[-4, -2, 3]} intensity={1.1} color="#8B5CF6" distance={14} />

      <OrbitSystem
        tier={deviceTier.tier}
        enableParallax={!deviceTier.isTouchCapable && !reducedMotion}
        highlightedCategoryId={highlightedCategoryId}
        onSelectSkill={onSelectSkill}
      />
    </Canvas>
  );
}
