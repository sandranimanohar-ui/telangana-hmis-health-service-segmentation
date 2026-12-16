import React, { useEffect, useRef, useState } from 'react';
import {
  computeCenterScale,
  computeElementViewportProgress,
  computeParallaxOffset,
} from '../utils/scrollMath';

export function useInView<T extends HTMLElement = HTMLDivElement>(
  motionEnabled: boolean,
  options?: { threshold?: number; rootMargin?: string }
) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(!motionEnabled);
  const threshold = options?.threshold ?? 0.04;
  const rootMargin = options?.rootMargin ?? '0px 0px -12px 0px';

  useEffect(() => {
    if (!motionEnabled) {
      setInView(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof window === 'undefined') {
      setInView(true);
      return;
    }

    const checkRect = () => {
      const rect = node.getBoundingClientRect();
      // Reveal if element has entered the viewport or is already scrolled past above
      if (rect.top <= window.innerHeight * 0.98) {
        setInView(true);
        return true;
      }
      return false;
    };

    if (checkRect()) {
      return;
    }

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.98) {
              setInView(true);
              observer?.disconnect();
              break;
            }
          }
        },
        { threshold, rootMargin }
      );
      observer.observe(node);
    }

    const handleScroll = () => {
      if (checkRect()) {
        observer?.disconnect();
        window.removeEventListener('scroll', handleScroll);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [motionEnabled, threshold, rootMargin]);

  return { ref, inView };
}

interface WordByWordHeadlineProps {
  text: string;
  motionEnabled: boolean;
  className?: string;
}

export const WordByWordHeadline: React.FC<WordByWordHeadlineProps> = ({
  text,
  motionEnabled,
  className = '',
}) => {
  const [entered, setEntered] = useState(!motionEnabled);
  const words = text.split(' ');

  useEffect(() => {
    if (!motionEnabled) {
      setEntered(true);
      return;
    }
    const timer = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(timer);
  }, [motionEnabled, text]);

  return (
    <h1 className={className} style={{ textWrap: 'balance' }}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block mr-[0.26em] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            transitionDelay: motionEnabled ? `${index * 36}ms` : '0ms',
            opacity: entered ? 1 : 0,
            transform: entered ? 'translateY(0px)' : 'translateY(10px)',
          }}
        >
          {word}
        </span>
      ))}
    </h1>
  );
};

export type ScrollRevealVariant = 'up' | 'down' | 'left' | 'right' | 'scale';

interface ScrollRevealProps {
  children: React.ReactNode;
  motionEnabled: boolean;
  delayMs?: number;
  variant?: ScrollRevealVariant;
  distancePx?: number;
  className?: string;
}

function getHiddenTransform(variant: ScrollRevealVariant, distancePx: number): string {
  switch (variant) {
    case 'up':
      return `translate3d(0, ${distancePx}px, 0)`;
    case 'down':
      return `translate3d(0, -${distancePx}px, 0)`;
    case 'left':
      return `translate3d(${distancePx}px, 0, 0)`;
    case 'right':
      return `translate3d(-${distancePx}px, 0, 0)`;
    case 'scale':
      return `translate3d(0, ${Math.round(distancePx * 0.6)}px, 0) scale(0.96)`;
  }
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  motionEnabled,
  delayMs = 0,
  variant = 'up',
  distancePx = 22,
  className = '',
}) => {
  const { ref, inView } = useInView<HTMLDivElement>(motionEnabled);

  return (
    <div
      ref={ref}
      className={`transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${className}`}
      style={{
        transitionDelay: motionEnabled && inView ? `${delayMs}ms` : '0ms',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translate3d(0, 0, 0) scale(1)' : getHiddenTransform(variant, distancePx),
      }}
    >
      {children}
    </div>
  );
};

interface ScrollParallaxProps {
  children: React.ReactNode;
  motionEnabled: boolean;
  speedPx?: number;
  subtleScale?: boolean;
  className?: string;
}

/**
 * Applies smooth, compositor-only vertical parallax (and optional gentle viewport-center scale)
 * driven directly via requestAnimationFrame on scroll without triggering React re-renders.
 */
export const ScrollParallax: React.FC<ScrollParallaxProps> = ({
  children,
  motionEnabled,
  speedPx = 20,
  subtleScale = false,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const inner = innerRef.current;
    const container = containerRef.current;
    if (!inner || !container) return;

    if (!motionEnabled) {
      inner.style.transform = 'none';
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = computeElementViewportProgress(rect.top, rect.height, vh);
      const offsetY = computeParallaxOffset(progress, speedPx);
      const scale = subtleScale ? computeCenterScale(progress, 0.985, 1) : 1;
      inner.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [motionEnabled, speedPx, subtleScale]);

  return (
    <div ref={containerRef} className={className}>
      <div ref={innerRef} className="will-change-transform h-full">
        {children}
      </div>
    </div>
  );
};

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  motionEnabled: boolean;
  formatComma?: boolean;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  decimals = 0,
  suffix = '',
  prefix = '',
  motionEnabled,
  formatComma = true,
  className = '',
}) => {
  const [displayValue, setDisplayValue] = useState<number>(motionEnabled ? 0 : value);
  const { ref, inView } = useInView<HTMLSpanElement>(motionEnabled, {
    threshold: 0.15,
    rootMargin: '0px 0px -16px 0px',
  });
  const animatedValueRef = useRef<number | null>(null);

  useEffect(() => {
    if (!motionEnabled) {
      setDisplayValue(value);
      animatedValueRef.current = value;
      return;
    }

    if (!inView || animatedValueRef.current === value) {
      return;
    }

    animatedValueRef.current = value;
    let rafId = 0;
    const startTime = performance.now();
    const durationMs = 640;

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(value * eased);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [value, motionEnabled, inView]);

  const formatted = (() => {
    const fixed = Number(displayValue.toFixed(decimals));
    if (!formatComma) {
      return fixed.toFixed(decimals);
    }
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(fixed);
  })();

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};
