import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BRAND_PALETTE } from '../config/weddingConfig';
import type { TextureSet } from './textures';

interface PillarProps {
  position: [number, number, number];
  height?: number;
  thickness?: number;
  textures: TextureSet;
  brassAccents?: boolean;
  rotationY?: number;
}

export const TemplePillar: React.FC<PillarProps> = ({
  position,
  height = 5.4,
  thickness = 0.52,
  textures,
  brassAccents = true,
  rotationY = 0,
}) => {
  const shaftH = height - 1.3;
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Stepped granite plinth */}
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <boxGeometry args={[thickness * 1.65, 0.44, thickness * 1.65]} />
        <meshStandardMaterial
          map={textures.graniteMap}
          bumpMap={textures.graniteBump}
          bumpScale={0.04}
          roughness={0.78}
          color="#b2a4ab"
        />
      </mesh>
      <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
        <boxGeometry args={[thickness * 1.35, 0.24, thickness * 1.35]} />
        <meshStandardMaterial
          color={BRAND_PALETTE.deepAubergine}
          roughness={0.55}
          metalness={0.18}
        />
      </mesh>
      {brassAccents && (
        <mesh position={[0, 0.72, 0]}>
          <boxGeometry args={[thickness * 1.28, 0.08, thickness * 1.28]} />
          <meshStandardMaterial color={BRAND_PALETTE.goldBrass} roughness={0.32} metalness={0.85} />
        </mesh>
      )}
      {/* Carved octagonal temple shaft */}
      <mesh position={[0, 0.68 + shaftH / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[thickness * 0.48, thickness * 0.55, shaftH, 8]} />
        <meshStandardMaterial
          map={textures.graniteMap}
          bumpMap={textures.pillarCarvingBump}
          bumpScale={0.07}
          roughness={0.68}
          color="#cbbdc4"
        />
      </mesh>
      {/* Decorative carved middle collar */}
      <mesh position={[0, 0.68 + shaftH * 0.5, 0]}>
        <boxGeometry args={[thickness * 1.2, 0.34, thickness * 1.2]} />
        <meshStandardMaterial
          map={textures.graniteMap}
          bumpMap={textures.graniteBump}
          bumpScale={0.04}
          roughness={0.62}
          color="#d4c6cb"
        />
      </mesh>
      {brassAccents && (
        <mesh position={[0, 0.68 + shaftH * 0.5, 0]}>
          <boxGeometry args={[thickness * 1.24, 0.08, thickness * 1.24]} />
          <meshStandardMaterial color={BRAND_PALETTE.marigold} roughness={0.28} metalness={0.86} />
        </mesh>
      )}
      {/* Upper necking & flared lotus capital (potika) */}
      <mesh position={[0, height - 0.55, 0]} castShadow>
        <cylinderGeometry args={[thickness * 0.72, thickness * 0.46, 0.36, 12]} />
        <meshStandardMaterial color="#c9b4bc" roughness={0.62} />
      </mesh>
      {brassAccents && (
        <mesh position={[0, height - 0.35, 0]}>
          <cylinderGeometry args={[thickness * 0.76, thickness * 0.72, 0.09, 12]} />
          <meshStandardMaterial color={BRAND_PALETTE.goldBrass} roughness={0.28} metalness={0.86} />
        </mesh>
      )}
      {/* Dravidian corbel bracket beam */}
      <mesh position={[0, height - 0.16, 0]} castShadow>
        <boxGeometry args={[thickness * 2.15, 0.28, thickness * 1.32]} />
        <meshStandardMaterial
          map={textures.graniteMap}
          bumpMap={textures.graniteBump}
          bumpScale={0.05}
          color="#8c697f"
          roughness={0.72}
        />
      </mesh>
    </group>
  );
};

interface KuthuVilakkuProps {
  position: [number, number, number];
  scale?: number;
  textures: TextureSet;
  withLight?: boolean;
  lightIntensity?: number;
  lightDistance?: number;
}

export const KuthuVilakku: React.FC<KuthuVilakkuProps> = ({
  position,
  scale = 1,
  textures,
  withLight = false,
  lightIntensity = 2.6,
  lightDistance = 10,
}) => {
  const flameRef = useRef<THREE.Group>(null);
  const seed = useMemo(() => Math.abs(position[0] * 3.1 + position[2] * 1.7), [position]);

  useFrame((state) => {
    if (!flameRef.current) return;
    const t = state.clock.elapsedTime + seed;
    const s = 0.94 + Math.sin(t * 7.5) * 0.07 + Math.sin(t * 13.1) * 0.04;
    flameRef.current.scale.set(0.95 + Math.sin(t * 9.2) * 0.05, s, 0.95 + Math.cos(t * 8.4) * 0.05);
  });

  const brassMat = (
    <meshStandardMaterial color="#D4A236" roughness={0.26} metalness={0.9} />
  );

  return (
    <group position={position} scale={scale}>
      {/* Wide circular lotus base */}
      <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.34, 0.1, 20]} />
        {brassMat}
      </mesh>
      <mesh position={[0, 0.15, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.2, 0.12, 16]} />
        {brassMat}
      </mesh>
      {/* Turned central stem with decorative beads */}
      <mesh position={[0, 0.72, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.068, 1.06, 12]} />
        {brassMat}
      </mesh>
      {[0.4, 0.72, 1.02].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <sphereGeometry args={[0.088, 12, 10]} />
          {brassMat}
        </mesh>
      ))}
      {/* Five-wick oil bowl */}
      <mesh position={[0, 1.28, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.11, 0.14, 16]} />
        {brassMat}
      </mesh>
      {/* Finial crown (annapakshi hint) */}
      <mesh position={[0, 1.48, 0]} castShadow>
        <coneGeometry args={[0.075, 0.28, 10]} />
        {brassMat}
      </mesh>
      <mesh position={[0, 1.64, 0]}>
        <sphereGeometry args={[0.045, 10, 8]} />
        {brassMat}
      </mesh>

      {/* Flickering wicks & glow sprites */}
      <group ref={flameRef} position={[0, 1.38, 0]}>
        {[0, 1, 2, 3, 4].map((i) => {
          const ang = (i / 5) * Math.PI * 2;
          const x = Math.cos(ang) * 0.22;
          const z = Math.sin(ang) * 0.22;
          return (
            <group key={i} position={[x, 0, z]}>
              <mesh position={[0, 0.05, 0]}>
                <coneGeometry args={[0.032, 0.12, 8]} />
                <meshBasicMaterial color="#FFE28A" toneMapped={false} />
              </mesh>
              <sprite scale={[0.42, 0.42, 1]} position={[0, 0.06, 0]}>
                <spriteMaterial
                  map={textures.glowSpriteMap}
                  color="#FFBE44"
                  transparent
                  opacity={0.72}
                  depthWrite={false}
                  blending={THREE.AdditiveBlending}
                />
              </sprite>
            </group>
          );
        })}
      </group>
      {withLight && (
        <pointLight
          position={[0, 1.52, 0]}
          color="#FFB443"
          intensity={lightIntensity}
          distance={lightDistance}
          decay={2}
        />
      )}
    </group>
  );
};

interface FloralGarlandProps {
  start: [number, number, number];
  end: [number, number, number];
  sag?: number;
  count?: number;
  radius?: number;
  palette?: 'mixed' | 'marigold' | 'jasmine';
  sway?: boolean;
}

export const FloralGarland: React.FC<FloralGarlandProps> = ({
  start,
  end,
  sag = 0.85,
  count = 26,
  radius = 0.11,
  palette = 'mixed',
  sway = true,
}) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const phase = useMemo(() => (start[0] + start[2]) * 0.45, [start]);

  const { transforms, colors } = useMemo(() => {
    const p0 = new THREE.Vector3(...start);
    const p2 = new THREE.Vector3(...end);
    const mid = p0.clone().add(p2).multiplyScalar(0.5);
    mid.y -= sag;
    const curve = new THREE.QuadraticBezierCurve3(p0, mid, p2);
    const dummy = new THREE.Object3D();
    const mats: THREE.Matrix4[] = [];
    const cols: THREE.Color[] = [];

    for (let i = 0; i < count; i++) {
      const u = i / (count - 1);
      const pt = curve.getPoint(u);
      dummy.position.copy(pt);
      const s = 0.82 + Math.sin(u * Math.PI) * 0.34;
      dummy.scale.set(s, s * 0.94, s);
      dummy.updateMatrix();
      mats.push(dummy.matrix.clone());

      let hex: string;
      if (palette === 'marigold') {
        hex = i % 3 === 0 ? '#D98200' : i % 2 === 0 ? BRAND_PALETTE.marigold : '#FFCC33';
      } else if (palette === 'jasmine') {
        hex = i % 6 === 0 ? BRAND_PALETTE.marigold : BRAND_PALETTE.jasmine;
      } else {
        const mod = i % 5;
        if (mod === 0 || mod === 1) hex = BRAND_PALETTE.marigold;
        else if (mod === 2) hex = '#D97B00';
        else if (mod === 3) hex = BRAND_PALETTE.jasmine;
        else hex = '#6B1C58';
      }
      cols.push(new THREE.Color(hex));
    }
    return { transforms: mats, colors: cols };
  }, [start, end, sag, count, palette]);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    transforms.forEach((m, i) => {
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, colors[i]);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [transforms, colors]);

  useFrame((state) => {
    if (!sway || !groupRef.current) return;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.9 + phase) * 0.025;
  });

  return (
    <group ref={groupRef}>
      <instancedMesh ref={meshRef} args={[undefined, undefined, count]} castShadow={false}>
        <dodecahedronGeometry args={[radius, 0]} />
        <meshStandardMaterial roughness={0.82} metalness={0.02} />
      </instancedMesh>
    </group>
  );
};

interface JasmineCurtainProps {
  position: [number, number, number];
  width: number;
  height: number;
  strands?: number;
  rotationY?: number;
  tipColor?: string;
}

export const JasmineCurtain: React.FC<JasmineCurtainProps> = ({
  position,
  width,
  height,
  strands = 14,
  rotationY = 0,
  tipColor = BRAND_PALETTE.marigold,
}) => {
  const beadsPerStrand = 9;
  const total = strands * beadsPerStrand;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const phase = useMemo(() => position[0] * 0.7 + position[2] * 0.3, [position]);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const white = new THREE.Color('#F5F4EC');
    const tip = new THREE.Color(tipColor);
    const alt = new THREE.Color('#701F5A');
    let idx = 0;
    for (let s = 0; s < strands; s++) {
      const x = -width / 2 + (s / Math.max(1, strands - 1)) * width;
      const strandLen = height * (0.78 + Math.sin(s * 1.45) * 0.14);
      for (let b = 0; b < beadsPerStrand; b++) {
        const y = -(b / (beadsPerStrand - 1)) * strandLen;
        dummy.position.set(x, y, 0);
        const isTip = b === beadsPerStrand - 1;
        const sc = isTip ? 1.5 : 0.72 + (b % 2) * 0.18;
        dummy.scale.set(sc, sc * (isTip ? 1.1 : 1.25), sc);
        dummy.updateMatrix();
        mesh.setMatrixAt(idx, dummy.matrix);
        mesh.setColorAt(idx, isTip ? (s % 4 === 0 ? alt : tip) : white);
        idx++;
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [strands, width, height, tipColor]);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 1.05 + phase) * 0.032;
  });

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <group ref={groupRef}>
        <instancedMesh ref={meshRef} args={[undefined, undefined, total]}>
          <octahedronGeometry args={[0.068, 0]} />
          <meshStandardMaterial roughness={0.78} />
        </instancedMesh>
      </group>
    </group>
  );
};

interface BrassUruliProps {
  position: [number, number, number];
  scale?: number;
  flowerColor?: string;
}

export const BrassUruli: React.FC<BrassUruliProps> = ({
  position,
  scale = 1,
  flowerColor = BRAND_PALETTE.marigold,
}) => {
  return (
    <group position={position} scale={scale}>
      {/* Wide hammered brass bowl */}
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.62, 0.36, 0.32, 24]} />
        <meshStandardMaterial color="#C89328" roughness={0.3} metalness={0.86} />
      </mesh>
      {/* Flared rim */}
      <mesh position={[0, 0.31, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.62, 0.035, 10, 28]} />
        <meshStandardMaterial color="#E2B242" roughness={0.25} metalness={0.9} />
      </mesh>
      {/* Side handles */}
      {[-0.66, 0.66].map((x) => (
        <mesh key={x} position={[x, 0.25, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.08, 0.02, 8, 12]} />
          <meshStandardMaterial color="#D4A236" roughness={0.26} metalness={0.9} />
        </mesh>
      ))}
      {/* Shimmering water disc */}
      <mesh position={[0, 0.285, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.56, 24]} />
        <meshStandardMaterial color="#2C4F5C" roughness={0.08} metalness={0.65} />
      </mesh>
      {/* Floating blossoms */}
      {[
        [0, 0],
        [0.24, 0.12],
        [-0.22, 0.18],
        [0.18, -0.22],
        [-0.24, -0.14],
        [0.02, 0.32],
        [-0.08, -0.34],
      ].map(([x, z], idx) => (
        <mesh key={idx} position={[x, 0.31, z]}>
          <dodecahedronGeometry args={[idx === 0 ? 0.095 : 0.068, 0]} />
          <meshStandardMaterial
            color={idx === 0 ? '#E87BA4' : idx % 2 === 0 ? flowerColor : BRAND_PALETTE.jasmine}
            roughness={0.7}
          />
        </mesh>
      ))}
    </group>
  );
};

interface BananaTreeProps {
  position: [number, number, number];
  scale?: number;
  rotationY?: number;
}

export const BananaTree: React.FC<BananaTreeProps> = ({ position, scale = 1, rotationY = 0 }) => {
  const leafAngles = [0, 0.9, 1.85, 2.75, 3.65, 4.55, 5.4];
  return (
    <group position={position} scale={scale} rotation={[0, rotationY, 0]}>
      {/* Terracotta / brass ceremonial pot */}
      <mesh position={[0, 0.26, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.32, 0.22, 0.52, 14]} />
        <meshStandardMaterial color="#8A4A32" roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <torusGeometry args={[0.32, 0.03, 8, 16]} />
        <meshStandardMaterial color={BRAND_PALETTE.goldBrass} roughness={0.35} metalness={0.75} />
      </mesh>
      {/* Banana pseudo-stem */}
      <mesh position={[0, 1.65, 0]} castShadow>
        <cylinderGeometry args={[0.095, 0.16, 2.6, 10]} />
        <meshStandardMaterial color="#4B7B34" roughness={0.68} />
      </mesh>
      {/* Graceful arching broad banana leaves */}
      {leafAngles.map((a, idx) => {
        const tilt = 0.55 + (idx % 3) * 0.24;
        const len = 1.65 + (idx % 2) * 0.35;
        return (
          <group key={a} position={[0, 2.65 + (idx % 2) * 0.25, 0]} rotation={[0, a, 0]}>
            <mesh position={[0, 0.15, len * 0.48]} rotation={[tilt, 0, 0]} castShadow>
              <boxGeometry args={[0.42, 0.03, len]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#2E6A2D' : '#3F7E36'}
                roughness={0.55}
              />
            </mesh>
            {/* Outer drooping tip */}
            <mesh position={[0, -0.25, len * 0.95]} rotation={[tilt + 0.58, 0, 0]} castShadow>
              <boxGeometry args={[0.28, 0.025, len * 0.45]} />
              <meshStandardMaterial color="#275B26" roughness={0.58} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

interface HangingBellProps {
  position: [number, number, number];
  chainLength?: number;
  scale?: number;
}

export const HangingBell: React.FC<HangingBellProps> = ({
  position,
  chainLength = 0.9,
  scale = 1,
}) => {
  const ref = useRef<THREE.Group>(null);
  const phase = useMemo(() => position[0] * 1.1 + position[2] * 0.5, [position]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.8 + phase) * 0.05;
  });

  return (
    <group position={position} scale={scale}>
      <group ref={ref}>
        <mesh position={[0, -chainLength / 2, 0]}>
          <cylinderGeometry args={[0.016, 0.016, chainLength, 6]} />
          <meshStandardMaterial color="#C9982E" metalness={0.88} roughness={0.28} />
        </mesh>
        <mesh position={[0, -chainLength - 0.16, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.19, 0.32, 14]} />
          <meshStandardMaterial color="#D9A739" metalness={0.9} roughness={0.24} />
        </mesh>
        <mesh position={[0, -chainLength - 0.32, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.19, 0.022, 8, 16]} />
          <meshStandardMaterial color="#E8BC4E" metalness={0.92} roughness={0.2} />
        </mesh>
        <mesh position={[0, -chainLength - 0.34, 0]}>
          <sphereGeometry args={[0.045, 8, 8]} />
          <meshStandardMaterial color="#8A6112" metalness={0.85} roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
};

interface LotusClusterProps {
  position: [number, number, number];
}

export const LotusCluster: React.FC<LotusClusterProps> = ({ position }) => {
  return (
    <group position={position}>
      {/* Lily pads */}
      <mesh position={[-0.22, 0.01, 0.12]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.24, 14]} />
        <meshStandardMaterial color="#25542E" roughness={0.62} />
      </mesh>
      <mesh position={[0.24, 0.01, -0.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.2, 14]} />
        <meshStandardMaterial color="#2C6235" roughness={0.62} />
      </mesh>
      {/* Lotus flower */}
      <mesh position={[0.02, 0.07, 0]}>
        <coneGeometry args={[0.12, 0.14, 7]} />
        <meshStandardMaterial color="#EC8FB3" roughness={0.55} />
      </mesh>
      <mesh position={[0.02, 0.09, 0]} rotation={[Math.PI, 0, 0]}>
        <dodecahedronGeometry args={[0.065, 0]} />
        <meshStandardMaterial color="#F7C7DA" roughness={0.5} />
      </mesh>
    </group>
  );
};

interface AmbientParticlesProps {
  textures: TextureSet;
  reducedMotion?: boolean;
}

export const AmbientPetalsAndDust: React.FC<AmbientParticlesProps> = ({
  textures,
  reducedMotion = false,
}) => {
  const petalRef = useRef<THREE.InstancedMesh>(null);
  const dustRef = useRef<THREE.Points>(null);

  const petalCount = reducedMotion ? 45 : 150;
  const petalData = useMemo(() => {
    const arr = [];
    for (let i = 0; i < petalCount; i++) {
      arr.push({
        x: (Math.sin(i * 12.9898) * 43758.5453 % 1) * 18,
        y: 0.5 + Math.abs(Math.sin(i * 4.123)) * 10,
        z: 24 - ((i * 0.48) % 72),
        speed: 0.25 + (i % 7) * 0.07,
        sway: 0.4 + (i % 5) * 0.15,
        phase: i * 1.13,
        color:
          i % 3 === 0
            ? BRAND_PALETTE.marigold
            : i % 3 === 1
            ? BRAND_PALETTE.jasmine
            : '#F29BB9',
      });
    }
    return arr;
  }, [petalCount]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    const mesh = petalRef.current;
    if (!mesh) return;
    petalData.forEach((p, i) => {
      mesh.setColorAt(i, new THREE.Color(p.color));
      dummy.position.set(p.x, p.y, p.z);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [petalData, dummy]);

  const dustGeo = useMemo(() => {
    const count = 240;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = 0.6 + Math.random() * 11;
      positions[i * 3 + 2] = 28 - Math.random() * 78;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useEffect(() => {
    return () => dustGeo.dispose();
  }, [dustGeo]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const mesh = petalRef.current;
    if (mesh && !reducedMotion) {
      for (let i = 0; i < petalData.length; i++) {
        const p = petalData[i];
        const y = ((p.y - t * p.speed) % 10.5 + 10.5) % 10.5 + 0.2;
        const x = p.x + Math.sin(t * 0.7 + p.phase) * p.sway;
        dummy.position.set(x, y, p.z);
        dummy.rotation.set(t * 0.9 + p.phase, t * 0.6 + p.phase, Math.sin(t + p.phase));
        dummy.scale.set(0.085, 0.025, 0.06);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
    if (dustRef.current && !reducedMotion) {
      dustRef.current.position.y = Math.sin(t * 0.22) * 0.35;
    }
  });

  return (
    <group>
      <instancedMesh ref={petalRef} args={[undefined, undefined, petalCount]}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial roughness={0.68} />
      </instancedMesh>
      <points ref={dustRef} geometry={dustGeo}>
        <pointsMaterial
          map={textures.glowSpriteMap}
          color="#FFD670"
          size={0.28}
          transparent
          opacity={0.55}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};
