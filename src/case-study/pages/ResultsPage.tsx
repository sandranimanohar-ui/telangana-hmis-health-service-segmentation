import React, { useState } from 'react';
import { HYDERABAD_METRICS, STUDY_META } from '../data/verifiedStudy';
import { calculateYoYChange, formatCount, formatSignedPercent } from '../utils/metrics';
import {
  HyderabadComparisonChart,
  MigrationFlowChart,
  SegmentSplitChart,
  SilhouetteBenchmarkChart,
} from '../components/Charts';
import { ScrollReveal } from '../components/MotionPrimitives';

interface ResultsPageProps {
  motionEnabled: boolean;
}

type ResultsViewFilter = 'all' | 'hyderabad' | 'segments' | 'migration';

export const ResultsPage: React.FC<ResultsPageProps> = ({ motionEnabled }) => {
  const [viewFilter, setViewFilter] = useState<ResultsViewFilter>('all');

  const filterOptions: { id: ResultsViewFilter; label: string }[] = [
    { id: 'all', label: 'All Verified Charts' },
    { id: 'hyderabad', label: 'Hyderabad Volume' },
    { id: 'segments', label: '22 / 9 Segments' },
    { id: 'migration', label: '26 / 5 Migration' },
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-10 pb-16 space-y-12">
      <header className="space-y-6">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-medium text-lime-300">
            Verified Results · FY2019–20 vs FY2020–21 (Provisional)
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
            Interactive Findings & Visual Evidence
          </h1>
          <p className="text-sm leading-relaxed text-slate-300">
            Every chart below renders strictly from verified district-year HMIS findings across{' '}
            {STUDY_META.pairedDistrictCount} paired districts. FY2020–21 figures are explicitly
            marked provisional.
          </p>
        </div>

        {/* Interactive Chart Group Filter */}
        <div
          role="tablist"
          aria-label="Filter results charts"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0B1126] border border-indigo-400/20"
        >
          {filterOptions.map((opt) => {
            const active = viewFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setViewFilter(opt.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 ${
                  active
                    ? 'bg-teal-400/15 text-teal-200 border border-teal-400/35'
                    : 'text-slate-400 hover:text-white border border-transparent'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Interactive Charts Grid */}
      <div className="space-y-8">
        {(viewFilter === 'all' || viewFilter === 'hyderabad') && (
          <ScrollReveal motionEnabled={motionEnabled} variant="up">
            <HyderabadComparisonChart motionEnabled={motionEnabled} />
          </ScrollReveal>
        )}

        {(viewFilter === 'all' || viewFilter === 'segments') && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <ScrollReveal motionEnabled={motionEnabled} variant="up" delayMs={0} className="lg:col-span-7">
              <SegmentSplitChart motionEnabled={motionEnabled} />
            </ScrollReveal>
            <ScrollReveal motionEnabled={motionEnabled} variant="scale" delayMs={110} className="lg:col-span-5">
              <SilhouetteBenchmarkChart motionEnabled={motionEnabled} />
            </ScrollReveal>
          </div>
        )}

        {(viewFilter === 'all' || viewFilter === 'migration') && (
          <ScrollReveal motionEnabled={motionEnabled} variant="up">
            <MigrationFlowChart motionEnabled={motionEnabled} />
          </ScrollReveal>
        )}
      </div>

      {/* Verified Hyderabad Summary Table */}
      <ScrollReveal motionEnabled={motionEnabled} variant="up">
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-white">
            Hyderabad District-Year Summary Table
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-indigo-400/20 bg-[#0B1126]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-indigo-400/15 bg-[#090F22] text-xs text-slate-400">
                <tr>
                  <th className="py-3.5 px-4 font-medium">Service Indicator</th>
                  <th className="py-3.5 px-4 font-medium">Unit</th>
                  <th className="py-3.5 px-4 font-medium text-right">FY2019–20</th>
                  <th className="py-3.5 px-4 font-medium text-right">FY2020–21 (Provisional)</th>
                  <th className="py-3.5 px-4 font-medium text-right">YoY Delta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-indigo-400/10">
                {HYDERABAD_METRICS.map((metric) => {
                  const delta = calculateYoYChange(
                    metric.fy2020_21_provisional,
                    metric.fy2019_20
                  );
                  return (
                    <tr key={metric.id}>
                      <td className="py-4 px-4 font-medium text-white">{metric.label}</td>
                      <td className="py-4 px-4 text-xs text-slate-400">{metric.unit}</td>
                      <td className="py-4 px-4 text-right font-mono text-slate-200 tabular-nums">
                        {formatCount(metric.fy2019_20)}
                      </td>
                      <td className="py-4 px-4 text-right font-mono text-amber-300 tabular-nums">
                        {formatCount(metric.fy2020_21_provisional)}
                      </td>
                      <td className="py-4 px-4 text-right font-mono text-rose-300 tabular-nums">
                        {formatCount(delta.absoluteChange)} ({formatSignedPercent(delta.percentChange)})
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
};
