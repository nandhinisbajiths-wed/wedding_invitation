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
} from './Props';

interface PavilionProps {
  textures: TextureSet;
}

/**
 * Event 2: Haldi Ceremony Pavilion (RIGHT side of courtyard, centered at [+4.8, 0, -22.2]).
 * Distinctly joyful and sunlit: overflowing marigold curtains, flowing yellow silk
 * drapes, brass turmeric vessels, circular sunlit dais, woven mats, and warm golden rays.
 */
export const HaldiPavilion: React.FC<PavilionProps> = ({ textures }) => {
  const chandelierRef = useRef<THREE.Group>(null);
  const drapeRefs = useRef<Array<THREE.Mesh | null>>([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (chandelierRef.current) {
      chandelierRef.current.rotation.y = t * 0.14;
    }
    drapeRefs.current.forEach((m, i) => {
      if (!m) return;
      m.rotation.z = Math.sin(t * 1.15 + i * 1.1) * 0.04;
    });
  });

  return (
    <group position={[4.8, 0, -22.2]} rotation={[0, -Math.PI * 0.36, 0]}>
      {/* Stepped sunlit circular & square ceremonial platform */}
      <mesh position={[0, 0.14, 0]} receiveShadow castShadow>
        <boxGeometry args={[6.4, 0.28, 5.2]} />
        <meshStandardMaterial color="#f2dfb3" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.3, 0]} receiveShadow>
        <cylinderGeometry args={[2.55, 2.7, 0.18, 32]} />
        <meshStandardMaterial
          map={textures.marigoldFabricMap}
          color={BRAND_PALETTE.marigold}
          roughness={0.68}
        />
      </mesh>
      {/* Ice Silver inlaid central lotus mat */}
      <mesh position={[0, 0.405, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[1.95, 32]} />
        <meshStandardMaterial color="#EAE7DF" roughness={0.76} />
      </mesh>
      <mesh position={[0, 0.41, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.65, 1.85, 32]} />
        <meshStandardMaterial color={BRAND_PALETTE.deepAubergine} roughness={0.65} />
      </mesh>
      {/* Front step */}
      <mesh position={[0, 0.07, 2.8]} receiveShadow>
        <boxGeometry args={[3.4, 0.14, 0.72]} />
        <meshStandardMaterial color="#e5cd94" roughness={0.6} />
      </mesh>

      {/* Four tall bamboo-and-brass marigold wrapped canopy posts */}
      {[
        [-2.65, -2.0],
        [2.65, -2.0],
        [-2.65, 2.0],
        [2.65, 2.0],
      ].map(([px, pz], idx) => (
        <group key={idx} position={[px, 0.28, pz]}>
          <mesh position={[0, 2.1, 0]} castShadow>
            <cylinderGeometry args={[0.14, 0.16, 4.2, 12]} />
            <meshStandardMaterial color="#D4A236" roughness={0.35} metalness={0.72} />
          </mesh>
          {/* Spiral marigold rings clinging up each post */}
          {[0.5, 1.1, 1.7, 2.3, 2.9, 3.5].map((ry, ri) => (
            <mesh key={ry} position={[0, ry, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.18, 0.075, 8, 12]} />
              <meshStandardMaterial
                color={ri % 2 === 0 ? BRAND_PALETTE.marigold : ri === 3 ? BRAND_PALETTE.jasmine : '#E68A00'}
                roughness={0.78}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Sunlit yellow saffron silk canopy frame */}
      <mesh position={[0, 4.5, 0]} castShadow>
        <boxGeometry args={[6.1, 0.24, 4.8]} />
        <meshStandardMaterial color={BRAND_PALETTE.marigold} roughness={0.58} />
      </mesh>
      {/* Draped saffron & ivory translucent fabric roof swags */}
      <mesh position={[0, 4.72, 0]}>
        <boxGeometry args={[5.8, 0.16, 4.5]} />
        <meshStandardMaterial color="#FCE08B" roughness={0.62} />
      </mesh>

      {/* Flowing vertical marigold silk drapes framing the corners */}
      {[-2.35, -1.55, 1.55, 2.35].map((dx, i) => (
        <mesh
          key={dx}
          ref={(el) => {
            drapeRefs.current[i] = el;
          }}
          position={[dx, 2.45, -1.95]}
          castShadow
        >
          <boxGeometry args={[0.58, 3.9, 0.08]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#EAAA00' : '#F6CC44'}
            roughness={0.65}
            emissive="#8F5C00"
            emissiveIntensity={0.14}
          />
        </mesh>
      ))}

      {/* Iconic dense backdrop wall of fresh cascading Marigold garlands */}
      <JasmineCurtain position={[0, 4.42, -2.05]} width={5.0} height={3.65} strands={22} tipColor="#E67A00" />
      <mesh position={[0, 2.45, -2.18]}>
        <boxGeometry args={[5.2, 4.0, 0.12]} />
        <meshStandardMaterial
          map={textures.marigoldFabricMap}
          color="#F0AA00"
          roughness={0.72}
        />
      </mesh>
      {/* Central aubergine & gold circular mandala medallion on marigold wall */}
      <mesh position={[0, 2.75, -2.09]}>
        <torusGeometry args={[1.05, 0.08, 10, 32]} />
        <meshStandardMaterial color={BRAND_PALETTE.deepAubergine} roughness={0.48} />
      </mesh>
      <mesh position={[0, 2.75, -2.11]}>
        <circleGeometry args={[0.98, 28]} />
        <meshStandardMaterial color={BRAND_PALETTE.iceSilver} roughness={0.5} />
      </mesh>

      {/* Suspended overhead marigold chandelier ring */}
      <group ref={chandelierRef} position={[0, 4.25, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.3, 0.12, 10, 24]} />
          <meshStandardMaterial color={BRAND_PALETTE.marigold} roughness={0.68} />
        </mesh>
        <JasmineCurtain position={[0, 0, 0]} width={2.3} height={0.95} strands={10} tipColor="#D97200" />
      </group>

      {/* Front & side festive marigold garlands */}
      <FloralGarland start={[-2.65, 4.4, 2.02]} end={[2.65, 4.4, 2.02]} sag={0.68} count={26} palette="marigold" />
      <FloralGarland start={[-2.65, 4.35, -2.0]} end={[-2.65, 4.35, 2.0]} sag={0.52} count={20} palette="marigold" />
      <FloralGarland start={[2.65, 4.35, -2.0]} end={[2.65, 4.35, 2.0]} sag={0.52} count={20} palette="marigold" />

      {/* Traditional ceremonial bride & groom low Haldi wooden stools (Peetas) */}
      {[-0.82, 0.82].map((sx) => (
        <group key={sx} position={[sx, 0.4, -0.35]}>
          <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.1, 0.36, 0.84]} />
            <meshStandardMaterial color={BRAND_PALETTE.teakMid} roughness={0.52} />
          </mesh>
          {/* Plush marigold & aubergine cushion */}
          <mesh position={[0, 0.4, 0]}>
            <boxGeometry args={[0.98, 0.14, 0.72]} />
            <meshStandardMaterial color={BRAND_PALETTE.marigoldSoft} roughness={0.78} />
          </mesh>
          {/* Velvet bolster */}
          <mesh position={[0, 0.56, -0.24]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.13, 0.13, 0.76, 12]} />
            <meshStandardMaterial color={BRAND_PALETTE.deepAubergine} roughness={0.72} />
          </mesh>
        </group>
      ))}

      {/* Large hammered brass & copper Urulis overflowing with bright Turmeric paste */}
      <group position={[0, 0.4, 0.85]}>
        <BrassUruli position={[0, 0, 0]} scale={0.95} flowerColor="#FFD500" />
        {/* Turmeric paste mound dome */}
        <mesh position={[0, 0.33, 0]}>
          <cylinderGeometry args={[0.42, 0.46, 0.08, 20]} />
          <meshStandardMaterial color="#F2B800" roughness={0.62} />
        </mesh>
      </group>
      {/* Flanking stacked ceremonial brass Kalasam pots */}
      {[-1.78, 1.78].map((kx) => (
        <group key={kx} position={[kx, 0.4, 0.5]}>
          <mesh position={[0, 0.24, 0]} castShadow>
            <sphereGeometry args={[0.3, 16, 14]} />
            <meshStandardMaterial color="#D69E2B" metalness={0.88} roughness={0.26} />
          </mesh>
          <mesh position={[0, 0.52, 0]}>
            <cylinderGeometry args={[0.15, 0.18, 0.16, 14]} />
            <meshStandardMaterial color="#E6B43E" metalness={0.9} roughness={0.24} />
          </mesh>
          {/* Fresh marigold crown */}
          <mesh position={[0, 0.65, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.16, 0.065, 8, 12]} />
            <meshStandardMaterial color={BRAND_PALETTE.marigold} roughness={0.78} />
          </mesh>
        </group>
      ))}

      {/* Bright floor marigold flower baskets flanking steps */}
      <BrassUruli position={[-1.55, 0.28, 2.08]} scale={0.78} flowerColor="#FFA800" />
      <BrassUruli position={[1.55, 0.28, 2.08]} scale={0.78} flowerColor="#FFD426" />
      <KuthuVilakku position={[-2.95, 0, 2.35]} scale={0.95} textures={textures} />
      <KuthuVilakku position={[2.95, 0, 2.35]} scale={0.95} textures={textures} />
      <BananaTree position={[-3.25, 0, -1.6]} scale={0.96} rotationY={0.7} />
      <BananaTree position={[3.25, 0, -1.6]} scale={0.96} rotationY={-0.7} />

      {/* Warm sunlit golden turmeric radiance */}
      <pointLight
        position={[0, 3.6, 0.8]}
        color="#FFD056"
        intensity={13.5}
        distance={14}
        decay={2}
      />
      <pointLight
        position={[0, 1.5, -1.3]}
        color="#FFAE19"
        intensity={5.0}
        distance={8}
        decay={2}
      />
    </group>
  );
};
