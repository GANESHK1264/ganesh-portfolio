'use client';

import { useEffect, useRef } from 'react';
import styles from './GlobalParticles.module.css';

export default function GlobalParticles() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    const handleMove = (e) => {
      const particles =
        container.querySelectorAll('.particle');

      const x =
        e.clientX / window.innerWidth;

      const y =
        e.clientY / window.innerHeight;

      particles.forEach((particle, index) => {
        const speed = (index % 5) + 1;

        particle.style.transform =
          `translate(
            ${x * speed * 20}px,
            ${y * speed * 20}px
          )`;
      });
    };

    window.addEventListener(
      'mousemove',
      handleMove
    );

    return () =>
      window.removeEventListener(
        'mousemove',
        handleMove
      );
  }, []);

  const particles = [...Array(60)];

  return (
    <div
      ref={containerRef}
      className={styles.particles}
    >
      {particles.map((_, index) => (
        <span
          key={index}
          className={`particle ${styles.particle}`}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${index * .2}s`,
          }}
        />
      ))}
    </div>
  );
}