import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BRAND_PALETTE } from '../config/weddingConfig';
import type { TextureSet } from './textures';
import {
  BananaTree,
  BrassUruli,
  FloralGarland,
  HangingBell,
  JasmineCurtain,
  KuthuVilakku,
  TemplePillar,
} from './Props';

interface TempleEntranceProps {
  /** Shared mutable ref holding smoothed scroll progress [0..1] */
  progressRef: React.MutableRefObject<number>;
  textures: TextureSet;
}

/**
 * Grand carved South Indian Gopuram-inspired temple gateway with two massive
 * carved teakwood doors pivoted on exact side hinges.
 * Doors remain strictly closed at scroll=0 and smoothly swing inward as scroll progresses
 * from 0.0 -> 0.19, revealing warm golden courtyard light pouring across the kolam threshold.
 */
export const TempleEntrance: React.FC<TempleEntranceProps> = ({ progressRef, textures }) => {
  const leftDoorPivot = useRef<THREE.Group>(null);
  const rightDoorPivot = useRef<THREE.Group>(null);
  const seamGlowRef = useRef<THREE.Mesh>(null);
  const lightSpillRef = useRef<THREE.SpotLight>(null);
  const spillTarget = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(0, 0.2, 8.5);
    return obj;
  }, []);

  const doorWidth = 2.68;
  const doorHeight = 6.2;
  const doorThickness = 0.24;
  const thresholdZ = 20.0;

  // Brass dome studs arrayed on each carved teak door
  const studPositions = useMemo(() => {
    const pts: Array<[number, number]> = [];
    const xs = [0.22, doorWidth - 0.22];
    const ys = [0.5, 1.35, 2.2, 3.1, 3.95, 4.8, 5.65];
    for (const x of xs) {
      for (const y of ys) {
        pts.push([x, y]);
      }
    }
    return pts;
  }, [doorWidth]);

  useFrame(() => {
    const p = progressRef.current;
    // Normalize door opening tightly to scroll [0 .. 0.19], no automatic opening
    const raw = THREE.MathUtils.clamp((p - 0.004) / 0.186, 0, 1);
    // Smooth cinematic ease-in-out
    const eased = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
    const maxAngle = THREE.MathUtils.degToRad(98);

    // Swing inward into the courtyard (-Z) so the front facade remains regal & unobstructed
    if (leftDoorPivot.current) {
      leftDoorPivot.current.rotation.y = eased * maxAngle;
    }
    if (rightDoorPivot.current) {
      rightDoorPivot.current.rotation.y = -eased * maxAngle;
    }
    if (seamGlowRef.current) {
      const mat = seamGlowRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.18 + eased * 0.52 * (1 - Math.max(0, (raw - 0.65) * 2.2));
    }
    if (lightSpillRef.current) {
      lightSpillRef.current.intensity = 1.5 + eased * 14.0;
    }
  });

  const renderDoorLeaf = (isLeft: boolean) => {
    const dir = isLeft ? 1 : -1;
    const xCenter = dir * (doorWidth / 2);
    const knockerX = dir * (doorWidth - 0.52);

    return (
      <group>
        {/* Main carved teakwood slab */}
        <mesh position={[xCenter, doorHeight / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[doorWidth, doorHeight, doorThickness]} />
          <meshStandardMaterial
            map={textures.doorMap}
            bumpMap={textures.doorBump}
            bumpScale={0.14}
            roughness={0.56}
            metalness={0.12}
          />
        </mesh>

        {/* Heavy horizontal wrought-brass strap hinges */}
        {[1.1, 3.1, 5.1].map((hy) => (
          <group key={hy} position={[dir * 0.42, hy, doorThickness / 2 + 0.02]}>
            <mesh>
              <boxGeometry args={[0.84, 0.16, 0.04]} />
              <meshStandardMaterial color="#C8962A" roughness={0.3} metalness={0.88} />
            </mesh>
            {/* Hinge knuckle barrel at exact pivot */}
            <mesh position={[-dir * 0.42, 0, 0]} rotation={[0, 0, 0]}>
              <cylinderGeometry args={[0.075, 0.075, 0.34, 10]} />
              <meshStandardMaterial color="#9E711C" roughness={0.32} metalness={0.9} />
            </mesh>
          </group>
        ))}

        {/* Raised 3D brass dome studs */}
        {studPositions.map(([sx, sy], idx) => (
          <mesh
            key={idx}
            position={[dir * sx, sy, doorThickness / 2 + 0.015]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <sphereGeometry args={[0.055, 10, 8]} />
            <meshStandardMaterial color="#E0B03B" roughness={0.26} metalness={0.92} />
          </mesh>
        ))}

        {/* Ornate brass lion/lotus door knocker ring */}
        <group position={[knockerX, 2.35, doorThickness / 2 + 0.03]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.24, 0.28, 0.06, 16]} />
            <meshStandardMaterial color="#D6A432" roughness={0.26} metalness={0.92} />
          </mesh>
          <mesh position={[0, -0.18, 0.05]}>
            <torusGeometry args={[0.16, 0.032, 10, 20]} />
            <meshStandardMaterial color="#F0C24D" roughness={0.22} metalness={0.94} />
          </mesh>
        </group>

        {/* Center meeting vertical brass astragal trim */}
        <mesh position={[dir * (doorWidth - 0.04), doorHeight / 2, doorThickness / 2 + 0.01]}>
          <boxGeometry args={[0.08, doorHeight - 0.08, 0.04]} />
          <meshStandardMaterial color="#C8962A" roughness={0.28} metalness={0.88} />
        </mesh>
      </group>
    );
  };

  return (
    <group position={[0, 0, thresholdZ]}>
      {/* Approach stone terrace & wide ceremonial steps */}
      <mesh position={[0, 0.08, 5.2]} receiveShadow>
        <boxGeometry args={[18, 0.16, 12.2]} />
        <meshStandardMaterial
          map={textures.courtyardMap}
          bumpMap={textures.courtyardBump}
          bumpScale={0.03}
          roughness={0.48}
          color="#cfd5dc"
        />
      </mesh>
      <mesh position={[0, 0.22, 1.5]} receiveShadow>
        <boxGeometry args={[10.8, 0.14, 3.8]} />
        <meshStandardMaterial
          map={textures.graniteMap}
          bumpMap={textures.graniteBump}
          bumpScale={0.04}
          roughness={0.62}
          color="#b2a4ac"
        />
      </mesh>
      <mesh position={[0, 0.34, 0.45]} receiveShadow>
        <boxGeometry args={[8.4, 0.14, 2.1]} />
        <meshStandardMaterial color="#9c8995" roughness={0.58} />
      </mesh>

      {/* Traditional white rice-flour Kolam welcome art before the doors */}
      <mesh position={[0, 0.175, 4.95]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4.4, 4.4]} />
        <meshStandardMaterial
          map={textures.kolamMap}
          transparent
          alphaTest={0.05}
          roughness={0.85}
          depthWrite={false}
        />
      </mesh>

      {/* Thick flanking stone boundary walls (seal off courtyard completely when closed) */}
      {[-1, 1].map((side) => (
        <group key={side}>
          {/* Inner masonry jamb pier framing the doorway */}
          <mesh position={[side * 4.5, 4.1, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.6, 8.2, 1.9]} />
            <meshStandardMaterial
              map={textures.graniteMap}
              bumpMap={textures.graniteBump}
              bumpScale={0.06}
              roughness={0.72}
              color="#ab9ca3"
            />
          </mesh>
          {/* Decorative Deep Aubergine vertical temple recess panel */}
          <mesh position={[side * 4.5, 4.1, 0.96]}>
            <boxGeometry args={[1.55, 5.2, 0.12]} />
            <meshStandardMaterial color={BRAND_PALETTE.deepAubergine} roughness={0.52} />
          </mesh>
          <mesh position={[side * 4.5, 4.1, 1.03]}>
            <boxGeometry args={[1.15, 4.6, 0.06]} />
            <meshStandardMaterial color="#8f4c36" roughness={0.62} />
          </mesh>

          {/* Extending courtyard enclosure walls */}
          <mesh position={[side * 16.5, 3.6, -0.35]} castShadow receiveShadow>
            <boxGeometry args={[21.5, 7.2, 1.2]} />
            <meshStandardMaterial
              map={textures.graniteMap}
              bumpMap={textures.graniteBump}
              bumpScale={0.06}
              roughness={0.78}
              color="#92808b"
            />
          </mesh>
          {/* Wall cornice coping band */}
          <mesh position={[side * 16.5, 7.35, -0.35]}>
            <boxGeometry args={[21.8, 0.45, 1.55]} />
            <meshStandardMaterial color={BRAND_PALETTE.deepAubergine} roughness={0.55} />
          </mesh>
          <mesh position={[side * 16.5, 7.62, -0.35]}>
            <boxGeometry args={[21.9, 0.12, 1.6]} />
            <meshStandardMaterial color={BRAND_PALETTE.marigold} roughness={0.35} metalness={0.65} />
          </mesh>
        </group>
      ))}

      {/* Massive carved stone doorway frame columns */}
      <TemplePillar position={[-3.18, 0.28, 1.15]} height={6.6} thickness={0.62} textures={textures} />
      <TemplePillar position={[3.18, 0.28, 1.15]} height={6.6} thickness={0.62} textures={textures} />
      <TemplePillar position={[-5.9, 0.16, 1.18]} height={6.8} thickness={0.56} textures={textures} />
      <TemplePillar position={[5.9, 0.16, 1.18]} height={6.8} thickness={0.56} textures={textures} />

      {/* Heavy lintel beam & overhanging temple cornice (kodungai) */}
      <mesh position={[0, 7.2, 0.35]} castShadow receiveShadow>
        <boxGeometry args={[12.8, 1.45, 2.75]} />
        <meshStandardMaterial
          map={textures.gopuramBandMap}
          bumpMap={textures.graniteBump}
          bumpScale={0.05}
          roughness={0.62}
        />
      </mesh>
      <mesh position={[0, 8.05, 0.45]} castShadow>
        <boxGeometry args={[13.5, 0.36, 3.2]} />
        <meshStandardMaterial color={BRAND_PALETTE.deepAubergine} roughness={0.5} />
      </mesh>
      <mesh position={[0, 8.28, 0.45]}>
        <boxGeometry args={[13.7, 0.14, 3.35]} />
        <meshStandardMaterial color={BRAND_PALETTE.marigold} roughness={0.32} metalness={0.82} />
      </mesh>

      {/* Stepped South Indian Rajagopuram Tower */}
      {[
        { w: 10.6, h: 1.55, d: 2.35, y: 9.1 },
        { w: 8.6, h: 1.45, d: 1.95, y: 10.65 },
        { w: 6.7, h: 1.35, d: 1.62, y: 12.1 },
        { w: 4.9, h: 1.15, d: 1.32, y: 13.38 },
      ].map((tier, idx) => (
        <group key={idx} position={[0, tier.y, 0.15]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[tier.w, tier.h, tier.d]} />
            <meshStandardMaterial
              map={textures.gopuramBandMap}
              bumpMap={textures.graniteBump}
              bumpScale={0.04}
              roughness={0.62}
              color={idx % 2 === 0 ? '#e6dce2' : '#f2d9a0'}
            />
          </mesh>
          {/* Tier cornice */}
          <mesh position={[0, tier.h / 2 + 0.12, 0]}>
            <boxGeometry args={[tier.w + 0.45, 0.24, tier.d + 0.35]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? BRAND_PALETTE.deepAubergine : '#6B245B'}
              roughness={0.5}
            />
          </mesh>
          {/* Gilded marigold trim */}
          <mesh position={[0, tier.h / 2 + 0.26, 0]}>
            <boxGeometry args={[tier.w + 0.52, 0.08, tier.d + 0.42]} />
            <meshStandardMaterial color={BRAND_PALETTE.marigold} roughness={0.28} metalness={0.82} />
          </mesh>
        </group>
      ))}

      {/* Barrel-vaulted shala roof & 5 gilded brass Kalasams crowning the Gopuram */}
      <mesh position={[0, 14.4, 0.15]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.78, 0.78, 4.4, 16, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color={BRAND_PALETTE.deepAubergine} roughness={0.45} metalness={0.35} />
      </mesh>
      {[-1.5, -0.75, 0, 0.75, 1.5].map((kx, idx) => (
        <group key={kx} position={[kx, 15.18 + (idx === 2 ? 0.18 : 0), 0.15]}>
          <mesh>
            <sphereGeometry args={[0.16, 12, 10]} />
            <meshStandardMaterial color="#F2C037" metalness={0.94} roughness={0.18} />
          </mesh>
          <mesh position={[0, 0.25, 0]}>
            <coneGeometry args={[0.1, 0.36, 10]} />
            <meshStandardMaterial color="#FFD664" metalness={0.94} roughness={0.16} />
          </mesh>
        </group>
      ))}

      {/* Traditional carved arch lintel medallion above doors */}
      <mesh position={[0, 6.72, 1.02]}>
        <torusGeometry args={[0.58, 0.08, 10, 24]} />
        <meshStandardMaterial color={BRAND_PALETTE.marigold} metalness={0.86} roughness={0.25} />
      </mesh>
      <mesh position={[0, 6.72, 0.99]}>
        <circleGeometry args={[0.54, 24]} />
        <meshStandardMaterial color={BRAND_PALETTE.deepAubergine} roughness={0.45} />
      </mesh>

      {/* Hanging marigold & jasmine toranam festoons across gateway */}
      <FloralGarland start={[-2.95, 6.5, 1.25]} end={[0, 6.38, 1.32]} sag={0.72} count={20} palette="mixed" />
      <FloralGarland start={[0, 6.38, 1.32]} end={[2.95, 6.5, 1.25]} sag={0.72} count={20} palette="mixed" />
      <FloralGarland start={[-5.6, 6.5, 1.3]} end={[-3.2, 6.45, 1.3]} sag={0.55} count={16} palette="marigold" />
      <FloralGarland start={[3.2, 6.45, 1.3]} end={[5.6, 6.5, 1.3]} sag={0.55} count={16} palette="marigold" />
      <JasmineCurtain position={[-4.45, 6.35, 1.35]} width={2.1} height={1.45} strands={9} />
      <JasmineCurtain position={[4.45, 6.35, 1.35]} width={2.1} height={1.45} strands={9} />

      {/* Hanging brass temple bells flanking the doorway */}
      <HangingBell position={[-2.35, 6.4, 1.4]} chainLength={0.95} scale={1.15} />
      <HangingBell position={[2.35, 6.4, 1.4]} chainLength={0.95} scale={1.15} />

      {/* PIVOTED MASSIVE CARVED TEAKWOOD DOORS */}
      <group ref={leftDoorPivot} position={[-doorWidth, 0.38, -0.05]}>
        {renderDoorLeaf(true)}
      </group>
      <group ref={rightDoorPivot} position={[doorWidth, 0.38, -0.05]}>
        {renderDoorLeaf(false)}
      </group>

      {/* Warm golden seam light glowing softly from within the temple courtyard */}
      <mesh ref={seamGlowRef} position={[0, 3.4, 0.14]}>
        <planeGeometry args={[0.16, 6.0]} />
        <meshBasicMaterial
          color="#FFD36B"
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <primitive object={spillTarget} />
      <spotLight
        ref={lightSpillRef}
        position={[0, 4.6, -2.5]}
        color="#FFBE50"
        intensity={2.5}
        distance={26}
        angle={0.8}
        penumbra={0.9}
        target={spillTarget}
      />

      {/* Tall glowing Kuthu Vilakku brass oil lamps flanking steps */}
      <KuthuVilakku
        position={[-3.35, 0.16, 2.55]}
        scale={1.35}
        textures={textures}
        withLight
        lightIntensity={4.2}
        lightDistance={13}
      />
      <KuthuVilakku
        position={[3.35, 0.16, 2.55]}
        scale={1.35}
        textures={textures}
        withLight
        lightIntensity={4.2}
        lightDistance={13}
      />

      {/* Auspicious banana trees & brass flower urulis at the gateway */}
      <BananaTree position={[-5.1, 0.16, 2.45]} scale={1.08} rotationY={0.4} />
      <BananaTree position={[5.1, 0.16, 2.45]} scale={1.08} rotationY={-0.4} />
      <BrassUruli position={[-2.2, 0.16, 3.15]} scale={0.95} />
      <BrassUruli position={[2.2, 0.16, 3.15]} scale={0.95} />
    </group>
  );
};
