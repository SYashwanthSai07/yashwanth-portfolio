import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function InteractiveCard3D({
  children,
  className = '',
  spotlightColor = 'rgba(139, 92, 246, 0.14)',
  maxTilt = 3.5,
  initial,
  whileInView,
  viewport,
  transition,
}) {
  const cardRef = useRef(null);
  const rafRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [canHoverTilt, setCanHoverTilt] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setCanHoverTilt(mq.matches);
    const onChange = (e) => setCanHoverTilt(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const tiltEnabled = canHoverTilt && !prefersReducedMotion;

  const handlePointerMove = (e) => {
    if (!tiltEnabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 2 - 1;
    const py = (y / rect.height) * 2 - 1;

    const rotateY = px * maxTilt;
    const rotateX = -py * maxTilt;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!cardRef.current) return;
      cardRef.current.style.setProperty('--tilt-rx', `${rotateX.toFixed(2)}deg`);
      cardRef.current.style.setProperty('--tilt-ry', `${rotateY.toFixed(2)}deg`);
      cardRef.current.style.setProperty('--spot-x', `${x.toFixed(0)}px`);
      cardRef.current.style.setProperty('--spot-y', `${y.toFixed(0)}px`);
      cardRef.current.style.setProperty('--spot-opacity', '1');
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--tilt-rx', '0deg');
    cardRef.current.style.setProperty('--tilt-ry', '0deg');
    cardRef.current.style.setProperty('--spot-opacity', '0');
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <motion.article
      ref={cardRef}
      initial={initial}
      whileInView={whileInView}
      viewport={viewport}
      transition={transition}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        tiltEnabled
          ? {
              transform:
                'perspective(1100px) rotateX(var(--tilt-rx, 0deg)) rotateY(var(--tilt-ry, 0deg))',
              transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease',
            }
          : undefined
      }
      className={`group relative ${className}`}
    >
      {/* Controlled cursor-following radial highlight (desktop pointer only) */}
      {tiltEnabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: 'var(--spot-opacity, 0)',
            background: `radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${spotlightColor}, transparent 70%)`,
          }}
        />
      )}
      {children}
    </motion.article>
  );
}
