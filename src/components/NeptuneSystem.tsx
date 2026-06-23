import { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars, Line, Html } from '@react-three/drei';
import * as THREE from 'three';

interface NeptuneSystemProps {
  viewState: 'hero' | 'orbit' | 'moon';
  activeMoon: 'triton' | 'proteus' | 'nereid' | 'larissa' | null;
  hoveredMoon: 'triton' | 'proteus' | 'nereid' | 'larissa' | null;
  onMoonSelect: (moon: 'triton' | 'proteus' | 'nereid' | 'larissa' | null) => void;
  setHoverText: (text: string | null) => void;
  scrollProgress: number;
}

// CatmullRom spline path for the camera swooping
const cameraPath = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 0, 6),           // Hero / Start
  new THREE.Vector3(0, 10, 18),         // System / Orbit view
  new THREE.Vector3(4.5, 3.0, 7.0),     // Triton close-up (radius 5)
  new THREE.Vector3(-6.5, 2.5, 9.5),    // Proteus close-up (radius 7.5)
  new THREE.Vector3(9.0, -1.0, 11.5),   // Nereid close-up (radius 10)
  new THREE.Vector3(-11.0, 3.5, 13.0)   // Larissa close-up (radius 12)
]);

function CameraController({
  scrollProgress,
  moonPositions,
  viewState,
  activeMoon,
  hoveredMoon,
}: {
  scrollProgress: number;
  moonPositions: Record<string, THREE.Vector3>;
  viewState: 'hero' | 'orbit' | 'moon';
  activeMoon: 'triton' | 'proteus' | 'nereid' | 'larissa' | null;
  hoveredMoon: 'triton' | 'proteus' | 'nereid' | 'larissa' | null;
}) {
  const { camera } = useThree();
  const currentParallax = useRef({ x: 0, y: 0 });
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state) => {
    // 1. Mouse-Responsive Parallax
    const parallaxX = state.pointer.x * 1.2;
    const parallaxY = state.pointer.y * 0.8;
    currentParallax.current.x = THREE.MathUtils.lerp(currentParallax.current.x, parallaxX, 0.05);
    currentParallax.current.y = THREE.MathUtils.lerp(currentParallax.current.y, parallaxY, 0.05);

    const targetCamPos = new THREE.Vector3();
    const targetLookAt = new THREE.Vector3();

    // 1. Camera Zoom-In (Click to Enter Moon) with dynamic offset to the right side
    if (viewState === 'moon' && activeMoon && moonPositions[activeMoon]) {
      const moonPos = moonPositions[activeMoon];
      // Offset so the moon stays on the right side of the screen, leaving negative space on the left
      targetCamPos.set(moonPos.x + 1.8, moonPos.y + 0.4, moonPos.z + 2.2);
      targetLookAt.copy(moonPos);
    } else {
      // 2. Camera Zoom-Out / Overview Scroll-driven Spline Path
      const pathPoint = cameraPath.getPointAt(scrollProgress);
      targetCamPos.copy(pathPoint);
      
      // If a moon is hovered, zoom camera closer and target it
      if (hoveredMoon && moonPositions[hoveredMoon]) {
        const moonPos = moonPositions[hoveredMoon];
        const zoomOffset = new THREE.Vector3(moonPos.x + 1.8, moonPos.y + 0.4, moonPos.z + 2.2);
        targetCamPos.lerp(zoomOffset, 0.35);
        targetLookAt.copy(moonPos);
      } else {
        // Interpolate lookAt focus targets
        targetLookAt.set(0, 0, 0); // Focus Neptune Core
        if (scrollProgress >= 0.2 && scrollProgress < 0.4) {
          targetLookAt.copy(moonPositions.triton);
        } else if (scrollProgress >= 0.4 && scrollProgress < 0.6) {
          targetLookAt.copy(moonPositions.proteus);
        } else if (scrollProgress >= 0.6 && scrollProgress < 0.8) {
          targetLookAt.copy(moonPositions.nereid);
        } else if (scrollProgress >= 0.8) {
          targetLookAt.copy(moonPositions.larissa);
        }
      }
    }

    // Apply parallax offset
    targetCamPos.x += currentParallax.current.x;
    targetCamPos.y += currentParallax.current.y;

    // Smoothly lerp camera position and lookAt vector
    camera.position.lerp(targetCamPos, 0.05);
    currentLookAt.current.lerp(targetLookAt, 0.05);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}

export default function NeptuneSystem({
  viewState,
  activeMoon,
  hoveredMoon,
  onMoonSelect,
  setHoverText,
  scrollProgress,
}: NeptuneSystemProps) {
  const [moonPositions, setMoonPositions] = useState<Record<string, THREE.Vector3>>({
    triton: new THREE.Vector3(),
    proteus: new THREE.Vector3(),
    nereid: new THREE.Vector3(),
    larissa: new THREE.Vector3(),
  });

  const posRefs = useRef<Record<string, THREE.Vector3>>({
    triton: new THREE.Vector3(),
    proteus: new THREE.Vector3(),
    nereid: new THREE.Vector3(),
    larissa: new THREE.Vector3(),
  });

  useFrameUpdate(posRefs, setMoonPositions);

  const getOrbitPoints = (radius: number) => {
    const points: [number, number, number][] = [];
    for (let i = 0; i <= 64; i++) {
      const angle = (i / 64) * Math.PI * 2;
      points.push([Math.cos(angle) * radius, 0, Math.sin(angle) * radius]);
    }
    return points;
  };

  return (
    <div className="w-full h-full bg-black">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true }}
      >
        <ambientLight intensity={0.15} />
        
        {/* Starfield */}
        <Stars radius={100} depth={50} count={3500} factor={4} saturation={0.5} fade speed={1.5} />
        
        {/* Lights */}
        <directionalLight position={[10, 5, 10]} intensity={1.8} color="#93c5fd" />
        <pointLight position={[-15, -5, -15]} intensity={0.4} color="#1e3a8a" />

        {/* NEPTUNE Centerpiece Hub */}
        <group>
          <mesh>
            <sphereGeometry args={[2.5, 64, 64]} />
            <meshStandardMaterial
              color="#0d47a1"
              roughness={0.7}
              metalness={0.1}
              bumpScale={0.05}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[2.56, 32, 32]} />
            <meshStandardMaterial
              color="#22d3ee"
              transparent
              opacity={0.12}
              blending={THREE.AdditiveBlending}
              side={THREE.BackSide}
            />
          </mesh>
        </group>

        {/* Orbit Rings (Faded out slightly when moon is active) */}
        <group>
          <Line points={getOrbitPoints(5)} color="#22d3ee" lineWidth={1} opacity={activeMoon ? 0.05 : 0.15} transparent />
          <Line points={getOrbitPoints(7.5)} color="#22d3ee" lineWidth={1} opacity={activeMoon ? 0.05 : 0.15} transparent />
          <Line points={getOrbitPoints(10)} color="#22d3ee" lineWidth={1} opacity={activeMoon ? 0.05 : 0.15} transparent />
          <Line points={getOrbitPoints(12)} color="#22d3ee" lineWidth={1} opacity={activeMoon ? 0.05 : 0.15} transparent />
        </group>

        {/* TRITON (Moon 1) - Video Editing */}
        <Moon
          name="triton"
          radius={5}
          size={0.4}
          speed={0.12}
          color="#38bdf8"
          roughness={0.9}
          posRef={posRefs.current.triton}
          activeMoon={activeMoon}
          hoveredMoon={hoveredMoon}
          viewState={viewState}
          onClick={() => onMoonSelect('triton')}
          onPointerOver={() => setHoverText('TRITON // EXPLORE VIDEO')}
          onPointerOut={() => setHoverText(null)}
        />

        {/* PROTEUS (Moon 2) - Photo Editing */}
        <Moon
          name="proteus"
          radius={7.5}
          size={0.35}
          speed={0.08}
          color="#334155"
          isIrregular
          posRef={posRefs.current.proteus}
          activeMoon={activeMoon}
          hoveredMoon={hoveredMoon}
          viewState={viewState}
          onClick={() => onMoonSelect('proteus')}
          onPointerOver={() => setHoverText('PROTEUS // VIEW GRAPHICS')}
          onPointerOut={() => setHoverText(null)}
        />

        {/* NEREID (Moon 3) - Web Dev / UI/UX */}
        <Moon
          name="nereid"
          radius={10}
          size={0.32}
          speed={0.05}
          color="#e0f2fe"
          metalness={0.9}
          roughness={0.1}
          posRef={posRefs.current.nereid}
          activeMoon={activeMoon}
          hoveredMoon={hoveredMoon}
          viewState={viewState}
          onClick={() => onMoonSelect('nereid')}
          onPointerOver={() => setHoverText('NEREID // INSPECT BUILDS')}
          onPointerOut={() => setHoverText(null)}
        />

        {/* LARISSA (Moon 4) - Other Creative Works */}
        <Moon
          name="larissa"
          radius={12}
          size={0.25}
          speed={0.22}
          color="#94a3b8"
          roughness={0.5}
          posRef={posRefs.current.larissa}
          activeMoon={activeMoon}
          hoveredMoon={hoveredMoon}
          viewState={viewState}
          onClick={() => onMoonSelect('larissa')}
          onPointerOver={() => setHoverText('LARISSA // DIGITAL ART')}
          onPointerOut={() => setHoverText(null)}
        />

        <CameraController
          scrollProgress={scrollProgress}
          moonPositions={moonPositions}
          viewState={viewState}
          activeMoon={activeMoon}
          hoveredMoon={hoveredMoon}
        />
      </Canvas>
    </div>
  );
}

function useFrameUpdate(
  posRefs: React.MutableRefObject<Record<string, THREE.Vector3>>,
  setMoonPositions: React.Dispatch<React.SetStateAction<Record<string, THREE.Vector3>>>
) {
  useEffect(() => {
    const interval = setInterval(() => {
      setMoonPositions({
        triton: posRefs.current.triton.clone(),
        proteus: posRefs.current.proteus.clone(),
        nereid: posRefs.current.nereid.clone(),
        larissa: posRefs.current.larissa.clone(),
      });
    }, 100);
    return () => clearInterval(interval);
  }, [posRefs, setMoonPositions]);
}

interface MoonProps {
  name: string;
  radius: number;
  size: number;
  speed: number;
  color: string;
  metalness?: number;
  roughness?: number;
  bumpScale?: number;
  isIrregular?: boolean;
  posRef: THREE.Vector3;
  activeMoon: string | null;
  hoveredMoon: string | null;
  viewState: string;
  onClick: () => void;
  onPointerOver: () => void;
  onPointerOut: () => void;
}

function Moon({
  name,
  radius,
  size,
  speed,
  color,
  metalness = 0.2,
  roughness = 0.8,
  isIrregular = false,
  posRef,
  activeMoon,
  hoveredMoon,
  viewState,
  onClick,
  onPointerOver,
  onPointerOut,
}: MoonProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(Math.random() * 100);
  const [isHovered, setIsHovered] = useState(false);
  const currentScale = useRef(1);

  useFrame((state, delta) => {
    // Lock rotation orbit if any moon is selected
    const isLocked = activeMoon !== null;
    
    if (!isLocked) {
      timeRef.current += delta * speed;
    }

    const angle = timeRef.current;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;

    // Smoothly scale down opacity/mesh size of other moons when one is active
    let targetScale = 1;
    if (activeMoon !== null) {
      targetScale = activeMoon === name ? 1.3 : 0.0;
    } else if (hoveredMoon !== null) {
      targetScale = hoveredMoon === name ? 1.6 : 0.5; // Zoom hovered moon, shrink others
    }
    currentScale.current = THREE.MathUtils.lerp(currentScale.current, targetScale, 0.08);

    if (groupRef.current) {
      groupRef.current.position.set(x, 0, z);
      
      if (meshRef.current) {
        meshRef.current.rotation.y += delta * 0.4;
        meshRef.current.scale.setScalar(currentScale.current);
        
        // Hover tilt towards pointer
        if (isHovered && activeMoon === null) {
          const targetTiltX = state.pointer.y * 0.4;
          const targetTiltZ = -state.pointer.x * 0.4;
          meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetTiltX, 0.1);
          meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, targetTiltZ, 0.1);
        } else {
          meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, 0, 0.1);
          meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, 0, 0.1);
        }
      }
      
      posRef.copy(groupRef.current.position);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          if (viewState !== 'hero') onClick();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setIsHovered(true);
          if (viewState !== 'hero') onPointerOver();
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setIsHovered(false);
          if (viewState !== 'hero') onPointerOut();
        }}
      >
        {isIrregular ? (
          <dodecahedronGeometry args={[size, 1]} />
        ) : (
          <sphereGeometry args={[size, 32, 32]} />
        )}
        <meshStandardMaterial
          color={color}
          metalness={metalness}
          roughness={roughness}
        />
      </mesh>

      {/* 3. Attached 3D Moon HTML Text Labels */}
      {viewState !== 'hero' && activeMoon === null && currentScale.current > 0.15 && (
        <Html
          position={[0, -size - 0.4, 0]}
          center
          distanceFactor={10}
          className="pointer-events-none select-none"
        >
          <div className="font-mono text-[11px] sm:text-xs tracking-wider text-white bg-black/85 px-3 py-1.5 border border-blue-500/40 rounded whitespace-nowrap uppercase shadow-[0_0_15px_rgba(59,130,246,0.3)]">
            {name === 'triton' && 'Triton // Video Editing'}
            {name === 'proteus' && 'Proteus // Graphic Design'}
            {name === 'nereid' && 'Nereid // Web Dev & UI/UX'}
            {name === 'larissa' && 'Larissa // Digital Art'}
          </div>
        </Html>
      )}
    </group>
  );
}
