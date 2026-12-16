import { useEffect, useState } from 'react';

const STORAGE_KEY = 'telangana_hmis_motion';

export function useMotionPreference() {
  const [systemReducedMotion, setSystemReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [savedChoice, setSavedChoice] = useState<'on' | 'off' | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      return stored === 'on' || stored === 'off' ? stored : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setSystemReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const motionEnabled = savedChoice !== null ? savedChoice === 'on' : !systemReducedMotion;

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.setAttribute('data-motion', motionEnabled ? 'on' : 'off');
  }, [motionEnabled]);

  const toggleMotion = () => {
    const nextValue: 'on' | 'off' = motionEnabled ? 'off' : 'on';
    setSavedChoice(nextValue);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextValue);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  return {
    motionEnabled,
    systemReducedMotion,
    hasSavedChoice: savedChoice !== null,
    toggleMotion,
  };
}
