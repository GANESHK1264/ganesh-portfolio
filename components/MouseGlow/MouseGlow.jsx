'use client';

import { useEffect } from 'react';

export default function MouseGlow() {

  useEffect(() => {

    let mouseX = 0;
    let mouseY = 0;

    const updateMouse = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {

      document.documentElement.style.setProperty(
        '--mouse-x',
        `${mouseX}px`
      );

      document.documentElement.style.setProperty(
        '--mouse-y',
        `${mouseY}px`
      );

      requestAnimationFrame(animate);
    };

    window.addEventListener(
      'mousemove',
      updateMouse
    );

    animate();

    return () =>
      window.removeEventListener(
        'mousemove',
        updateMouse
      );

  }, []);

  return null;
}