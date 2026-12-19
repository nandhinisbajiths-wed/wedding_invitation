import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BRAND_PALETTE } from '../config/weddingConfig';
import type { TextureSet } from './textures';
import {
  BananaTree,
  BrassUruli,
  FloralGarland,
  JasmineCurtain,
  KuthuVilakku,
  TemplePillar,
} from './Props';

interface PavilionProps {
  textures: TextureSet;
}

/**
 * Event 1: Mehendi Ceremony Pavilion (LEFT side of courtyard, centered at [-4.8, 0, -7.2]).
 * Features verdant greenery, lush jasmine curtains, Deep Aubergine silk canopy,
 * gently swaying carved oonjal swing, low embroidered bolsters, brass urulis,
 * ornamental garden chatris, and warm inviting lantern lighting.
 */
export const MehendiPavilion: React.FC<PavilionProps> = ({ textures }) => {
  const swingRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!swingRef.current) return;
    swingRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.85) * 0.045;
  });

  return (
    <group position={[-4.8, 0, -7.2]} rotation={[0, Math.PI * 0.36, 0]}>
      {/* Raised octagonal-inspired heritage stone & emerald rug platform */}
      <mesh position={[0, 0.14, 0]} receiveShadow castShadow>
        <boxGeometry args={[6.4, 0.28, 5.2]} />
        <meshStandardMaterial
          map={textures.graniteMap}
          bumpMap={textures.graniteBump}
          bumpScale={0.04}
          roughness={0.62}
          color="#b8b0b6"
        />
      </mesh>
      {/* Front ceremonial step facing the camera walkway */}
      <mesh position={[0, 0.07, 2.8]} receiveShadow>
        <boxGeometry args={[3.4, 0.14, 0.72]} />
        <meshStandardMaterial color="#a69ba3" roughness={0.65} />
      </mesh>
      {/* Woven emerald & Deep Aubergine carpet inset */}
      <mesh position={[0, 0.295, 0]} receiveShadow>
        <boxGeometry args={[5.4, 0.03, 4.3]} />
        <meshStandardMaterial
          map={textures.aubergineFabricMap}
          color="#4c2d52"
          roughness={0.82}
        />
      </mesh>
      {/* Marigold border trim around carpet */}
      <mesh position={[0, 0.29, 0]}>
        <boxGeometry args={[5.62, 0.02, 4.52]} />
        <meshStandardMaterial color={BRAND_PALETTE.marigold} roughness={0.65} />
      </mesh>

      {/* Four carved teak/granite pavilion pillars */}
      {[
        [-2.6, -2.0],
        [2.6, -2.0],
        [-2.6, 2.0],
        [2.6, 2.0],
      ].map(([px, pz], idx) => (
        <TemplePillar
          key={idx}
          position={[px, 0.28, pz]}
          height={4.0}
          thickness={0.34}
          textures={textures}
        />
      ))}

      {/* Draped Deep Aubergine & emerald canopy roof */}
      <mesh position={[0, 4.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[6.2, 0.36, 5.0]} />
        <meshStandardMaterial color={BRAND_PALETTE.deepAubergine} roughness={0.6} />
      </mesh>
      <mesh position={[0, 4.78, 0]} castShadow>
        <coneGeometry args={[3.9, 1.35, 4]} />
        <meshStandardMaterial
          map={textures.aubergineFabricMap}
          color="#4f1847"
          roughness={0.65}
        />
      </mesh>
      {/* Brass roof finial */}
      <mesh position={[0, 5.56, 0]}>
        <sphereGeometry args={[0.14, 12, 10]} />
        <meshStandardMaterial color={BRAND_PALETTE.marigold} metalness={0.92} roughness={0.22} />
      </mesh>
      {/* Gilded canopy edge valence */}
      <mesh position={[0, 4.24, 0]}>
        <boxGeometry args={[6.3, 0.14, 5.1]} />
        <meshStandardMaterial color={BRAND_PALETTE.marigold} metalness={0.76} roughness={0.32} />
      </mesh>

      {/* Back backdrop silk drape framed with jasmine greenery */}
      <mesh position={[0, 2.25, -2.18]} receiveShadow>
        <boxGeometry args={[5.0, 3.6, 0.08]} />
        <meshStandardMaterial
          color="#234832"
          roughness={0.78}
        />
      </mesh>
      {/* Scalloped Deep Aubergine central drape */}
      <mesh position={[0, 2.25, -2.1]}>
        <boxGeometry args={[2.6, 3.55, 0.08]} />
        <meshStandardMaterial map={textures.silkBackdropMap} roughness={0.65} />
      </mesh>

      {/* Lush floral curtains hanging from pavilion eaves */}
      <JasmineCurtain position={[0, 4.2, 2.02]} width={4.8} height={1.15} strands={18} tipColor="#EAAA00" />
      <JasmineCurtain position={[0, 4.2, -2.0]} width={4.8} height={2.8} strands={16} tipColor="#72B572" />
      <JasmineCurtain position={[-2.62, 4.2, 0]} width={3.6} height={1.7} strands={12} rotationY={Math.PI / 2} tipColor="#EAAA00" />
      <JasmineCurtain position={[2.62, 4.2, 0]} width={3.6} height={1.7} strands={12} rotationY={Math.PI / 2} tipColor="#EAAA00" />

      {/* Festive floral garlands crisscrossing the interior & front eaves */}
      <FloralGarland start={[-2.6, 4.15, 2.06]} end={[2.6, 4.15, 2.06]} sag={0.58} count={24} palette="jasmine" />
      <FloralGarland start={[-2.6, 4.1, -2.0]} end={[2.6, 4.1, -2.0]} sag={0.45} count={22} palette="mixed" />

      {/* Iconic Traditional South Indian Oonjal (Bride's Mehendi Swing) */}
      <group ref={swingRef} position={[0, 4.12, -0.35]}>
        {/* Brass suspension chains */}
        {[-1.08, 1.08].map((x) => (
          <React.Fragment key={x}>
            <mesh position={[x, -1.45, -0.32]}>
              <cylinderGeometry args={[0.022, 0.022, 2.9, 6]} />
              <meshStandardMaterial color={BRAND_PALETTE.goldBrass} metalness={0.9} roughness={0.25} />
            </mesh>
            <mesh position={[x, -1.45, 0.32]}>
              <cylinderGeometry args={[0.022, 0.022, 2.9, 6]} />
              <meshStandardMaterial color={BRAND_PALETTE.goldBrass} metalness={0.9} roughness={0.25} />
            </mesh>
            {/* Side garland wrapping chains */}
            <FloralGarland start={[x, -0.1, 0.32]} end={[x, -2.75, 0.32]} sag={0.18} count={14} radius={0.075} palette="jasmine" sway={false} />
          </React.Fragment>
        ))}

        {/* Carved teakwood swing bench */}
        <mesh position={[0, -2.92, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.55, 0.14, 1.05]} />
          <meshStandardMaterial color={BRAND_PALETTE.teakMid} roughness={0.52} />
        </mesh>
        {/* Ornamental swing backrest */}
        <mesh position={[0, -2.42, -0.46]} castShadow>
          <boxGeometry args={[2.5, 0.82, 0.1]} />
          <meshStandardMaterial color={BRAND_PALETTE.teakDark} roughness={0.52} />
        </mesh>
        {/* Velvet aubergine cushion & golden bolsters */}
        <mesh position={[0, -2.78, 0.02]}>
          <boxGeometry args={[2.28, 0.16, 0.86]} />
          <meshStandardMaterial color={BRAND_PALETTE.deepAubergine} roughness={0.78} />
        </mesh>
        {[-0.95, 0.95].map((bx) => (
          <mesh key={bx} position={[bx, -2.58, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 0.72, 12]} />
            <meshStandardMaterial color={BRAND_PALETTE.marigold} roughness={0.72} />
          </mesh>
        ))}
        {/* Embroidered throw pillows */}
        {[-0.5, 0, 0.5].map((px, i) => (
          <mesh key={px} position={[px, -2.52, -0.3]} rotation={[-0.25, 0, 0]}>
            <boxGeometry args={[0.42, 0.36, 0.14]} />
            <meshStandardMaterial
              color={i === 1 ? '#579658' : i === 0 ? BRAND_PALETTE.marigoldSoft : BRAND_PALETTE.iceSilver}
              roughness={0.75}
            />
          </mesh>
        ))}
      </group>

      {/* Low Mehendi seating bolsters & henna brass tray table */}
      {[-1.78, 1.78].map((sx) => (
        <group key={sx} position={[sx, 0.3, 0.85]}>
          <mesh position={[0, 0.12, 0]} castShadow>
            <cylinderGeometry args={[0.52, 0.55, 0.24, 16]} />
            <meshStandardMaterial color={sx < 0 ? '#2E6242' : BRAND_PALETTE.deepAubergine} roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.26, 0]}>
            <cylinderGeometry args={[0.48, 0.5, 0.05, 16]} />
            <meshStandardMaterial color={BRAND_PALETTE.marigold} roughness={0.68} />
          </mesh>
        </group>
      ))}
      {/* Brass henna platter table */}
      <group position={[0, 0.3, 1.2]}>
        <mesh position={[0, 0.24, 0]} castShadow>
          <cylinderGeometry args={[0.48, 0.36, 0.48, 16]} />
          <meshStandardMaterial color={BRAND_PALETTE.teakMid} roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.54, 0.54, 0.04, 20]} />
          <meshStandardMaterial color={BRAND_PALETTE.goldBrass} metalness={0.9} roughness={0.25} />
        </mesh>
        {/* Small henna bowls */}
        {[-0.18, 0.18, 0].map((bx, i) => (
          <mesh key={i} position={[bx, 0.56, i === 2 ? -0.18 : 0.12]}>
            <cylinderGeometry args={[0.1, 0.07, 0.09, 12]} />
            <meshStandardMaterial color={i === 2 ? '#3F6A2E' : '#C9982E'} roughness={0.4} metalness={0.45} />
          </mesh>
        ))}
      </group>

      {/* Ornamental decorative Indian umbrellas (Chatris) */}
      {[-2.35, 2.35].map((ux, idx) => (
        <group key={ux} position={[ux, 0.28, 2.35]}>
          <mesh position={[0, 1.45, 0]}>
            <cylinderGeometry args={[0.04, 0.05, 2.9, 8]} />
            <meshStandardMaterial color={BRAND_PALETTE.goldBrass} metalness={0.85} roughness={0.3} />
          </mesh>
          <mesh position={[0, 2.92, 0]} castShadow>
            <coneGeometry args={[0.92, 0.48, 12]} />
            <meshStandardMaterial
              color={idx === 0 ? '#2D6C43' : BRAND_PALETTE.deepAubergine}
              roughness={0.62}
            />
          </mesh>
          <mesh position={[0, 2.68, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.9, 0.045, 8, 16]} />
            <meshStandardMaterial color={BRAND_PALETTE.marigold} roughness={0.55} />
          </mesh>
        </group>
      ))}

      {/* Lush foliage & welcoming brass props */}
      <BananaTree position={[-3.15, 0, -1.6]} scale={0.95} rotationY={0.8} />
      <BananaTree position={[3.15, 0, -1.6]} scale={0.95} rotationY={-0.6} />
      <BrassUruli position={[-1.45, 0.28, 2.1]} scale={0.78} flowerColor="#E87BA4" />
      <BrassUruli position={[1.45, 0.28, 2.1]} scale={0.78} flowerColor={BRAND_PALETTE.marigold} />
      <KuthuVilakku position={[-2.95, 0, 2.4]} scale={0.92} textures={textures} />
      <KuthuVilakku position={[2.95, 0, 2.4]} scale={0.92} textures={textures} />

      {/* Warm inviting garden pavilion glow */}
      <pointLight
        position={[0, 3.2, 0.6]}
        color="#FFCA7A"
        intensity={10.5}
        distance={13}
        decay={2}
      />
      <pointLight
        position={[-1.6, 2.2, -1.1]}
        color="#7AC584"
        intensity={3.6}
        distance={8}
        decay={2}
      />
    </group>
  );
};
