'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import CinematicLayer from '../CinematicLayer/CinematicLayer';
import styles from './VideoIntro.module.css';

/**
 * VideoIntro — Cinematic hero section component
 * Requires: gsap, three (peer deps)
 * Props:
 *   videoSrc   — path to the talking-head video (mp4)
 *   firstName  — display name first
 *   lastName   — display name last
 *   tagline    — uppercase eyebrow text
 *   subtitle   — JSX or string below name
 *   stats      — array of { num, label }
 *   onScrollClick — callback when scroll indicator clicked
 */
export default function VideoIntro({
  videoSrc = '/videos/hero.mp4',
  firstName = 'Arjun',
  lastName = 'Sharma',
  tagline = 'Creative Developer & Designer',
  subtitle = (
    <>
      Building <em>immersive digital experiences</em>
      <br />
      that live at the intersection of craft & code.
    </>
  ),
  stats = [
    { num: '6+', label: 'Years' },
    { num: '40+', label: 'Projects' },
    { num: '12+', label: 'Awards' },
  ],
}) {
  const heroRef = useRef(null);
  const fgVideoRef = useRef(null);
  const bgVideoRef = useRef(null);
  const eyebrowRef = useRef(null);
  const nameFirstRef = useRef(null);
  const nameLastRef = useRef(null);
  const roleRef = useRef(null);
  const accentRef = useRef(null);
  const ctrlsRef = useRef(null);
  const scrollRef = useRef(null);
  const soundBadgeRef = useRef(null);
  const tlRef = useRef(null);

  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [soundBadgeVisible, setSoundBadgeVisible] = useState(true);

  // ── Entrance animation ──────────────────────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });
      tlRef.current = tl;

      // Set initial states
      gsap.set([eyebrowRef.current, nameFirstRef.current, nameLastRef.current, roleRef.current], {
        opacity: 0,
        y: 32,
      });
      gsap.set([accentRef.current, ctrlsRef.current, scrollRef.current], { opacity: 0 });

      tl
        .to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, 0)
        .to(nameFirstRef.current, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' }, 0.18)
        .to(nameLastRef.current, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' }, 0.34)
        .to(roleRef.current, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, 0.56)
        .to(accentRef.current, { opacity: 1, duration: 1.2, ease: 'power2.out' }, 0.9)
        .to(ctrlsRef.current, { opacity: 1, duration: 0.8, ease: 'power2.out' }, 0.9)
        .to(scrollRef.current, { opacity: 1, duration: 1, ease: 'power2.out' }, 1.1);
    }, heroRef);

    // Auto-hide sound badge
    const timer = setTimeout(() => setSoundBadgeVisible(false), 4000);

    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, []);

  // ── Play / Pause ────────────────────────────────────────────────
  const togglePlay = useCallback(() => {
    const fg = fgVideoRef.current;
    const bg = bgVideoRef.current;
    if (!fg || !bg) return;
    if (playing) { fg.pause(); bg.pause(); }
    else { fg.play(); bg.play(); }
    setPlaying(p => !p);
  }, [playing]);

  // ── Mute / Unmute ───────────────────────────────────────────────
  const toggleMute = useCallback(() => {
    const fg = fgVideoRef.current;
    if (!fg) return;
    const next = !muted;
    fg.muted = next;
    setMuted(next);
    if (!next) {
      setSoundBadgeVisible(true);
      setTimeout(() => setSoundBadgeVisible(false), 2000);
    }
  }, [muted]);

  // ── Scroll click ────────────────────────────────────────────────
 const handleScroll = useCallback(() => {
  document.getElementById('work')?.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  });
}, []);

  return (
    <section className={styles.hero} ref={heroRef}>

      {/* Ambient blurred BG video */}
      <video
        ref={bgVideoRef}
        className={styles.videoBg}
        src={videoSrc}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      />

      {/* Three.js cinematic particle canvas */}
      <CinematicLayer />

      {/* Gradient overlays */}
      <div className={styles.gradientTop} />
      <div className={styles.gradientBottom} />
      <div className={styles.gradientSides} />
      <div className={styles.glowLeft} />
      <div className={styles.glowRight} />

      {/* Foreground talking-head video */}
      <div className={styles.videoFgWrap}>
        <video
          ref={fgVideoRef}
          className={styles.videoFg}
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />
      </div>

      {/* Portfolio content */}
      <div className={styles.content}>
        <span className={styles.eyebrow} ref={eyebrowRef}>{tagline}</span>
        <div className={styles.nameBlock}>
          <span className={styles.nameFirst} ref={nameFirstRef}>{firstName}</span>
          <span className={styles.nameLast} ref={nameLastRef}>{lastName}</span>
        </div>
        <p className={styles.roleLine} ref={roleRef}>{subtitle}</p>
      </div>

      {/* Right stats */}
      <div className={styles.accentLine} ref={accentRef}>
        {stats.map((s, i) => (
          <div key={i} className={styles.accentGroup}>
            {i > 0 && <div className={styles.accentDivider} />}
            <div className={styles.accentStat}>
              <span className={styles.accentNum}>{s.num}</span>
              <span className={styles.accentLabel}>{s.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className={styles.controls} ref={ctrlsRef}>
        <button
          className={styles.ctrlBtn}
          onClick={togglePlay}
          aria-label={playing ? 'Pause' : 'Play'}
          title={playing ? 'Pause' : 'Play'}
        >
          {playing ? (
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
        <button
          className={styles.ctrlBtn}
          onClick={toggleMute}
          aria-label={muted ? 'Unmute' : 'Mute'}
          title={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? (
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
            </svg>
          )}
        </button>
      </div>

      {/* Sound badge */}
      <div
        className={`${styles.soundBadge} ${soundBadgeVisible ? '' : styles.soundBadgeHidden}`}
      >
        <div className={styles.soundDot} />
        <span>Tap for sound</span>
      </div>

      {/* Scroll indicator */}
      <div
        className={styles.scrollIndicator}
        ref={scrollRef}
        onClick={handleScroll}
        role="button"
        tabIndex={0}
        aria-label="Scroll to next section"
        onKeyDown={e => e.key === 'Enter' && handleScroll()}
      >
        <span className={styles.scrollLabel}>Scroll</span>
        <div className={styles.scrollLine} />
      </div>

    </section>
  );
}