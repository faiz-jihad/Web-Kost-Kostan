import { useEffect, useState } from 'react';

/**
 * Tracks the user's `prefers-reduced-motion` OS/browser setting.
 */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => setReduced(event.matches);

    setReduced(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return reduced;
}

/**
 * Detects when an element enters the viewport via IntersectionObserver.
 */
export function useInView(ref, options = {}) {
  const { threshold = 0.08, rootMargin = '0px 0px -28px 0px', triggerOnce = true } = options;
  const reducedMotion = usePrefersReducedMotion();
  const [isVisible, setIsVisible] = useState(() => reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setIsVisible(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (triggerOnce) observer.unobserve(entry.target);
          } else if (!triggerOnce) {
            setIsVisible(false);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, threshold, rootMargin, triggerOnce, reducedMotion]);

  return isVisible;
}

/**
 * Returns whether the page has been scrolled past a given vertical offset.
 */
export function useScrolled(offset = 24) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > offset);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [offset]);

  return isScrolled;
}

/**
 * Drives a lightweight GPU-composited top scroll progress bar via scaleX.
 */
export function useScrollProgress(barRef) {
  useEffect(() => {
    const node = barRef.current;
    if (!node) return;

    let rafId = null;
    const update = () => {
      rafId = null;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      node.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [barRef]);
}

/**
 * Applies silky damped GPU parallax (lerp inside rAF) on desktop viewports.
 */
export function useSubtleParallax(ref, maxOffset = 18) {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (reducedMotion) {
      node.style.transform = '';
      return;
    }

    let rafId = null;
    let currentY = 0;
    let targetY = 0;

    const getTargetOffset = () => {
      if (window.innerWidth < 768) return 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
      const clamped = Math.max(-1, Math.min(1, progress));
      return clamped * maxOffset;
    };

    const tick = () => {
      targetY = getTargetOffset();
      currentY += (targetY - currentY) * 0.14;

      if (Math.abs(targetY - currentY) < 0.05) {
        currentY = targetY;
        node.style.transform = `translate3d(0, ${currentY.toFixed(2)}px, 0)`;
        rafId = null;
        return;
      }

      node.style.transform = `translate3d(0, ${currentY.toFixed(2)}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    const kick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    currentY = getTargetOffset();
    node.style.transform = `translate3d(0, ${currentY.toFixed(2)}px, 0)`;

    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', kick);
      window.removeEventListener('resize', kick);
    };
  }, [ref, maxOffset, reducedMotion]);
}

/**
 * Luxury inertia wheel scrolling for desktop fine-pointer devices.
 * Automatically disabled on touch devices, reduced-motion, or inside scrollable containers.
 */
export function useLuxurySmoothScroll() {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const isFinePointer =
      window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    let currentScroll = window.scrollY;
    let targetScroll = window.scrollY;
    let rafId = null;
    let isAnimating = false;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const step = () => {
      const diff = targetScroll - currentScroll;
      if (Math.abs(diff) < 0.45) {
        window.scrollTo({ top: targetScroll, left: 0, behavior: 'instant' });
        currentScroll = targetScroll;
        isAnimating = false;
        rafId = null;
        return;
      }

      currentScroll += diff * 0.115;
      window.scrollTo({ top: currentScroll, left: 0, behavior: 'instant' });
      rafId = window.requestAnimationFrame(step);
    };

    const onWheel = (event) => {
      // Allow zoom shortcuts and horizontal trackpad gestures naturally
      if (event.ctrlKey || event.metaKey || Math.abs(event.deltaY) < 0.5) return;

      // Do not hijack scrolling inside nested scrollable elements
      let el = event.target;
      while (el && el !== document.body && el !== document.documentElement) {
        const style = window.getComputedStyle(el);
        const overflowY = style.overflowY;
        if (
          (overflowY === 'auto' || overflowY === 'scroll') &&
          el.scrollHeight > el.clientHeight
        ) {
          return;
        }
        el = el.parentElement;
      }

      event.preventDefault();

      if (!isAnimating) {
        currentScroll = window.scrollY;
        targetScroll = window.scrollY;
      }

      let delta = event.deltaY;
      if (event.deltaMode === 1) delta *= 36;
      else if (event.deltaMode === 2) delta *= window.innerHeight;

      targetScroll = Math.max(0, Math.min(getMaxScroll(), targetScroll + delta));

      if (!isAnimating) {
        isAnimating = true;
        rafId = window.requestAnimationFrame(step);
      }
    };

    // Keep synced when user drags scrollbar, presses keys, or uses anchor smooth scroll
    const onNativeScroll = () => {
      if (!isAnimating) {
        currentScroll = window.scrollY;
        targetScroll = window.scrollY;
      }
    };

    const cancelOnKeyOrTouch = () => {
      if (isAnimating && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
        isAnimating = false;
        currentScroll = window.scrollY;
        targetScroll = window.scrollY;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    window.addEventListener('keydown', cancelOnKeyOrTouch, { passive: true });
    window.addEventListener('mousedown', cancelOnKeyOrTouch, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onNativeScroll);
      window.removeEventListener('keydown', cancelOnKeyOrTouch);
      window.removeEventListener('mousedown', cancelOnKeyOrTouch);
    };
  }, [reducedMotion]);
}
