import React, { useRef } from 'react';
import { useInView } from '../hooks/useMotion';

/**
 * Splits text into word-safe inline masks and animates each character
 * with a GPU-composited upward slide & opacity reveal.
 * Preserves full screen-reader text via aria-label and sr-only fallback.
 */
export function SplitTextReveal({
  text,
  segments,
  as: Tag = 'h2',
  className = '',
  charDelay = 20,
  baseDelay = 0,
  trigger = 'inView', // 'inView' | 'ready'
  ready = true,
  ...rest
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { threshold: 0.12, rootMargin: '0px 0px -20px 0px' });
  const isVisible = trigger === 'ready' ? ready : inView;

  const normalizedSegments = segments || [{ text: text || '', accent: false }];
  const fullText = normalizedSegments.map((s) => s.text).join('');

  let charCounter = 0;

  return (
    <Tag
      ref={ref}
      className={`split-text-root${isVisible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      aria-label={fullText}
      {...rest}
    >
      <span className="sr-only">{fullText}</span>
      <span aria-hidden="true">
        {normalizedSegments.map((seg, segIdx) => {
          const tokens = seg.text.split(/(\s+)/);
          return (
            <span key={segIdx} className={seg.accent ? 'accent' : undefined}>
              {tokens.map((token, tIdx) => {
                if (!token) return null;
                if (/^\s+$/.test(token)) {
                  return <span key={`${segIdx}-sp-${tIdx}`}>{token}</span>;
                }

                const chars = Array.from(token);
                return (
                  <span key={`${segIdx}-w-${tIdx}`} className="split-word">
                    {chars.map((ch, cIdx) => {
                      const idx = charCounter++;
                      return (
                        <span
                          key={`${segIdx}-${tIdx}-${cIdx}`}
                          className="split-char"
                          style={{
                            '--char-delay': `${baseDelay + idx * charDelay}ms`,
                          }}
                        >
                          {ch}
                        </span>
                      );
                    })}
                  </span>
                );
              })}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}

