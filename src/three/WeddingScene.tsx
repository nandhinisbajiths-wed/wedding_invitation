import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import {
  CAMERA_KEYFRAMES,
  WEDDING_CONFIG,
  type WeddingEventId,
} from '../config/weddingConfig';
import { createWeddingTextures } from './textures';
import { TempleEntrance } from './TempleEntrance';
import { Courtyard } from './Courtyard';
import { MehendiPavilion } from './MehendiPavilion';
import { HaldiPavilion } from './HaldiPavilion';
import { WeddingMandapam } from './WeddingMandapam';
import { AmbientPetalsAndDust } from './Props';

interface SceneProps {
  /** Normalized scroll progress [0..1] written directly by GSAP ScrollTrigger */
  targetProgressRef: React.MutableRefObject<number>;
  /** Fires only when the active proximity event changes (never every frame) */
  onActiveEventChange: (eventId: WeddingEventId | null) => void;
  /** Fires smoothly throttled (~10Hz) for lightweight progress indicators & hero fade */
  onProgressTick: (progress: number) => void;
  /** Triggers subtle temple bell chime once as doors cross open threshold */
  onDoorsOpened?: () => void;
  /** Fired once scene mounts its first frame */
  onReady: () => void;
  reducedMotion: boolean;
}

/** Custom shader golden-hour / royal aubergine twilight sky dome */
const SkyDome: React.FC = () => {
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color('#19061E') },
        midColor: { value: new THREE.Color('#4B1745') },
        horizonColor: { value: new THREE.Color('#D88C28') },
        glowColor: { value: new THREE.Color('#FFD275') },
      },
      vertexShader: `
        varying vec3 vWorldPosition;
        void main() {
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldPosition = worldPosition.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 horizonColor;
        uniform vec3 glowColor;
        varying vec3 vWorldPosition;
        void main() {
          vec3 dir = normalize(vWorldPosition);
          float h = clamp(dir.y, 0.0, 1.0);
          vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.28, h));
          col = mix(col, topColor, smoothstep(0.22, 0.85, h));
          // Subtle warm golden sunset glow behind the Mandapam (-Z direction)
          float sunDot = max(dot(dir, normalize(vec3(0.08, 0.16, -1.0))), 0.0);
          col += glowColor * pow(sunDot, 10.0) * 0.42;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
  }, []);

  useEffect(() => {
    return () => material.dispose();
  }, [material]);

  return (
    <mesh material={material} scale={[95, 95, 95]}>
      <sphereGeometry args={[1, 32, 20]} />
    </mesh>
  );
};

/** Subtle sparkling twilight stars overhead */
const TwilightStars: React.FC = () => {
  const geo = useMemo(() => {
    const count = 260;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.42; // upper dome only
      const r = 78;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi) + 4;
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);

  useEffect(() => () => geo.dispose(), [geo]);

  return (
    <points geometry={geo}>
      <pointsMaterial color="#DDE3E8" size={0.34} transparent opacity={0.62} depthWrite={false} />
    </points>
  );
};

function interpolateKeyframes(t: number) {
  const clamped = THREE.MathUtils.clamp(t, 0, 1);
  let i = 0;
  while (i < CAMERA_KEYFRAMES.length - 2 && clamped > CAMERA_KEYFRAMES[i + 1].t) {
    i++;
  }
  const k0 = CAMERA_KEYFRAMES[i];
  const k1 = CAMERA_KEYFRAMES[i + 1];
  const localT = k1.t === k0.t ? 0 : (clamped - k0.t) / (k1.t - k0.t);
  // Smoothstep for gentle natural pauses at key event plateaus
  const s = localT * localT * (3 - 2 * localT);

  const pos = new THREE.Vector3(
    THREE.MathUtils.lerp(k0.position[0], k1.position[0], s),
    THREE.MathUtils.lerp(k0.position[1], k1.position[1], s),
    THREE.MathUtils.lerp(k0.position[2], k1.position[2], s)
  );
  const look = new THREE.Vector3(
    THREE.MathUtils.lerp(k0.lookAt[0], k1.lookAt[0], s),
    THREE.MathUtils.lerp(k0.lookAt[1], k1.lookAt[1], s),
    THREE.MathUtils.lerp(k0.lookAt[2], k1.lookAt[2], s)
  );
  const fov = THREE.MathUtils.lerp(k0.fov, k1.fov, s);
  return { pos, look, fov };
}

const SceneContent: React.FC<SceneProps> = ({
  targetProgressRef,
  onActiveEventChange,
  onProgressTick,
  onDoorsOpened,
  onReady,
  reducedMotion,
}) => {
  const { camera } = useThree();
  const textures = useMemo(() => createWeddingTextures(), []);
  const smoothProgressRef = useRef(0);
  const currentLookAt = useRef(new THREE.Vector3(...CAMERA_KEYFRAMES[0].lookAt));
  const activeEventRef = useRef<WeddingEventId | null>(null);
  const lastReportedProgress = useRef(-1);
  const lastTickTime = useRef(0);
  const bellPlayedRef = useRef(false);
  const readyFiredRef = useRef(false);

  // Reusable scratch vectors to eliminate per-frame allocations
  const camForward = useMemo(() => new THREE.Vector3(), []);
  const toEvent = useMemo(() => new THREE.Vector3(), []);
  const eventWorldVec = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    camera.position.set(...CAMERA_KEYFRAMES[0].position);
    camera.lookAt(...CAMERA_KEYFRAMES[0].lookAt);
    return () => textures.dispose();
  }, [camera, textures]);

  useFrame((state, rawDelta) => {
    if (!readyFiredRef.current) {
      readyFiredRef.current = true;
      onReady();
    }

    const delta = Math.min(rawDelta, 0.05);
    const target = THREE.MathUtils.clamp(targetProgressRef.current, 0, 1);

    // Smooth cinematic damping (acceleration & deceleration)
    const dampSpeed = reducedMotion ? 16 : 5.2;
    smoothProgressRef.current = THREE.MathUtils.damp(
      smoothProgressRef.current,
      target,
      dampSpeed,
      delta
    );
    const p = smoothProgressRef.current;

    // Trigger subtle temple bell once doors open past halfway
    if (p > 0.08 && !bellPlayedRef.current) {
      bellPlayedRef.current = true;
      onDoorsOpened?.();
    } else if (p < 0.02) {
      bellPlayedRef.current = false;
    }

    // Update continuous spline camera position & orientation
    const kf = interpolateKeyframes(p);
    camera.position.copy(kf.pos);

    // Extremely subtle organic breathing sway when not in reduced motion
    if (!reducedMotion && p > 0.12) {
      const sway = Math.sin(state.clock.elapsedTime * 0.55) * 0.032;
      camera.position.y += sway;
    }

    currentLookAt.current.lerp(kf.look, reducedMotion ? 1 : Math.min(1, delta * 9));
    camera.lookAt(currentLookAt.current);

    if (camera instanceof THREE.PerspectiveCamera) {
      const nextFov = THREE.MathUtils.damp(camera.fov, kf.fov, 6, delta);
      if (Math.abs(nextFov - camera.fov) > 0.01) {
        camera.fov = nextFov;
        camera.updateProjectionMatrix();
      }
    }

    // --- Centralized 3D Proximity Detection with Hysteresis ---
    camera.getWorldDirection(camForward);
    let nextActive: WeddingEventId | null = null;

    // Only activate event zones once visitor is past the temple entrance doors
    if (p > 0.28) {
      const currentId = activeEventRef.current;
      let bestScore = Infinity;

      for (const ev of WEDDING_CONFIG.events) {
        eventWorldVec.set(...ev.worldPosition);
        toEvent.subVectors(eventWorldVec, camera.position);
        const distance = toEvent.length();
        toEvent.normalize();
        const facingDot = camForward.dot(toEvent);

        const isCurrent = currentId === ev.id;
        const radiusThreshold = isCurrent ? ev.exitRadius : ev.enterRadius;
        const dotThreshold = isCurrent ? ev.exitFacingDot : ev.enterFacingDot;
        const inScrollBand = isCurrent
          ? p >= ev.scrollRange[0] - 0.03 && p <= ev.scrollRange[1] + 0.03
          : p >= ev.scrollRange[0] && p <= ev.scrollRange[1];

        if (inScrollBand && distance <= radiusThreshold && facingDot >= dotThreshold) {
          // Prefer closest valid event to guarantee mutual exclusivity
          if (distance < bestScore) {
            bestScore = distance;
            nextActive = ev.id;
          }
        }
      }
    }

    if (nextActive !== activeEventRef.current) {
      activeEventRef.current = nextActive;
      onActiveEventChange(nextActive);
    }

    // Throttled UI progress callback (~20fps max, only when changed)
    const now = state.clock.elapsedTime;
    if (now - lastTickTime.current > 0.045 && Math.abs(p - lastReportedProgress.current) > 0.0015) {
      lastTickTime.current = now;
      lastReportedProgress.current = p;
      onProgressTick(p);
    }
  });

  return (
    <>
      <color attach="background" args={['#240821']} />
      <fogExp2 attach="fog" args={['#341131', 0.0145]} />

      <SkyDome />
      <TwilightStars />

      {/* Subtle PBR environment lighting so brass oil lamps & studs gleam naturally */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="ring"
          intensity={1.8}
          color="#FFD88A"
          position={[0, 12, -12]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={20}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#DDE3E8"
          position={[0, 16, 18]}
          rotation={[Math.PI / 2.2, 0, 0]}
          scale={[30, 14, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          color="#6A255E"
          position={[-16, 4, -8]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[24, 10, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          color="#EAAA00"
          position={[16, 4, -22]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[24, 10, 1]}
        />
      </Environment>

      {/* Balanced cinematic lighting rig */}
      <hemisphereLight args={['#DDE3E8', '#3A0F34', 0.72]} />
      <directionalLight
        position={[12, 22, 24]}
        intensity={1.95}
        color="#FFE2B0"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-26}
        shadow-camera-right={26}
        shadow-camera-top={26}
        shadow-camera-bottom={-52}
        shadow-camera-near={4}
        shadow-camera-far={95}
        shadow-bias={-0.0005}
      />
      {/* Warm golden twilight rim light from behind the Mandapam */}
      <directionalLight position={[-10, 14, -52]} intensity={1.15} color="#FFB845" />

      {/* Continuous Single Physical Wedding World */}
      <TempleEntrance progressRef={smoothProgressRef} textures={textures} />
      <Courtyard textures={textures} />
      <MehendiPavilion textures={textures} />
      <HaldiPavilion textures={textures} />
      <WeddingMandapam textures={textures} />
      <AmbientPetalsAndDust textures={textures} reducedMotion={reducedMotion} />
    </>
  );
};

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="webgl-fallback">
          <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--marigold)' }}>
            Ajith &amp; Nandhu
          </h2>
          <p style={{ maxWidth: 420, color: 'var(--ice-silver-soft)' }}>
            Your browser could not initialize the 3D wedding venue. Please enable hardware
            acceleration or open this invitation on a modern browser. You can still view
            our RSVP, countdown, and venue map from the controls above.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

export const WeddingScene: React.FC<SceneProps> = (props) => {
  return (
    <div className="scene-fixed" aria-label="Interactive 3D South Indian Wedding Venue">
      <WebGLErrorBoundary>
        <Canvas
          shadows="percentage"
          dpr={[1, 2]}
          camera={{ position: CAMERA_KEYFRAMES[0].position, fov: 46, near: 0.25, far: 160 }}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
            powerPreference: 'high-performance',
          }}
        >
          <SceneContent {...props} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
};
