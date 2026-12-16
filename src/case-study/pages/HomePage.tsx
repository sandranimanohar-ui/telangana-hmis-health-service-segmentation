import React from 'react';
import { ArrowRight, BarChart3, BookOpen, Database, FileSpreadsheet, ShieldAlert } from 'lucide-react';
import {
  HYDERABAD_METRICS,
  MIGRATION_SUMMARY,
  RouteId,
  SEGMENT_PROFILES,
  STUDY_META,
} from '../data/verifiedStudy';
import { calculateYoYChange, formatCount, formatSignedPercent } from '../utils/metrics';
import {
  AnimatedCounter,
  ScrollParallax,
  ScrollReveal,
  WordByWordHeadline,
} from '../components/MotionPrimitives';
import { HeroArtwork } from '../components/HeroArtwork';

interface HomePageProps {
  motionEnabled: boolean;
  onNavigate: (route: RouteId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ motionEnabled, onNavigate }) => {
  const opd = HYDERABAD_METRICS[0];
  const deliveries = HYDERABAD_METRICS[1];
  const opdDelta = calculateYoYChange(opd.fy2020_21_provisional, opd.fy2019_20);
  const delDelta = calculateYoYChange(deliveries.fy2020_21_provisional, deliveries.fy2019_20);

  const exploreCards: {
    route: RouteId;
    title: string;
    subtitle: string;
    detail: string;
    accent: string;
    icon: React.ReactNode;
  }[] = [
    {
      route: 'case-study',
      title: 'Project Case Study',
      subtitle: 'Objective · Model Choice · Actions',
      detail:
        'Full analytical narrative covering why K-means K=2 was selected, segment profiles, planning assumptions, and targets.',
      accent: 'hover:border-teal-400/50',
      icon: <BookOpen className="w-5 h-5 text-teal-300" aria-hidden="true" />,
    },
    {
      route: 'methods',
      title: 'Data & Methods',
      subtitle: 'District-Year Grain · 5% Rule',
      detail:
        'Plain-language walkthrough of HMIS district cleaning, feature design, paired-period matching, and the 5% floor.',
      accent: 'hover:border-violet-400/50',
      icon: <Database className="w-5 h-5 text-violet-300" aria-hidden="true" />,
    },
    {
      route: 'results',
      title: 'Interactive Results',
      subtitle: 'Charts · Hyderabad Focus · Migration',
      detail:
        'Explore verified volume shifts, the 22 vs 9 cluster split, and the 26 stayed vs 5 moved period transitions.',
      accent: 'hover:border-lime-400/50',
      icon: <BarChart3 className="w-5 h-5 text-lime-300" aria-hidden="true" />,
    },
    {
      route: 'resources',
      title: 'Resources & Exports',
      subtitle: 'Brief Downloads · Artifact Status',
      detail:
        'Download the verified study brief and inspect transparent status for notebook, report, and CSV artifacts.',
      accent: 'hover:border-sky-400/50',
      icon: <FileSpreadsheet className="w-5 h-5 text-sky-300" aria-hidden="true" />,
    },
    {
      route: 'sources',
      title: 'Sources & Limitations',
      subtitle: 'HMIS Portals · Unavailable Measures',
      detail:
        'Direct links to public HMIS sources and an explicit audit of patient/hospital measures absent from aggregate data.',
      accent: 'hover:border-rose-400/50',
      icon: <ShieldAlert className="w-5 h-5 text-rose-300" aria-hidden="true" />,
    },
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-10 pb-16 space-y-16 overflow-x-clip">
      {/* Split Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between space-y-8 py-2">
          <div className="space-y-5">
            <p className="text-xs font-medium tracking-wide text-teal-300">
              Data Analyst Case Study · Telangana HMIS · Hyderabad Focus
            </p>

            <WordByWordHeadline
              text="Segmenting 31 Telangana Districts with Public HMIS Aggregates"
              motionEnabled={motionEnabled}
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1]"
            />

            <p className="text-base leading-relaxed text-slate-300 max-w-xl">
              An adaptation of a hospital segmentation brief built strictly from free, public
              district-year Health Management Information System (HMIS) aggregates spanning
              FY2018–19 through provisional FY2020–21.
            </p>
          </div>

          {/* Focal Primary CTA + Secondary Route */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('results')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-teal-400 text-slate-950 font-semibold text-sm hover:bg-teal-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
            >
              <span>Explore Verified Results</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('case-study')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-indigo-400/30 bg-[#0B1126] text-slate-100 font-medium text-sm hover:border-teal-400/50 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
            >
              <span>Read Full Case Study</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <HeroArtwork motionEnabled={motionEnabled} />
        </div>
      </section>

      {/* Full-Width 4-Column Verified KPI Strip below Hero Split */}
      <section aria-label="Verified study KPIs" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ScrollReveal motionEnabled={motionEnabled} delayMs={0} variant="up" className="h-full">
          <div className="h-full rounded-2xl border border-indigo-400/20 bg-[#0B1126] p-5 space-y-1.5">
            <p className="text-xs text-slate-400">Paired District Cohort</p>
            <p className="font-mono text-3xl font-bold text-white">
              <AnimatedCounter value={STUDY_META.pairedDistrictCount} motionEnabled={motionEnabled} />
            </p>
            <p className="text-xs text-slate-300">
              Districts with paired FY2018–19 to FY2020–21* history
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal motionEnabled={motionEnabled} delayMs={80} variant="up" className="h-full">
          <div className="h-full rounded-2xl border border-indigo-400/20 bg-[#0B1126] p-5 space-y-1.5">
            <p className="text-xs text-slate-400">K-means (K = 2) Mean Silhouette</p>
            <p className="font-mono text-3xl font-bold text-lime-300">
              <AnimatedCounter
                value={STUDY_META.meanSilhouette}
                decimals={3}
                motionEnabled={motionEnabled}
              />
            </p>
            <p className="text-xs text-slate-300">
              Selected among solutions passing the 5% size rule
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal motionEnabled={motionEnabled} delayMs={160} variant="up" className="h-full">
          <div className="h-full rounded-2xl border border-indigo-400/20 bg-[#0B1126] p-5 space-y-1.5">
            <p className="text-xs text-slate-400">FY2020–21* Segment Split</p>
            <p className="font-mono text-3xl font-bold text-teal-300">
              <AnimatedCounter value={STUDY_META.lowerDistrictCount} motionEnabled={motionEnabled} />
              <span className="text-slate-500 mx-1.5">/</span>
              <AnimatedCounter value={STUDY_META.coreDistrictCount} motionEnabled={motionEnabled} />
            </p>
            <p className="text-xs text-slate-300">
              22 lower-activity · 9 core service districts
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal motionEnabled={motionEnabled} delayMs={240} variant="up" className="h-full">
          <div className="h-full rounded-2xl border border-indigo-400/20 bg-[#0B1126] p-5 space-y-1.5">
            <p className="text-xs text-slate-400">Period Stability (FY19–20 &rarr; FY20–21*)</p>
            <p className="font-mono text-3xl font-bold text-rose-300">
              <AnimatedCounter value={MIGRATION_SUMMARY.retainedCount} motionEnabled={motionEnabled} />
              <span className="text-slate-500 mx-1.5">/</span>
              <AnimatedCounter value={MIGRATION_SUMMARY.movedCount} motionEnabled={motionEnabled} />
            </p>
            <p className="text-xs text-slate-300">
              26 kept segment · 5 migrated across 31 districts
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Hyderabad Focus Spotlight with subtle scroll depth */}
      <ScrollParallax motionEnabled={motionEnabled} speedPx={10} subtleScale>
        <ScrollReveal motionEnabled={motionEnabled} variant="scale">
          <section className="rounded-2xl border border-teal-400/25 bg-gradient-to-br from-[#0D1733] via-[#0B1126] to-[#111530] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-indigo-400/15 pb-5">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-medium text-teal-300">
                  Hyderabad Focus · District-Year Aggregate Comparison
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Provisional FY2020–21 Volume Contraction in Telangana’s Core Hub
                </h2>
              </div>
              <p className="text-xs text-amber-300/95 font-mono">
                Note: FY2020–21 figures are provisional
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* OPD Focus Card */}
              <ScrollReveal motionEnabled={motionEnabled} delayMs={60} variant="right" distancePx={18}>
                <div className="h-full rounded-xl bg-[#070B1A]/85 border border-indigo-400/15 p-6 space-y-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {opd.label}
                    </h3>
                    <span className="font-mono text-sm font-semibold text-rose-300 tabular-nums">
                      {formatSignedPercent(opdDelta.percentChange)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-1">
                    <div>
                      <p className="text-xs text-slate-400">FY2020–21 (Provisional)</p>
                      <p className="font-mono text-2xl font-bold text-teal-300 tabular-nums mt-1">
                        <AnimatedCounter value={opd.fy2020_21_provisional} motionEnabled={motionEnabled} />
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">FY2019–20 Baseline</p>
                      <p className="font-mono text-2xl font-bold text-slate-200 tabular-nums mt-1">
                        {formatCount(opd.fy2019_20)}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-slate-400 pt-2 border-t border-slate-800/80">
                    {opd.contextNote}
                  </p>
                </div>
              </ScrollReveal>

              {/* Institutional Deliveries Focus Card */}
              <ScrollReveal motionEnabled={motionEnabled} delayMs={140} variant="left" distancePx={18}>
                <div className="h-full rounded-xl bg-[#070B1A]/85 border border-indigo-400/15 p-6 space-y-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {deliveries.label}
                    </h3>
                    <span className="font-mono text-sm font-semibold text-rose-300 tabular-nums">
                      {formatSignedPercent(delDelta.percentChange)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-1">
                    <div>
                      <p className="text-xs text-slate-400">FY2020–21 (Provisional)</p>
                      <p className="font-mono text-2xl font-bold text-amber-300 tabular-nums mt-1">
                        <AnimatedCounter value={deliveries.fy2020_21_provisional} motionEnabled={motionEnabled} />
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">FY2019–20 Baseline</p>
                      <p className="font-mono text-2xl font-bold text-slate-200 tabular-nums mt-1">
                        {formatCount(deliveries.fy2019_20)}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-slate-400 pt-2 border-t border-slate-800/80">
                    {deliveries.contextNote}
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </section>
        </ScrollReveal>
      </ScrollParallax>

      {/* Segment Preview Split */}
      <section className="space-y-6">
        <ScrollReveal motionEnabled={motionEnabled} variant="up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-violet-300">
                Segment Preview · FY2020–21 (Provisional)
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                Two-Tier District Structure Under the 5% Size Floor
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('methods')}
              className="text-sm font-medium text-teal-300 hover:text-teal-200 inline-flex items-center gap-1.5 self-start sm:self-auto"
            >
              <span>Inspect the 5% eligibility rule</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SEGMENT_PROFILES.map((segment, index) => (
            <ScrollReveal
              key={segment.id}
              motionEnabled={motionEnabled}
              delayMs={index * 100}
              variant="scale"
              className="h-full"
            >
              <div className="h-full rounded-2xl border border-indigo-400/20 bg-[#0B1126] p-6 space-y-4 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-indigo-300/35">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold text-white">
                    {segment.name}
                  </h3>
                  <span
                    className={`font-mono text-lg font-bold tabular-nums ${
                      segment.accentColor === 'aqua' ? 'text-teal-300' : 'text-violet-300'
                    }`}
                  >
                    {segment.districtCount} districts ({segment.sharePercent.toFixed(1)}%)
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">{segment.summary}</p>
                <p className="text-xs leading-relaxed text-slate-400 pt-3 border-t border-indigo-400/10">
                  <span className="text-slate-200 font-medium">Operational focus: </span>
                  {segment.operationalFocus}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Visual Navigation Directory into Every Case Study Section */}
      <section className="space-y-6">
        <ScrollReveal motionEnabled={motionEnabled} variant="up">
          <div>
            <p className="text-xs font-medium text-lime-300">Case Study Sections</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
              Explore the Analysis, Evidence & Constraints
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {exploreCards.map((card, index) => (
            <ScrollReveal
              key={card.route}
              motionEnabled={motionEnabled}
              delayMs={(index % 3) * 55}
              variant="up"
              className="h-full"
            >
              <button
                type="button"
                onClick={() => onNavigate(card.route)}
                className={`group w-full h-full text-left rounded-2xl border border-indigo-400/20 bg-[#0B1126] p-6 space-y-3 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 ${card.accent} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400`}
              >
                <div className="flex items-center justify-between">
                  {card.icon}
                  <ArrowRight
                    className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-400">{card.subtitle}</p>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {card.title}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-slate-300">{card.detail}</p>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
};
