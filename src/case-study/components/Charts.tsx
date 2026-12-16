import React, { useEffect, useState } from 'react';
import {
  HYDERABAD_METRICS,
  MIGRATION_SUMMARY,
  SEGMENT_PROFILES,
  STUDY_META,
} from '../data/verifiedStudy';
import {
  calculateYoYChange,
  checkMinSegmentRule,
  formatCount,
  formatSignedPercent,
} from '../utils/metrics';
import { useInView } from './MotionPrimitives';

interface ChartProps {
  motionEnabled: boolean;
}

export const HyderabadComparisonChart: React.FC<ChartProps> = ({ motionEnabled }) => {
  const [selectedMetric, setSelectedMetric] = useState<'opd' | 'deliveries'>('opd');
  const { ref, inView } = useInView<HTMLElement>(motionEnabled);
  const [metricReady, setMetricReady] = useState(true);

  useEffect(() => {
    if (!motionEnabled) {
      setMetricReady(true);
      return;
    }
    setMetricReady(false);
    const id = window.requestAnimationFrame(() => setMetricReady(true));
    return () => window.cancelAnimationFrame(id);
  }, [motionEnabled, selectedMetric]);

  const barsRevealed = !motionEnabled || (inView && metricReady);

  const active = HYDERABAD_METRICS.find((m) => m.id === selectedMetric) ?? HYDERABAD_METRICS[0];
  const delta = calculateYoYChange(active.fy2020_21_provisional, active.fy2019_20);
  const maxVal = Math.max(active.fy2019_20, active.fy2020_21_provisional);

  const bars = [
    {
      period: 'FY2019–20',
      sublabel: 'Baseline paired year',
      value: active.fy2019_20,
      pctOfMax: (active.fy2019_20 / maxVal) * 100,
    },
    {
      period: 'FY2020–21 (Provisional)',
      sublabel: 'Latest provisional HMIS aggregate',
      value: active.fy2020_21_provisional,
      pctOfMax: (active.fy2020_21_provisional / maxVal) * 100,
    },
  ];

  return (
    <figure ref={ref} className="rounded-2xl border border-indigo-400/20 bg-[#0B1126] p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-white">
            Hyderabad District Volume Comparison
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Unit: {active.unit} · District-year HMIS aggregate · FY2020–21 marked provisional
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Hyderabad service metric selector"
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#070B1A] border border-slate-800 self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedMetric === 'opd'}
            onClick={() => setSelectedMetric('opd')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 ${
              selectedMetric === 'opd'
                ? 'bg-teal-400/15 text-teal-200 border border-teal-400/30'
                : 'text-slate-400 hover:text-white border border-transparent'
            }`}
          >
            Allopathic OPD
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={selectedMetric === 'deliveries'}
            onClick={() => setSelectedMetric('deliveries')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 ${
              selectedMetric === 'deliveries'
                ? 'bg-teal-400/15 text-teal-200 border border-teal-400/30'
                : 'text-slate-400 hover:text-white border border-transparent'
            }`}
          >
            Institutional Deliveries
          </button>
        </div>
      </div>

      {/* Bar Comparison */}
      <div className="space-y-5 pt-2">
        {bars.map((bar, idx) => (
          <div key={bar.period} className="space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="text-sm font-medium text-slate-100">
                {bar.period}
                <span className="ml-2 text-xs font-normal text-slate-400">
                  {bar.sublabel}
                </span>
              </div>
              <div className="font-mono text-base font-semibold text-white tabular-nums">
                {formatCount(bar.value)}
              </div>
            </div>
            <div className="h-9 w-full rounded-lg bg-[#070B1A] border border-slate-800/90 overflow-hidden p-1">
              <div
                className={`h-full rounded-md transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] origin-left ${
                  idx === 0
                    ? 'bg-gradient-to-r from-teal-400 to-sky-400'
                    : 'bg-gradient-to-r from-[#FB7185] to-[#FBBF24]'
                }`}
                style={{
                  width: `${bar.pctOfMax}%`,
                  transitionDelay: motionEnabled ? `${idx * 120}ms` : '0ms',
                  transform: barsRevealed ? 'scaleX(1)' : 'scaleX(0.04)',
                  opacity: barsRevealed ? 1 : 0.35,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Verified Delta Readout */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-indigo-400/15">
        <div>
          <p className="text-xs text-slate-400">FY2019–20 Verified</p>
          <p className="font-mono text-lg font-semibold text-teal-300 tabular-nums mt-0.5">
            {formatCount(active.fy2019_20)}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-400">FY2020–21 (Provisional)</p>
          <p className="font-mono text-lg font-semibold text-amber-300 tabular-nums mt-0.5">
            {formatCount(active.fy2020_21_provisional)}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-400">Period Change</p>
          <p className="font-mono text-lg font-semibold text-rose-300 tabular-nums mt-0.5">
            {formatCount(delta.absoluteChange)} ({formatSignedPercent(delta.percentChange)})
          </p>
        </div>
      </div>

      <figcaption className="text-xs leading-relaxed text-slate-400">
        {active.contextNote}
      </figcaption>
    </figure>
  );
};

export const SegmentSplitChart: React.FC<ChartProps> = ({ motionEnabled }) => {
  const [hoveredSegment, setHoveredSegment] = useState<'core' | 'lower' | null>(null);
  const { ref, inView } = useInView<HTMLElement>(motionEnabled);
  const coreRule = checkMinSegmentRule(STUDY_META.coreDistrictCount, STUDY_META.pairedDistrictCount);
  const lowerRule = checkMinSegmentRule(STUDY_META.lowerDistrictCount, STUDY_META.pairedDistrictCount);

  const cells = Array.from({ length: STUDY_META.pairedDistrictCount }, (_, i) => ({
    index: i + 1,
    segment: i < STUDY_META.coreDistrictCount ? ('core' as const) : ('lower' as const),
  }));

  return (
    <figure ref={ref} className="rounded-2xl border border-indigo-400/20 bg-[#0B1126] p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold text-white">
            FY2020–21 (Provisional) Segment Split
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Unit: Districts (n = 31 paired districts) · Model: K-means (K = 2) · Mean Silhouette: 0.370
          </p>
        </div>
        <div className="text-xs font-mono text-lime-300 whitespace-nowrap">
          5% Floor: &ge;{coreRule.minimumRequiredDistricts} districts
        </div>
      </div>

      {/* Interactive Proportional 31-District Unit Grid */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Each block = 1 paired Telangana district (31 total)</span>
          <span className="font-mono text-slate-300">9 Core · 22 Lower-Activity</span>
        </div>
        <div
          className="grid grid-cols-8 sm:grid-cols-11 gap-2 p-3 rounded-xl bg-[#070B1A] border border-slate-800/80"
          role="img"
          aria-label="31 district blocks: 9 Core Service Districts and 22 Lower-Activity Districts"
        >
          {cells.map((cell, idx) => {
            const isCore = cell.segment === 'core';
            const dimmed = hoveredSegment !== null && hoveredSegment !== cell.segment;
            const targetOpacity = !inView ? 0 : dimmed ? 0.25 : 1;
            const targetScale = !inView ? 0.7 : 1;
            return (
              <div
                key={cell.index}
                className={`h-7 rounded-md transition-[transform,opacity] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isCore
                    ? 'bg-gradient-to-br from-teal-300 to-sky-400'
                    : 'bg-gradient-to-br from-violet-400/85 to-indigo-500/85'
                } ${motionEnabled ? 'hover:scale-105' : ''}`}
                style={{
                  transitionDelay: motionEnabled && inView ? `${idx * 16}ms` : '0ms',
                  opacity: targetOpacity,
                  transform: `scale(${targetScale})`,
                }}
                title={`District unit ${cell.index} — ${
                  isCore ? 'Core Service Segment' : 'Lower-Activity Segment'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Interactive Segment Bars with 5% Rule Line */}
      <div className="space-y-4">
        {SEGMENT_PROFILES.map((seg, idx) => {
          const rule = seg.id === 'core' ? coreRule : lowerRule;
          const isHighlighted = hoveredSegment === seg.id;
          return (
            <button
              key={seg.id}
              type="button"
              onMouseEnter={() => setHoveredSegment(seg.id)}
              onMouseLeave={() => setHoveredSegment(null)}
              onFocus={() => setHoveredSegment(seg.id)}
              onBlur={() => setHoveredSegment(null)}
              className={`w-full text-left p-3.5 rounded-xl border transition-colors ${
                isHighlighted
                  ? 'border-teal-400/50 bg-[#101938]'
                  : 'border-indigo-400/15 bg-[#090F22]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="font-medium text-white">{seg.name}</span>
                <span className="font-mono text-slate-200 tabular-nums">
                  {seg.districtCount} districts ({rule.sharePercent.toFixed(1)}%)
                </span>
              </div>
              <div className="relative h-3 w-full rounded-full bg-[#070B1A] mt-2.5 overflow-hidden">
                <div
                  className={`h-full rounded-full origin-left transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    seg.accentColor === 'aqua'
                      ? 'bg-gradient-to-r from-teal-400 to-sky-400'
                      : 'bg-gradient-to-r from-violet-400 to-indigo-400'
                  }`}
                  style={{
                    width: `${rule.sharePercent}%`,
                    transitionDelay: motionEnabled ? `${idx * 140 + 180}ms` : '0ms',
                    transform: inView ? 'scaleX(1)' : 'scaleX(0.04)',
                  }}
                />
                {/* 5% rule threshold marker */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 w-[2px] bg-lime-400"
                  style={{ left: '5%' }}
                />
              </div>
            </button>
          );
        })}
      </div>

      <figcaption className="text-xs leading-relaxed text-slate-400">
        Both clusters satisfy the 5% minimum segment-size threshold (green vertical marker at 5.0% / 2+ districts) in both paired comparison periods.
      </figcaption>
    </figure>
  );
};

export const MigrationFlowChart: React.FC<ChartProps> = ({ motionEnabled }) => {
  const { ref, inView } = useInView<HTMLElement>(motionEnabled);

  return (
    <figure ref={ref} className="rounded-2xl border border-indigo-400/20 bg-[#0B1126] p-6 space-y-6">
      <div>
        <h3 className="font-display text-lg font-semibold text-white">
          Paired-Period Segment Migration
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          Transition: FY2019–20 &rarr; FY2020–21 (Provisional) · Unit: Districts (n = 31)
        </p>
      </div>

      {/* SVG Proportional Flow Graphic */}
      <div className="rounded-xl bg-[#070B1A] border border-slate-800/80 p-4">
        <svg
          viewBox="0 0 640 200"
          className="w-full h-auto"
          role="img"
          aria-label="Migration chart showing 31 paired districts: 26 kept their segment (83.9%) and 5 moved segments (16.1%) between FY2019-20 and provisional FY2020-21"
        >
          {/* Left Origin Node */}
          <g
            className="transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateX(0px)' : 'translateX(-14px)',
            }}
          >
            <rect x="16" y="24" width="144" height="152" rx="10" fill="#111A3A" stroke="#38BDF8" strokeOpacity="0.45" />
            <text x="32" y="54" fill="#94A3B8" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
              FY2019–20 Cohort
            </text>
            <text x="32" y="88" fill="#F8FAFC" fontSize="28" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              31
            </text>
            <text x="32" y="110" fill="#CBD5E1" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
              Paired districts
            </text>
            <text x="32" y="156" fill="#64748B" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
              100.0% matched history
            </text>
          </g>

          {/* Flow Ribbons scale in from origin on scroll */}
          <g
            className="transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              transformOrigin: '160px 100px',
              transitionDelay: motionEnabled ? '120ms' : '0ms',
              opacity: inView ? 1 : 0,
              transform: inView ? 'scaleX(1)' : 'scaleX(0.15)',
            }}
          >
            {/* Upper Flow Path: 26 Kept Segment (83.9%) */}
            <path
              d="M 160 80 C 290 80, 320 62, 464 62"
              fill="none"
              stroke="#2DD4BF"
              strokeWidth="36"
              strokeOpacity="0.28"
            />
            <path
              d="M 160 80 C 290 80, 320 62, 464 62"
              fill="none"
              stroke="#2DD4BF"
              strokeWidth="2.5"
              strokeDasharray={motionEnabled ? '8 6' : undefined}
              className={motionEnabled ? 'animate-dash-flow' : ''}
            />

            {/* Lower Flow Path: 5 Moved Segment (16.1%) */}
            <path
              d="M 160 144 C 290 144, 320 152, 464 152"
              fill="none"
              stroke="#FB7185"
              strokeWidth="12"
              strokeOpacity="0.34"
            />
            <path
              d="M 160 144 C 290 144, 320 152, 464 152"
              fill="none"
              stroke="#FB7185"
              strokeWidth="2.2"
              strokeDasharray={motionEnabled ? '6 6' : undefined}
              className={motionEnabled ? 'animate-dash-flow' : ''}
            />
          </g>

          {/* Right Outcome Boxes slide in sequentially */}
          <g
            className="transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              transitionDelay: motionEnabled ? '240ms' : '0ms',
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateX(0px)' : 'translateX(16px)',
            }}
          >
            {/* Right Outcome Top: 26 Retained */}
            <rect x="464" y="20" width="160" height="84" rx="10" fill="#0D2235" stroke="#2DD4BF" strokeOpacity="0.6" />
            <text x="480" y="45" fill="#5EEAD4" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              Kept Segment
            </text>
            <text x="480" y="74" fill="#FFFFFF" fontSize="22" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              26
            </text>
            <text x="518" y="74" fill="#99F6E4" fontSize="12" fontFamily="JetBrains Mono, monospace">
              (83.9%)
            </text>
            <text x="480" y="93" fill="#94A3B8" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
              Stable FY20–21*
            </text>

            {/* Right Outcome Bottom: 5 Moved */}
            <rect x="464" y="118" width="160" height="68" rx="10" fill="#2A1224" stroke="#FB7185" strokeOpacity="0.65" />
            <text x="480" y="141" fill="#FDA4AF" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              Moved Segment
            </text>
            <text x="480" y="168" fill="#FFFFFF" fontSize="20" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              5
            </text>
            <text x="504" y="168" fill="#FECDD3" fontSize="12" fontFamily="JetBrains Mono, monospace">
              (16.1%)
            </text>
          </g>
        </svg>
      </div>

      <figcaption className="text-xs leading-relaxed text-slate-400">
        {MIGRATION_SUMMARY.note}
      </figcaption>
    </figure>
  );
};

export const SilhouetteBenchmarkChart: React.FC<ChartProps> = ({ motionEnabled }) => {
  const { ref, inView } = useInView<HTMLElement>(motionEnabled);
  // Position on [-1, 1] scale -> 0.370 sits at (0.370 + 1) / 2 = 68.5%
  const markerPercent = ((STUDY_META.meanSilhouette + 1) / 2) * 100;

  return (
    <figure ref={ref} className="rounded-2xl border border-indigo-400/20 bg-[#0B1126] p-6 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-semibold text-white">
            K-means (K = 2) Mean Silhouette Quality
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Metric: Mean silhouette coefficient [-1.0 to +1.0] · Eligibility: 5% min segment size
          </p>
        </div>
        <span className="font-mono text-2xl font-bold text-lime-300 tabular-nums">
          {STUDY_META.meanSilhouette.toFixed(3)}
        </span>
      </div>

      <div className="space-y-2 pt-2">
        <div className="relative h-5 rounded-full bg-gradient-to-r from-rose-500/35 via-slate-700/60 to-teal-400/50 border border-indigo-400/20">
          {/* Zero line */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-slate-400/60"
          />
          {/* 0.370 marker glides from boundary (0.0) into verified 0.370 position when scrolled into view */}
          <div
            aria-label="K-means K=2 mean silhouette at 0.370"
            className="absolute -top-1 -bottom-1 w-3 -ml-1.5 rounded-sm bg-lime-400 shadow-md shadow-lime-400/40 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              left: `${markerPercent}%`,
              transitionDelay: motionEnabled ? '150ms' : '0ms',
              opacity: inView ? 1 : 0.25,
              transform: inView ? 'translateX(0px)' : 'translateX(-64px)',
            }}
          />
        </div>
        <div className="flex justify-between text-[11px] font-mono text-slate-400 tabular-nums">
          <span>-1.0 (Misassigned)</span>
          <span>0.0 (Boundary)</span>
          <span>+1.0 (Dense Separation)</span>
        </div>
      </div>

      <figcaption className="text-xs leading-relaxed text-slate-400">
        Among candidate models meeting the 5% minimum segment-size rule across both paired periods, K-means with K=2 achieved a mean silhouette of 0.370 without isolating singleton district outliers.
      </figcaption>
    </figure>
  );
};
