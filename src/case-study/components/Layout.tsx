import React, { useEffect, useState } from 'react';
import { ArrowUp, Download, Menu, Sparkles, X } from 'lucide-react';
import { RouteId, STUDY_META } from '../data/verifiedStudy';
import { computeDocumentScrollProgress } from '../utils/scrollMath';

interface LayoutProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  motionEnabled: boolean;
  systemReducedMotion: boolean;
  onToggleMotion: () => void;
  onDownloadBrief: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: RouteId; label: string }[] = [
  { id: 'case-study', label: 'Case Study' },
  { id: 'methods', label: 'Data & Methods' },
  { id: 'results', label: 'Results' },
  { id: 'resources', label: 'Resources' },
  { id: 'sources', label: 'Sources' },
];

export const Layout: React.FC<LayoutProps> = ({
  activeRoute,
  onNavigate,
  motionEnabled,
  systemReducedMotion,
  onToggleMotion,
  onDownloadBrief,
  children,
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const progress = computeDocumentScrollProgress(
        scrollTop,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      setScrollProgress(progress);
      setShowBackToTop(scrollTop > 420);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [activeRoute]);

  const handleNavClick = (route: RouteId) => {
    setMobileMenuOpen(false);
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: motionEnabled ? 'smooth' : 'auto' });
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: motionEnabled ? 'smooth' : 'auto' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070B1A] text-slate-100">
      {/* Compositor-only scroll progress indicator */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-slate-900/60 pointer-events-none overflow-hidden"
      >
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-teal-400 via-violet-400 to-lime-400 transition-transform duration-75 ease-out will-change-transform"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-indigo-400/15 bg-[#070B1A]/92 backdrop-blur-md">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="font-display text-lg font-bold tracking-tight text-white hover:text-teal-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
          >
            Telangana HMIS
          </button>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 ${
                    isActive
                      ? 'text-teal-300'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-teal-400 rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action on desktop + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onDownloadBrief}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-teal-400 text-slate-950 hover:bg-teal-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export Brief</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-indigo-400/20 text-slate-200 hover:bg-indigo-950/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden border-t border-indigo-400/15 bg-[#0B1126] px-4 py-4 space-y-2"
          >
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              aria-current={activeRoute === 'home' ? 'page' : undefined}
              className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium ${
                activeRoute === 'home'
                  ? 'bg-teal-400/15 text-teal-200'
                  : 'text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              Home Overview
            </button>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={activeRoute === item.id ? 'page' : undefined}
                className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium ${
                  activeRoute === item.id
                    ? 'bg-teal-400/15 text-teal-200'
                    : 'text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 border-t border-indigo-400/15 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  onDownloadBrief();
                  setMobileMenuOpen(false);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-teal-400 text-slate-950"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Export Brief</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Sub-header Utility Strip: Clean unboxed metadata + persistent Motion On/Off control */}
      <div className="border-b border-indigo-400/10 bg-[#090E21]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-2 flex items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-x-2 min-w-0 truncate">
            <span className="hidden sm:inline text-slate-200 font-medium whitespace-nowrap">
              District-Year HMIS Aggregates
            </span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span className="whitespace-nowrap">{STUDY_META.pairedDistrictCount} Paired Districts</span>
            <span aria-hidden="true">·</span>
            <span className="text-amber-300/90 whitespace-nowrap truncate">FY2020–21 Provisional</span>
          </div>

          <div className="flex items-center gap-3">
            {systemReducedMotion && (
              <span className="hidden sm:inline text-slate-400">
                Device reduced-motion detected
              </span>
            )}
            <button
              type="button"
              data-testid="motion-toggle"
              onClick={onToggleMotion}
              aria-pressed={motionEnabled}
              aria-label={`Toggle animations, currently ${motionEnabled ? 'on' : 'off'}`}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-indigo-400/25 bg-[#0E1630] text-slate-200 hover:border-teal-400/50 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
            >
              <Sparkles
                className={`w-3.5 h-3.5 ${motionEnabled ? 'text-lime-400' : 'text-slate-500'}`}
                aria-hidden="true"
              />
              <span>Motion: {motionEnabled ? 'On' : 'Off'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        <div
          key={activeRoute}
          className={motionEnabled ? 'animate-page-enter' : ''}
        >
          {children}
        </div>
      </main>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-indigo-400/15 bg-[#060916] mt-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <p className="font-display text-base font-semibold text-white">
                Telangana District Health-Service Segmentation — Hyderabad Focus
              </p>
              <p className="text-xs leading-relaxed text-slate-400">
                Public HMIS district-year aggregates (FY2018–19 to FY2020–21 provisional) across 31 paired districts.
                No patient-level, hospital billing, admission, or clinical diagnosis data is claimed or modeled.
                Recommended costs are planning assumptions, not actual budgets or proven savings.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
              <button
                type="button"
                onClick={() => handleNavClick('case-study')}
                className="hover:text-teal-300 transition-colors"
              >
                Case Study
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('methods')}
                className="hover:text-teal-300 transition-colors"
              >
                Data & Methods
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('results')}
                className="hover:text-teal-300 transition-colors"
              >
                Results
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('resources')}
                className="hover:text-teal-300 transition-colors"
              >
                Resources
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('sources')}
                className="hover:text-teal-300 transition-colors"
              >
                Sources & Limits
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll-triggered Back to Top control */}
      <button
        type="button"
        onClick={(e) => {
          e.currentTarget.blur();
          handleScrollToTop();
        }}
        aria-label="Scroll back to top"
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        className={`fixed bottom-4 right-4 z-40 inline-flex items-center justify-center w-11 h-11 rounded-xl border border-teal-400/35 bg-[#0B1126]/95 text-teal-300 shadow-lg shadow-slate-950/60 backdrop-blur-md hover:bg-teal-400 hover:text-slate-950 transition-[transform,opacity,background-color,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
};
