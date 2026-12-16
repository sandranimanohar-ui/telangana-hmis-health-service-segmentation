import React, { useState } from 'react';
import { STUDY_META } from '../data/verifiedStudy';
import { checkMinSegmentRule } from '../utils/metrics';
import { ScrollReveal } from '../components/MotionPrimitives';

interface MethodsPageProps {
  motionEnabled: boolean;
}

export const MethodsPage: React.FC<MethodsPageProps> = ({ motionEnabled }) => {
  const [simulatedClusterSize, setSimulatedClusterSize] = useState<number>(9);
  const ruleResult = checkMinSegmentRule(
    simulatedClusterSize,
    STUDY_META.pairedDistrictCount,
    STUDY_META.minSegmentRulePct / 100
  );

  const pipelineSteps = [
    {
      step: '01. District-Year Grain Alignment',
      body: 'HMIS public releases aggregate activity to the district-year level rather than individual patients or hospital facilities. Every observation represents one Telangana district across one fiscal year (FY2018–19, FY2019–20, and provisional FY2020–21).',
    },
    {
      step: '02. Paired History Filtering (31 Districts)',
      body: 'To measure segment stability and migration without missing-year distortion, the longitudinal comparison retains strictly the 31 districts with matched multi-period history across the comparison window.',
    },
    {
      step: '03. Feature Engineering & Scaling',
      body: 'Core service volume features are anchored on annual allopathic outpatient visits and annual institutional deliveries. Standardizing district-year features prevents high-count OPD visits from completely drowning out maternal delivery volume.',
    },
    {
      step: '04. 5% Minimum Segment-Size Eligibility Rule',
      body: 'Any candidate partition producing a cluster smaller than 5% of the 31-district cohort (< 2 districts) in either period is disqualified. This prevents a single outlier such as Hyderabad (1 / 31 = 3.23%) from forming a degenerate singleton cluster.',
    },
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-10 pb-16 space-y-14">
      <header className="space-y-4 max-w-3xl">
        <p className="text-xs font-medium text-violet-300">
          Data & Methods · Plain-Language Methodology
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
          How District-Year HMIS Segmentation Works
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          A transparent explanation of data grain, preparation steps, selected features, the 5%
          minimum segment-size gate, and paired-period comparison logic.
        </p>
      </header>

      {/* Pipeline Steps */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {pipelineSteps.map((item, index) => (
          <ScrollReveal
            key={item.step}
            motionEnabled={motionEnabled}
            delayMs={index * 80}
            variant="up"
            className="h-full"
          >
            <div className="h-full rounded-2xl border border-indigo-400/20 bg-[#0B1126] p-6 space-y-3">
              <h2 className="font-display text-xl font-semibold text-white">{item.step}</h2>
              <p className="text-sm leading-relaxed text-slate-300">{item.body}</p>
            </div>
          </ScrollReveal>
        ))}
      </section>

      {/* Interactive 5% Minimum Segment-Size Rule Tester */}
      <ScrollReveal motionEnabled={motionEnabled} variant="scale">
        <section className="rounded-2xl border border-teal-400/25 bg-[#0B1126] p-6 sm:p-8 space-y-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-white">
              Interactive 5% Segment-Size Eligibility Checker
            </h2>
            <p className="text-sm text-slate-300">
              Test how many districts a candidate segment needs out of Telangana’s 31 paired
              districts to pass the 5% minimum cluster-size constraint.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="cluster-size-range" className="text-sm font-medium text-slate-200">
                  Candidate Segment Size (Districts)
                </label>
                <span className="font-mono text-lg font-bold text-teal-300 tabular-nums">
                  {simulatedClusterSize} / {STUDY_META.pairedDistrictCount}
                </span>
              </div>

              <input
                id="cluster-size-range"
                type="range"
                min={1}
                max={30}
                value={simulatedClusterSize}
                onChange={(e) => setSimulatedClusterSize(Number(e.target.value))}
                className="w-full accent-teal-400 cursor-pointer"
              />

              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Singleton Outlier (1)', value: 1 },
                  { label: 'Core Service (9)', value: 9 },
                  { label: 'Lower-Activity (22)', value: 22 },
                ].map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => setSimulatedClusterSize(preset.value)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                      simulatedClusterSize === preset.value
                        ? 'border-teal-400/50 bg-teal-400/15 text-teal-200'
                        : 'border-indigo-400/20 bg-[#070B1A] text-slate-300 hover:text-white'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-[#070B1A] border border-indigo-400/20 p-5 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-slate-400">Cohort Share</span>
                <span className="font-mono text-2xl font-bold text-white tabular-nums">
                  {ruleResult.sharePercent.toFixed(2)}%
                </span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-slate-400">Minimum Required (&ge;5%)</span>
                <span className="font-mono text-sm text-slate-200 tabular-nums">
                  {ruleResult.minimumRequiredDistricts} districts
                </span>
              </div>
              <div className="pt-3 border-t border-slate-800">
                <p
                  className={`text-sm font-semibold ${
                    ruleResult.eligible ? 'text-lime-300' : 'text-rose-300'
                  }`}
                >
                  {ruleResult.eligible
                    ? 'Eligible — satisfies the 5% minimum size rule'
                    : 'Disqualified — falls below the 5% minimum size floor'}
                </p>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
};
