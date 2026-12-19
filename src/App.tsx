import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, MapPin, Volume2, VolumeX, Accessibility } from 'lucide-react';
import {
  JUMP_STOPS,
  WEDDING_CONFIG,
  type WeddingEventId,
} from './config/weddingConfig';
import { WeddingScene } from './three/WeddingScene';
import { EventPopup } from './components/EventPopup';
import { CountdownWidget } from './components/CountdownWidget';
import { RsvpModal } from './components/RsvpModal';
import { MapModal } from './components/MapModal';
import { weddingAudio } from './audio/weddingAudio';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const targetProgressRef = useRef<number>(0);

  const [sceneReady, setSceneReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeEventId, setActiveEventId] = useState<WeddingEventId | null>(null);
  const [dismissedEventId, setDismissedEventId] = useState<WeddingEventId | null>(null);

  const [isAudioOn, setIsAudioOn] = useState(false);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  // Sync system prefers-reduced-motion changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // GSAP ScrollTrigger links normalized scroll [0..1] to the continuous 3D camera & temple doors
  useEffect(() => {
    const track = scrollTrackRef.current;
    if (!track) return;

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        targetProgressRef.current = self.progress;
      },
    });

    // Guarantee initial state at exact 0 (closed temple doors)
    targetProgressRef.current = trigger.progress;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setRsvpOpen(false);
        setMapOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      trigger.kill();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Safety timeout so loading curtain never gets stuck on slower GPUs
  useEffect(() => {
    const timer = window.setTimeout(() => setSceneReady(true), 2400);
    return () => window.clearTimeout(timer);
  }, []);

  const handleActiveEventChange = useCallback((nextId: WeddingEventId | null) => {
    setActiveEventId(nextId);
    // Reset manual dismissal when exiting a zone so revisiting re-triggers smoothly
    setDismissedEventId((prev) => (prev && prev !== nextId ? null : prev));
  }, []);

  const handleProgressTick = useCallback((p: number) => {
    setProgress(p);
  }, []);

  const handleDoorsOpened = useCallback(() => {
    if (weddingAudio.getIsPlaying()) {
      weddingAudio.playTempleBell(0.14);
    }
  }, []);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const scrollToProgress = useCallback(
    (normalizedTarget: number) => {
      const track = scrollTrackRef.current;
      if (!track) return;
      const maxScroll = Math.max(0, track.scrollHeight - window.innerHeight);
      window.scrollTo({
        top: maxScroll * normalizedTarget,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    },
    [reducedMotion]
  );

  const toggleAudio = useCallback(() => {
    const next = weddingAudio.toggle();
    setIsAudioOn(next);
  }, []);

  const activeEvent = useMemo(() => {
    if (!activeEventId) return null;
    return WEDDING_CONFIG.events.find((e) => e.id === activeEventId) ?? null;
  }, [activeEventId]);

  const popupVisible = Boolean(activeEvent && activeEvent.id !== dismissedEventId);

  // Determine current active stop pill on the bottom journey rail
  const currentStopId = useMemo(() => {
    if (activeEventId) return activeEventId;
    if (progress < 0.28) return 'entrance';
    if (progress < 0.54) return 'mehendi';
    if (progress < 0.74) return 'haldi';
    return 'marriage';
  }, [activeEventId, progress]);

  // Integrated entrance invitation title fades smoothly out as the temple doors part
  const heroOpacity = Math.max(0, Math.min(1, 1 - progress / 0.11));
  const heroTranslateY = -progress * 180;

  return (
    <>
      {/* Elegant loading curtain */}
      <div className={`loading-curtain ${sceneReady ? 'is-done' : ''}`} aria-hidden={sceneReady}>
        <div className="loading-ring" />
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 24,
            margin: 0,
            color: 'var(--ice-silver)',
            letterSpacing: '0.08em',
          }}
        >
          {WEDDING_CONFIG.couple.headline}
        </p>
        <p
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 11,
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: 'var(--marigold-soft)',
            margin: 0,
          }}
        >
          Opening the Temple Courtyard...
        </p>
      </div>

      {/* Continuous Fixed 3D South Indian Wedding World */}
      <WeddingScene
        targetProgressRef={targetProgressRef}
        onActiveEventChange={handleActiveEventChange}
        onProgressTick={handleProgressTick}
        onDoorsOpened={handleDoorsOpened}
        onReady={handleSceneReady}
        reducedMotion={reducedMotion}
      />

      {/* Subtle cinematic vignette */}
      <div className="scene-vignette" aria-hidden="true" />

      {/* Integrated Temple Entrance Invitation Title (fades naturally as doors swing open) */}
      {heroOpacity > 0.01 && (
        <section
          className="entrance-hero"
          style={{
            opacity: heroOpacity,
            transform: `translate3d(0, ${heroTranslateY}px, 0)`,
          }}
          aria-label="Wedding Invitation Title"
        >
          <div className="entrance-badge" style={{ marginTop: 48 }}>
            <span>✦</span>
            <span>Subha Muhurtham Invitation</span>
            <span>✦</span>
          </div>

          <div className="entrance-title-block">
            <p className="entrance-pretitle">{WEDDING_CONFIG.couple.invitationTagline}</p>
            <h1 className="entrance-names">{WEDDING_CONFIG.couple.headline}</h1>
            <p className="entrance-date">
              {WEDDING_CONFIG.dates.displayDate} · {WEDDING_CONFIG.venue.city}
            </p>
          </div>

          <div className="entrance-scroll-cue" style={{ marginBottom: 46 }}>
            <div className="scroll-wheel" aria-hidden="true" />
            <span>Scroll gently to open the temple doors</span>
          </div>
        </section>
      )}

      {/* Persistent Minimal Top Utility Controls */}
      <header className="top-utility-bar">
        <div className="top-utility-group">
          <button
            type="button"
            className="brand-chip"
            onClick={() => scrollToProgress(0)}
            aria-label="Return to Temple Entrance"
          >
            <span className="brand-dot" />
            <span className="brand-text">{WEDDING_CONFIG.couple.monogram}</span>
          </button>
        </div>

        <nav className="top-utility-group" aria-label="Wedding Quick Actions">
          <button
            type="button"
            className={`utility-btn ${isAudioOn ? 'active' : ''}`}
            onClick={toggleAudio}
            aria-label={isAudioOn ? 'Mute traditional wedding music' : 'Play traditional wedding music'}
            title={isAudioOn ? 'Mute music' : 'Play traditional instrumental music'}
          >
            {isAudioOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
            <span className="utility-label">{isAudioOn ? 'Music On' : 'Music'}</span>
          </button>

          <button
            type="button"
            className={`utility-btn ${reducedMotion ? 'active' : ''}`}
            onClick={() => setReducedMotion((v) => !v)}
            aria-label={reducedMotion ? 'Enable full motion' : 'Enable reduced motion'}
            title={reducedMotion ? 'Reduced motion active' : 'Toggle reduced motion'}
          >
            <Accessibility size={15} />
          </button>

          <button
            type="button"
            className="utility-btn"
            onClick={() => setMapOpen(true)}
            aria-label="Open venue location and directions"
          >
            <MapPin size={15} />
            <span className="utility-label">Venue</span>
          </button>

          <button
            type="button"
            className="utility-btn primary"
            onClick={() => setRsvpOpen(true)}
            aria-label="Open RSVP form"
          >
            <Heart size={14} />
            <span className="utility-label">RSVP</span>
          </button>
        </nav>
      </header>

      {/* Centralized Proximity-Triggered Event Popup */}
      <EventPopup
        event={activeEvent}
        visible={popupVisible}
        onClose={() => {
          if (activeEvent) setDismissedEventId(activeEvent.id);
        }}
        onOpenRsvp={() => setRsvpOpen(true)}
        onOpenMap={() => setMapOpen(true)}
      />

      {/* Dynamic Live Muhurtham Countdown */}
      <CountdownWidget />

      {/* Sleek Journey Navigation Rail (Entrance -> Mehendi -> Haldi -> Mandapam) */}
      <nav className="journey-rail" aria-label="Wedding Venue Journey Stops">
        {JUMP_STOPS.map((stop, idx) => (
          <React.Fragment key={stop.id}>
            {idx > 0 && <span className="journey-divider" aria-hidden="true" />}
            <button
              type="button"
              className={`journey-stop ${currentStopId === stop.id ? 'is-active' : ''}`}
              onClick={() => scrollToProgress(stop.scrollTarget)}
              aria-current={currentStopId === stop.id ? 'step' : undefined}
            >
              <span className="journey-pip" />
              <span>{stop.label}</span>
            </button>
          </React.Fragment>
        ))}
      </nav>

      {/* RSVP & Google Maps Modals (accessible anytime without leaving current 3D view) */}
      <RsvpModal open={rsvpOpen} onClose={() => setRsvpOpen(false)} />
      <MapModal open={mapOpen} onClose={() => setMapOpen(false)} />

      {/* Invisible Scroll Track powering GSAP ScrollTrigger */}
      <main
        ref={scrollTrackRef}
        className="scroll-track"
        style={{ height: `${WEDDING_CONFIG.scroll.totalHeightVh}vh` }}
        aria-hidden="true"
      />
    </>
  );
}

export default App;
