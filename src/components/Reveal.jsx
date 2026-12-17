import React, { useRef } from 'react';
import { useInView } from '../hooks/useMotion';

/**
 * Editorial scroll-reveal wrapper powered by IntersectionObserver.
 * Supports fade-up, fade-in, clip-reveal, and scale-reveal without layout shift.
 */
export function Reveal({
  children,
  as: Component = 'div',
  variant = 'fade-up',
  delay = 0,
  threshold = 0.14,
  className = '',
  style = {},
  ...rest
}) {
  const ref = useRef(null);
  const isVisible = useInView(ref, { threshold });

  const classes = [
    'reveal',
    `reveal-${variant}`,
    isVisible ? 'is-visible' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component
      ref={ref}
      className={classes}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Component>
  );
}

