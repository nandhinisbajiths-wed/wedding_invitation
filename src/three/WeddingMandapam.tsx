import React, { useMemo, useRef } from 'react';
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

interface MandapamProps {
  textures: TextureSet;
}

/**
 * Event 3: Grand South Indian Wedding Mandapam (Centerpiece at [0, 0, -44.0]).
 * The crown jewel of the experience: elevated two-tiered granite platform, 8 carved
 * Dravidian pillars adorned with jasmine & marigold, towering gopuram-inspired vimana
 * canopy with gilded kalasams, Deep Aubergine & gold zari arch backdrop, ornate bride
 * and groom chairs, live flickering sacred homam fire altar, hanging brass bells,
 * ceremonial banana trees, and flanking guest seating benches.
 */
export const WeddingMandapam: React.FC<MandapamProps> = ({ textures }) => {
  const flameOuter = useRef<THREE.Mesh>(null);
  const flameInner = useRef<THREE.Mesh>(null);
  const fireLight = useRef<THREE.PointLight>(null);
  const stageSpotTarget = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(0, 2.2, 0);
    return obj;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const flicker = 0.92 + Math.sin(t * 9.5) * 0.1 + Math.sin(t * 17.3) * 0.06;
    if (flameOuter.current) {
      flameOuter.current.scale.set(0.95 + Math.sin(t * 11) * 0.06, flicker * 1.05, 0.95 + Math.cos(t * 10) * 0.06);
    }
    if (flameInner.current) {
      flameInner.current.scale.set(0.92, flicker * 1.15, 0.92);
    }
    if (fireLight.current) {
      fireLight.current.intensity = 5.5 + Math.sin(t * 10.5) * 1.2 + Math.cos(t * 16.0) * 0.6;
    }
  });

  const pillarXs = [-4.2, -1.65, 1.65, 4.2];
  const pillarZs = [2.95, -2.95];

  return (
    <group position={[0, 0, -44.0]}>
      {/* Grand lower granite dais */}
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <boxGeometry args={[12.4, 0.44, 9.2]} />
        <meshStandardMaterial
          map={textures.graniteMap}
          bumpMap={textures.graniteBump}
          bumpScale={0.05}
          color="#b9abb3"
          roughness={0.58}
        />
      </mesh>
      {/* Upper ceremonial marble-veined Ice Silver mandapam floor */}
      <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
        <boxGeometry args={[10.4, 0.26, 7.6]} />
        <meshStandardMaterial
          map={textures.courtyardMap}
          bumpMap={textures.courtyardBump}
          bumpScale={0.025}
          color={BRAND_PALETTE.iceSilver}
          roughness={0.32}
          metalness={0.14}
        />
      </mesh>
      {/* Gilded marigold trim along dais edge */}
      <mesh position={[0, 0.69, 3.82]}>
        <boxGeometry args={[10.5, 0.07, 0.1]} />
        <meshStandardMaterial color={BRAND_PALETTE.marigold} metalness={0.85} roughness={0.28} />
      </mesh>

      {/* Wide ceremonial steps leading onto the Mandapam */}
      <mesh position={[0, 0.14, 5.25]} receiveShadow>
        <boxGeometry args={[5.4, 0.28, 1.5]} />
        <meshStandardMaterial color="#a698a0" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.36, 4.55]} receiveShadow>
        <boxGeometry args={[4.4, 0.24, 1.05]} />
        <meshStandardMaterial color="#cfc8ce" roughness={0.48} />
      </mesh>
      {/* Deep Aubergine silk carpet across stage */}
      <mesh position={[0, 0.7, 0.2]} receiveShadow>
        <boxGeometry args={[6.8, 0.03, 5.6]} />
        <meshStandardMaterial map={textures.aubergineFabricMap} roughness={0.75} />
      </mesh>

      {/* 8 Grand Carved Temple Pillars */}
      {pillarZs.map((pz) =>
        pillarXs.map((px) => (
          <group key={`${px}-${pz}`}>
            <TemplePillar
              position={[px, 0.69, pz]}
              height={5.6}
              thickness={0.48}
              textures={textures}
            />
            {/* Wrap front pillars with lush marigold & jasmine garlands */}
            {pz > 0 && (
              <>
                <FloralGarland
                  start={[px - 0.26, 5.2, pz + 0.22]}
                  end={[px + 0.26, 3.8, pz + 0.22]}
                  sag={0.18}
                  count={12}
                  radius={0.085}
                  palette="jasmine"
                  sway={false}
                />
                <FloralGarland
                  start={[px + 0.26, 3.8, pz + 0.22]}
                  end={[px - 0.26, 2.4, pz + 0.22]}
                  sag={0.18}
                  count={12}
                  radius={0.085}
                  palette="marigold"
                  sway={false}
                />
              </>
            )}
          </group>
        ))
      )}

      {/* Heavy ornate entablature beam & overhanging eaves */}
      <mesh position={[0, 6.58, 0]} castShadow receiveShadow>
        <boxGeometry args={[10.8, 0.72, 7.6]} />
        <meshStandardMaterial
          map={textures.gopuramBandMap}
          bumpMap={textures.graniteBump}
          bumpScale={0.05}
          roughness={0.55}
        />
      </mesh>
      <mesh position={[0, 7.04, 0]} castShadow>
        <boxGeometry args={[11.4, 0.28, 8.2]} />
        <meshStandardMaterial color={BRAND_PALETTE.deepAubergine} roughness={0.48} />
      </mesh>
      <mesh position={[0, 7.22, 0]}>
        <boxGeometry args={[11.6, 0.12, 8.4]} />
        <meshStandardMaterial color={BRAND_PALETTE.marigold} metalness={0.86} roughness={0.26} />
      </mesh>

      {/* Stepped Temple Vimana Roof & Gilded Kalasam Finials */}
      {[
        { w: 8.8, h: 1.15, d: 6.2, y: 7.85 },
        { w: 6.6, h: 1.05, d: 4.5, y: 8.95 },
        { w: 4.4, h: 0.9, d: 3.1, y: 9.95 },
      ].map((t, idx) => (
        <group key={idx} position={[0, t.y, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[t.w, t.h, t.d]} />
            <meshStandardMaterial
              map={textures.gopuramBandMap}
              color={idx % 2 === 0 ? '#ede4ea' : '#f4d99b'}
              roughness={0.56}
            />
          </mesh>
          <mesh position={[0, t.h / 2 + 0.08, 0]}>
            <boxGeometry args={[t.w + 0.35, 0.16, t.d + 0.3]} />
            <meshStandardMaterial color={BRAND_PALETTE.marigold} metalness={0.8} roughness={0.3} />
          </mesh>
        </group>
      ))}
      {/* Central octagonal dome (shikhara) & crown Kalasam */}
      <mesh position={[0, 10.95, 0]} castShadow>
        <cylinderGeometry args={[0.55, 1.45, 1.25, 8]} />
        <meshStandardMaterial color={BRAND_PALETTE.deepAubergine} roughness={0.42} metalness={0.38} />
      </mesh>
      <mesh position={[0, 11.78, 0]}>
        <sphereGeometry args={[0.3, 14, 12]} />
        <meshStandardMaterial color="#F2C037" metalness={0.95} roughness={0.16} />
      </mesh>
      <mesh position={[0, 12.22, 0]}>
        <coneGeometry args={[0.18, 0.65, 12]} />
        <meshStandardMaterial color="#FFD86B" metalness={0.95} roughness={0.14} />
      </mesh>

      {/* Magnificent Deep Aubergine & Gold Zari Arch Backdrop */}
      <mesh position={[0, 3.45, -2.92]} receiveShadow>
        <boxGeometry args={[8.4, 5.4, 0.24]} />
        <meshStandardMaterial map={textures.silkBackdropMap} roughness={0.62} />
      </mesh>
      {/* Recessed central royal arch frame */}
      <mesh position={[0, 3.25, -2.74]}>
        <torusGeometry args={[2.15, 0.14, 12, 36, Math.PI]} />
        <meshStandardMaterial color={BRAND_PALETTE.marigold} metalness={0.88} roughness={0.22} />
      </mesh>
      <mesh position={[0, 2.75, -2.78]}>
        <circleGeometry args={[1.65, 32]} />
        <meshStandardMaterial color="#2C0A28" roughness={0.55} />
      </mesh>
      <mesh position={[0, 2.75, -2.76]}>
        <torusGeometry args={[1.65, 0.08, 10, 36]} />
        <meshStandardMaterial color={BRAND_PALETTE.iceSilver} metalness={0.75} roughness={0.25} />
      </mesh>
      {/* Hanging cascading jasmine floral wall across the entire backdrop */}
      <JasmineCurtain position={[0, 6.08, -2.62]} width={8.0} height={1.85} strands={28} tipColor={BRAND_PALETTE.marigold} />
      <JasmineCurtain position={[-3.0, 6.08, -2.55]} width={2.2} height={4.1} strands={8} tipColor="#E67E00" />
      <JasmineCurtain position={[3.0, 6.08, -2.55]} width={2.2} height={4.1} strands={8} tipColor="#E67E00" />

      {/* Grand layered floral festoons framing the front arch of the Mandapam */}
      <FloralGarland start={[-4.2, 6.08, 3.12]} end={[-1.65, 6.08, 3.12]} sag={0.68} count={20} palette="mixed" />
      <FloralGarland start={[-1.65, 6.08, 3.12]} end={[1.65, 6.08, 3.12]} sag={0.85} count={24} palette="jasmine" />
      <FloralGarland start={[1.65, 6.08, 3.12]} end={[4.2, 6.08, 3.12]} sag={0.68} count={20} palette="mixed" />
      <FloralGarland start={[-4.2, 5.75, 3.18]} end={[4.2, 5.75, 3.18]} sag={1.25} count={36} palette="marigold" />

      {/* Hanging ceremonial brass temple bells */}
      {[-3.0, -1.0, 1.0, 3.0].map((bx) => (
        <HangingBell key={bx} position={[bx, 6.1, 2.55]} chainLength={1.05} scale={1.12} />
      ))}

      {/* Ornate Carved Royal Bride & Groom Chairs */}
      {[-1.12, 1.12].map((cx, idx) => (
        <group key={cx} position={[cx, 0.72, -1.15]}>
          {/* Gold carved frame legs & seat */}
          <mesh position={[0, 0.36, 0]} castShadow>
            <boxGeometry args={[1.05, 0.14, 0.92]} />
            <meshStandardMaterial color="#D4A236" metalness={0.88} roughness={0.26} />
          </mesh>
          <mesh position={[0, 0.48, 0]}>
            <boxGeometry args={[0.92, 0.12, 0.8]} />
            <meshStandardMaterial color={idx === 0 ? '#5C1B52' : BRAND_PALETTE.deepAubergine} roughness={0.78} />
          </mesh>
          {/* Tall throne backrest */}
          <mesh position={[0, 1.24, -0.38]} castShadow>
            <boxGeometry args={[0.98, 1.62, 0.14]} />
            <meshStandardMaterial color="#C89328" metalness={0.86} roughness={0.28} />
          </mesh>
          <mesh position={[0, 1.24, -0.31]}>
            <boxGeometry args={[0.78, 1.32, 0.08]} />
            <meshStandardMaterial color={BRAND_PALETTE.iceSilver} roughness={0.62} />
          </mesh>
          {/* Crown arch crest */}
          <mesh position={[0, 2.15, -0.36]}>
            <torusGeometry args={[0.28, 0.06, 8, 16, Math.PI]} />
            <meshStandardMaterial color={BRAND_PALETTE.marigold} metalness={0.92} roughness={0.2} />
          </mesh>
          {/* Four legs */}
          {[
            [-0.42, -0.36],
            [0.42, -0.36],
            [-0.42, 0.36],
            [0.42, 0.36],
          ].map(([lx, lz], li) => (
            <mesh key={li} position={[lx, 0.18, lz]}>
              <cylinderGeometry args={[0.045, 0.04, 0.36, 8]} />
              <meshStandardMaterial color="#D4A236" metalness={0.88} roughness={0.25} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Sacred Brick Homam Fire Altar in front of the couple */}
      <group position={[0, 0.72, 1.0]}>
        {/* Stepped ceremonial terracotta altar */}
        <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.45, 0.2, 1.45]} />
          <meshStandardMaterial color="#8A4530" roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.25, 0]} castShadow>
          <boxGeometry args={[1.06, 0.14, 1.06]} />
          <meshStandardMaterial color="#A3543A" roughness={0.78} />
        </mesh>
        {/* Glowing ember bed */}
        <mesh position={[0, 0.33, 0]}>
          <boxGeometry args={[0.72, 0.06, 0.72]} />
          <meshBasicMaterial color="#FF5C00" toneMapped={false} />
        </mesh>
        {/* Layered volumetric animated sacred flame */}
        <mesh ref={flameOuter} position={[0, 0.68, 0]}>
          <coneGeometry args={[0.26, 0.72, 10]} />
          <meshBasicMaterial color="#FF9614" transparent opacity={0.88} toneMapped={false} />
        </mesh>
        <mesh ref={flameInner} position={[0, 0.56, 0]}>
          <coneGeometry args={[0.14, 0.48, 8]} />
          <meshBasicMaterial color="#FFF0A6" transparent opacity={0.95} toneMapped={false} />
        </mesh>
        {/* Warm radiant glow sprite around fire */}
        <sprite position={[0, 0.62, 0]} scale={[2.2, 2.2, 1]}>
          <spriteMaterial
            map={textures.glowSpriteMap}
            color="#FFAE36"
            transparent
            opacity={0.7}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
        <pointLight
          ref={fireLight}
          position={[0, 0.95, 0]}
          color="#FF9F2E"
          intensity={6.0}
          distance={12}
          decay={2}
        />
      </group>

      {/* Ceremonial brass Kalasam vessels & flower platters beside altar */}
      {[-1.35, 1.35].map((vx) => (
        <group key={vx} position={[vx, 0.72, 1.0]}>
          <mesh position={[0, 0.2, 0]} castShadow>
            <sphereGeometry args={[0.22, 14, 12]} />
            <meshStandardMaterial color="#D69F2C" metalness={0.9} roughness={0.22} />
          </mesh>
          {/* Sacred coconut resting atop brass vessel */}
          <mesh position={[0, 0.46, 0]}>
            <sphereGeometry args={[0.13, 12, 10]} />
            <meshStandardMaterial color="#7B4924" roughness={0.82} />
          </mesh>
        </group>
      ))}

      {/* Auspicious grand flanking Banana Trees, Kuthu Vilakku lamps & Brass Urulis */}
      <BananaTree position={[-5.45, 0, 4.35]} scale={1.18} rotationY={0.4} />
      <BananaTree position={[5.45, 0, 4.35]} scale={1.18} rotationY={-0.4} />
      <KuthuVilakku position={[-3.35, 0.44, 4.15]} scale={1.25} textures={textures} withLight lightIntensity={4.5} lightDistance={12} />
      <KuthuVilakku position={[3.35, 0.44, 4.15]} scale={1.25} textures={textures} withLight lightIntensity={4.5} lightDistance={12} />
      <BrassUruli position={[-2.2, 0.44, 4.35]} scale={0.95} flowerColor="#E87BA4" />
      <BrassUruli position={[2.2, 0.44, 4.35]} scale={0.95} flowerColor={BRAND_PALETTE.marigold} />

      {/* Ceremonial guest seating benches flanking the central aisle before the Mandapam */}
      {[7.5, 9.8, 12.1].map((bz) => (
        <React.Fragment key={bz}>
          {[-4.2, 4.2].map((bx) => (
            <group key={`${bx}-${bz}`} position={[bx, 0, bz]}>
              {/* White & Ice Silver draped bench */}
              <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
                <boxGeometry args={[3.2, 0.14, 0.72]} />
                <meshStandardMaterial color={BRAND_PALETTE.iceSilver} roughness={0.68} />
              </mesh>
              <mesh position={[0, 0.76, -0.3]} castShadow>
                <boxGeometry args={[3.2, 0.62, 0.1]} />
                <meshStandardMaterial color={BRAND_PALETTE.deepAubergine} roughness={0.72} />
              </mesh>
              {/* Marigold sash across bench back */}
              <mesh position={[0, 0.76, -0.24]}>
                <boxGeometry args={[3.2, 0.16, 0.04]} />
                <meshStandardMaterial color={BRAND_PALETTE.marigold} roughness={0.6} />
              </mesh>
              {/* Wooden bench legs */}
              {[-1.35, 1.35].map((lx) => (
                <mesh key={lx} position={[lx, 0.22, 0]}>
                  <boxGeometry args={[0.14, 0.44, 0.66]} />
                  <meshStandardMaterial color={BRAND_PALETTE.teakDark} roughness={0.6} />
                </mesh>
              ))}
            </group>
          ))}
        </React.Fragment>
      ))}

      {/* Hero dramatic warm spotlighting bathing the Mandapam stage */}
      <primitive object={stageSpotTarget} />
      <spotLight
        position={[0, 12.2, 10.5]}
        target={stageSpotTarget}
        color="#FFE0A3"
        intensity={58}
        distance={34}
        angle={0.62}
        penumbra={0.68}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight
        position={[0, 5.2, -0.6]}
        color="#FFD27A"
        intensity={14}
        distance={18}
        decay={2}
      />
      <pointLight
        position={[-4.5, 3.8, 3.5]}
        color="#F0B53A"
        intensity={5.5}
        distance={12}
        decay={2}
      />
      <pointLight
        position={[4.5, 3.8, 3.5]}
        color="#F0B53A"
        intensity={5.5}
        distance={12}
        decay={2}
      />
    </group>
  );
};
