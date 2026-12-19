import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BRAND_PALETTE } from '../config/weddingConfig';
import type { TextureSet } from './textures';
import {
  BananaTree,
  FloralGarland,
  HangingBell,
  KuthuVilakku,
  LotusCluster,
  TemplePillar,
} from './Props';

interface CourtyardProps {
  textures: TextureSet;
}

/**
 * Continuous South Indian heritage wedding courtyard spanning from behind the temple
 * entrance (z=+19) to beyond the grand Wedding Mandapam (z=-54).
 * Features polished Ice Silver veined stone slabs, Deep Aubergine & gold zari silk
 * runner, colonnade galleries, lotus reflection channels, overhead floral garland arches,
 * swaying temple bells, brass lamps, and lush banana trees.
 */
export const Courtyard: React.FC<CourtyardProps> = ({ textures }) => {
  const waterMatLeft = useRef<THREE.MeshStandardMaterial>(null);
  const waterMatRight = useRef<THREE.MeshStandardMaterial>(null);

  const colonnadeZs = useMemo(() => [14, 7.5, 1, -5.5, -12, -18.5, -25, -31.5, -38, -44.5, -51], []);
  const garlandZs = useMemo(() => [13.5, 5.5, -13.5, -28.5], []);
  const lampZs = useMemo(() => [14.5, 8.5, 2.5, -12.8, -28.0, -35.0], []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const pulse = 0.28 + Math.sin(t * 1.4) * 0.04;
    if (waterMatLeft.current) waterMatLeft.current.roughness = pulse;
    if (waterMatRight.current) waterMatRight.current.roughness = pulse;
  });

  return (
    <group>
      {/* Vast ground apron outside and inside the temple complex */}
      <mesh position={[0, -0.04, -10]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[120, 140]} />
        <meshStandardMaterial color="#2b1725" roughness={0.92} />
      </mesh>

      {/* Main polished courtyard stone paving */}
      <mesh position={[0, 0, -16]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[28, 78]} />
        <meshStandardMaterial
          map={textures.courtyardMap}
          bumpMap={textures.courtyardBump}
          bumpScale={0.03}
          roughness={0.38}
          metalness={0.14}
          color="#dde3e8"
        />
      </mesh>

      {/* Central Deep Aubergine & Marigold gold-zari ceremonial silk aisle runner */}
      <mesh position={[0, 0.025, -10.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2.9, 60]} />
        <meshStandardMaterial
          map={textures.silkRunnerMap}
          roughness={0.62}
          metalness={0.18}
        />
      </mesh>

      {/* Brass floor edging strips along the silk runner */}
      {[-1.5, 1.5].map((x) => (
        <mesh key={x} position={[x, 0.03, -10.5]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.09, 60]} />
          <meshStandardMaterial color={BRAND_PALETTE.goldBrass} roughness={0.32} metalness={0.85} />
        </mesh>
      ))}

      {/* Twin shallow lotus water reflection channels flanking the entrance courtyard */}
      {[
        { x: -3.2, mat: waterMatLeft },
        { x: 3.2, mat: waterMatRight },
      ].map(({ x, mat }, idx) => (
        <group key={idx} position={[x, 0, 9.8]}>
          {/* Carved stone basin curbing */}
          <mesh position={[0, 0.06, 0]} receiveShadow>
            <boxGeometry args={[2.1, 0.12, 13.6]} />
            <meshStandardMaterial color="#8c7d88" roughness={0.55} />
          </mesh>
          {/* Shimmering reflective water surface */}
          <mesh position={[0, 0.13, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.65, 13.0]} />
            <meshStandardMaterial
              ref={mat}
              color="#224A59"
              roughness={0.14}
              metalness={0.78}
              emissive="#102530"
              emissiveIntensity={0.45}
            />
          </mesh>
          <LotusCluster position={[0, 0.135, -3.5]} />
          <LotusCluster position={[0.08, 0.135, 0.8]} />
          <LotusCluster position={[-0.08, 0.135, 4.2]} />
        </group>
      ))}

      {/* Flanking Dravidian colonnade corridors & perimeter walls */}
      {[-1, 1].map((side) => (
        <group key={side}>
          {/* Corridor raised granite platform */}
          <mesh position={[side * 10.6, 0.16, -18]} receiveShadow>
            <boxGeometry args={[5.4, 0.32, 74]} />
            <meshStandardMaterial
              map={textures.graniteMap}
              bumpMap={textures.graniteBump}
              bumpScale={0.04}
              color="#a696a0"
              roughness={0.7}
            />
          </mesh>
          {/* Outer perimeter temple wall */}
          <mesh position={[side * 13.2, 3.8, -18]} receiveShadow castShadow>
            <boxGeometry args={[1.1, 7.6, 76]} />
            <meshStandardMaterial
              map={textures.graniteMap}
              bumpMap={textures.graniteBump}
              bumpScale={0.06}
              color="#7a6476"
              roughness={0.78}
            />
          </mesh>
          {/* Colonnade flat temple roof cornice */}
          <mesh position={[side * 10.6, 5.75, -18]} castShadow receiveShadow>
            <boxGeometry args={[6.1, 0.65, 74.5]} />
            <meshStandardMaterial color={BRAND_PALETTE.deepAubergine} roughness={0.58} />
          </mesh>
          <mesh position={[side * 7.85, 5.45, -18]}>
            <boxGeometry args={[0.25, 0.2, 74.5]} />
            <meshStandardMaterial color={BRAND_PALETTE.marigold} roughness={0.35} metalness={0.78} />
          </mesh>

          {/* Rhythmic carved temple pillars lining both courtyard edges */}
          {colonnadeZs.map((z) => (
            <TemplePillar
              key={`${side}-${z}`}
              position={[side * 8.4, 0.32, z]}
              height={5.15}
              thickness={0.44}
              textures={textures}
            />
          ))}

          {/* Colonnade floral garlands between pillars */}
          {colonnadeZs.slice(0, -1).map((z, idx) => (
            <FloralGarland
              key={`fg-${side}-${z}`}
              start={[side * 8.3, 4.9, z]}
              end={[side * 8.3, 4.9, colonnadeZs[idx + 1]]}
              sag={0.78}
              count={18}
              palette={idx % 2 === 0 ? 'mixed' : 'marigold'}
            />
          ))}
        </group>
      ))}

      {/* Grand back enclosure wall framing the horizon behind the Mandapam */}
      <mesh position={[0, 4.4, -55.2]} receiveShadow>
        <boxGeometry args={[28, 8.8, 1.4]} />
        <meshStandardMaterial
          map={textures.graniteMap}
          bumpMap={textures.graniteBump}
          bumpScale={0.05}
          color="#60465c"
          roughness={0.78}
        />
      </mesh>
      <mesh position={[0, 8.9, -55.2]}>
        <boxGeometry args={[28.4, 0.45, 1.7]} />
        <meshStandardMaterial color={BRAND_PALETTE.deepAubergine} roughness={0.5} />
      </mesh>
      <mesh position={[0, 9.2, -55.2]}>
        <boxGeometry args={[28.6, 0.14, 1.8]} />
        <meshStandardMaterial color={BRAND_PALETTE.marigold} roughness={0.32} metalness={0.8} />
      </mesh>

      {/* Overhead floral ceremonial arches spanning across the central courtyard */}
      {garlandZs.map((z, idx) => (
        <group key={`arch-${z}`} position={[0, 0, z]}>
          {/* Delicate brass arch columns framing the walkway */}
          <mesh position={[-5.2, 2.75, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.08, 5.5, 10]} />
            <meshStandardMaterial color={BRAND_PALETTE.goldBrass} roughness={0.3} metalness={0.85} />
          </mesh>
          <mesh position={[5.2, 2.75, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.08, 5.5, 10]} />
            <meshStandardMaterial color={BRAND_PALETTE.goldBrass} roughness={0.3} metalness={0.85} />
          </mesh>
          {/* Draped marigold/jasmine canopy garland overhead */}
          <FloralGarland
            start={[-5.2, 5.4, 0]}
            end={[5.2, 5.4, 0]}
            sag={idx % 2 === 0 ? 0.65 : 0.9}
            count={30}
            palette={idx % 2 === 0 ? 'mixed' : 'jasmine'}
          />
          <FloralGarland
            start={[-5.2, 5.05, 0.18]}
            end={[5.2, 5.05, 0.18]}
            sag={1.15}
            count={26}
            palette="marigold"
          />
          <HangingBell position={[-3.0, 5.25, 0]} chainLength={0.75} scale={0.78} />
          <HangingBell position={[3.0, 5.25, 0]} chainLength={0.75} scale={0.78} />
        </group>
      ))}

      {/* Processional brass Kuthu Vilakku oil lamps flanking the silk aisle */}
      {lampZs.map((z, idx) => (
        <React.Fragment key={`lamps-${z}`}>
          <KuthuVilakku
            position={[-1.95, 0, z]}
            scale={0.92}
            textures={textures}
            withLight={idx === 0 || idx === 5}
            lightIntensity={2.8}
            lightDistance={9}
          />
          <KuthuVilakku
            position={[1.95, 0, z]}
            scale={0.92}
            textures={textures}
            withLight={idx === 2 || idx === 5}
            lightIntensity={2.8}
            lightDistance={9}
          />
        </React.Fragment>
      ))}

      {/* Lush ceremonial banana trees framing the pathway & corners */}
      {[
        [-6.6, 15.6],
        [6.6, 15.6],
        [-6.8, 3.2],
        [6.8, 3.2],
        [-6.8, -14.8],
        [6.8, -14.8],
        [-6.6, -32.2],
        [6.6, -32.2],
      ].map(([x, z], idx) => (
        <BananaTree
          key={`bt-${idx}`}
          position={[x, 0, z]}
          scale={0.9 + (idx % 3) * 0.12}
          rotationY={idx * 1.1}
        />
      ))}
    </group>
  );
};
