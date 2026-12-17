import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/useMotion';
import { SplitTextReveal } from './SplitTextReveal';

const TOTAL_FRAMES = 108;
const CHAPTER_BREAKPOINTS = [0, 0.25, 0.55, 0.8];

function getFrameUrl(frameNumber) {
  const clamped = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(frameNumber)));
  return `/frames/frame_${String(clamped).padStart(3, '0')}.jpg`;
}

function getChapterIndex(progress) {
  if (progress >= CHAPTER_BREAKPOINTS[3]) return 3;
  if (progress >= CHAPTER_BREAKPOINTS[2]) return 2;
  if (progress >= CHAPTER_BREAKPOINTS[1]) return 1;
  return 0;
}

/**
 * Draw an image onto canvas using CSS object-fit: cover geometry.
 */
function drawCover(ctx, img, width, height) {
  if (!img || !img.complete || img.naturalWidth === 0) return;
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = width / height;

  let drawW = width;
  let drawH = height;
  let offsetX = 0;
  let offsetY = 0;

  if (imgRatio > canvasRatio) {
    drawW = height * imgRatio;
    offsetX = (width - drawW) / 2;
  } else {
    drawH = width / imgRatio;
    offsetY = (height - drawH) / 2;
  }

  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

export function ScrollySection({ lang, t }) {
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const progressBarRef = useRef(null);
  const framesCacheRef = useRef(new Array(TOTAL_FRAMES + 1).fill(null));
  const preloadStartedRef = useRef(false);

  const [activeChapter, setActiveChapter] = useState(0);
  const activeChapterRef = useRef(0);

  const chapters = t.scrolly.chapters;
  const currentChapter = chapters[activeChapter] || chapters[0];

  const drawFrame = useCallback((frameNumber) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const targetIdx = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(frameNumber)));
    const cache = framesCacheRef.current;

    // Use exact frame if loaded, otherwise pick closest loaded frame so canvas never flickers
    let img = cache[targetIdx];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const down = targetIdx - offset;
        const up = targetIdx + offset;
        if (down >= 1 && cache[down]?.complete && cache[down].naturalWidth > 0) {
          img = cache[down];
          break;
        }
        if (up <= TOTAL_FRAMES && cache[up]?.complete && cache[up].naturalWidth > 0) {
          img = cache[up];
          break;
        }
      }
    }

    if (img) {
      drawCover(ctx, img, canvas.width, canvas.height);
    }
  }, []);

  // Load key frames immediately, then progressively load remaining frames when near viewport
  useEffect(() => {
    const cache = framesCacheRef.current;
    const loadSingle = (num) => {
      if (cache[num]) return Promise.resolve(cache[num]);
      return new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (num === 1) drawFrame(1);
          resolve(img);
        };
        img.onerror = () => resolve(null);
        img.src = getFrameUrl(num);
        cache[num] = img;
      });
    };

    // Priority frames: frame 1 and chapter keyframes
    [1, 36, 65, 98].forEach((n) => loadSingle(n));

    if (reducedMotion || preloadStartedRef.current) return;

    const startBatchPreload = async () => {
      if (preloadStartedRef.current) return;
      preloadStartedRef.current = true;

      const batchSize = 6;
      for (let start = 2; start <= TOTAL_FRAMES; start += batchSize) {
        const batch = [];
        for (let i = start; i < start + batchSize && i <= TOTAL_FRAMES; i++) {
          batch.push(loadSingle(i));
        }
        await Promise.all(batch);
      }
    };

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      startBatchPreload();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startBatchPreload();
          observer.disconnect();
        }
      },
      { rootMargin: '900px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [drawFrame, reducedMotion]);

  // Size canvas cleanly to match container aspect ratio & DPR (capped at 1.5 for 60fps perf)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = parent.getBoundingClientRect();
      canvas.width = Math.max(640, Math.round(rect.width * dpr));
      canvas.height = Math.max(360, Math.round(rect.height * dpr));
      const targetFrame = reducedMotion
        ? chapters[activeChapterRef.current]?.keyframe || 1
        : 1 + activeChapterRef.current * 30;
      drawFrame(targetFrame);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [chapters, drawFrame, reducedMotion]);

  // Scroll-scrubbed damped frame & chapter interpolation
  useEffect(() => {
    if (reducedMotion) {
      drawFrame(chapters[activeChapter]?.keyframe || 1);
      return;
    }

    let rafId = null;
    let currentFrame = 1;
    let targetFrame = 1;

    const computeScrollMetrics = () => {
      const container = containerRef.current;
      if (!container) return { progress: 0 };
      const rect = container.getBoundingClientRect();
      const totalScrollable = Math.max(1, rect.height - window.innerHeight);
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / totalScrollable));
      return { progress };
    };

    const tick = () => {
      const { progress } = computeScrollMetrics();
      targetFrame = 1 + progress * (TOTAL_FRAMES - 1);
      currentFrame += (targetFrame - currentFrame) * 0.2;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      const nextChapter = getChapterIndex(progress);
      if (nextChapter !== activeChapterRef.current) {
        activeChapterRef.current = nextChapter;
        setActiveChapter(nextChapter);
      }

      drawFrame(currentFrame);

      if (Math.abs(targetFrame - currentFrame) > 0.08) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentFrame = targetFrame;
        drawFrame(currentFrame);
        rafId = null;
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    tick();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [activeChapter, chapters, drawFrame, reducedMotion]);

  const handleJumpChapter = (idx) => {
    if (reducedMotion) {
      activeChapterRef.current = idx;
      setActiveChapter(idx);
      drawFrame(chapters[idx]?.keyframe || 1);
      return;
    }

    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const totalScrollable = Math.max(1, rect.height - window.innerHeight);
    const targetProgress = CHAPTER_BREAKPOINTS[idx] + 0.04;
    const targetY = containerTop + targetProgress * totalScrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      id="tur-ruang"
      ref={containerRef}
      className={`scrolly-section${reducedMotion ? ' is-reduced' : ''}`}
      aria-label={t.scrolly.ariaLabel}
    >
      <div className="scrolly-sticky">
        <div className="scrolly-stage">
          <canvas
            ref={canvasRef}
            className="scrolly-canvas"
            aria-label={currentChapter.titleBefore + ' ' + currentChapter.titleAccent}
          />
          <div className="scrolly-scrim" aria-hidden="true" />

          {/* Top Bar */}
          <div className="scrolly-top-bar">
            <span className="scrolly-badge">
              {t.scrolly.badge} · {currentChapter.no} / 04
            </span>
            <span className="scrolly-scroll-cue">
              <span>{t.scrolly.scrollCue}</span>
              <ArrowDown size={13} aria-hidden="true" />
            </span>
          </div>

          {/* Animated Text Reveal Chapter Overlay */}
          <div className="scrolly-overlay">
            <div className="scrolly-chapter-copy" key={`${lang}-${activeChapter}`}>
              <span className="scrolly-kicker">{currentChapter.kicker}</span>

              <SplitTextReveal
                as="h2"
                className="scrolly-headline"
                trigger="ready"
                ready={true}
                charDelay={18}
                baseDelay={20}
                segments={[
                  { text: `${currentChapter.titleBefore} `, accent: false },
                  { text: currentChapter.titleAccent, accent: true },
                ]}
              />

              <p className="scrolly-desc">{currentChapter.description}</p>
            </div>

            <div className="scrolly-stepper" role="tablist" aria-label={t.scrolly.badge}>
              {chapters.map((ch, idx) => {
                const isActive = idx === activeChapter;
                return (
                  <button
                    key={ch.no}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`scrolly-step-btn${isActive ? ' is-active' : ''}`}
                    onClick={() => handleJumpChapter(idx)}
                  >
                    <span className="scrolly-step-no">{ch.no}</span>
                    <span className="scrolly-step-label">{ch.titleAccent}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="scrolly-progress-track" aria-hidden="true">
            <div className="scrolly-progress-fill" ref={progressBarRef} />
          </div>
        </div>
      </div>
    </section>
  );
}

