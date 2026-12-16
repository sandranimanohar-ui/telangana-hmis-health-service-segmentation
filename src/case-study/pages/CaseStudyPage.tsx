import React from 'react';
import {
  MODEL_COMPARISON,
  RECOMMENDATIONS,
  SEGMENT_PROFILES,
  STUDY_META,
} from '../data/verifiedStudy';
import { ScrollReveal } from '../components/MotionPrimitives';
import { MigrationFlowChart, SilhouetteBenchmarkChart } from '../components/Charts';

interface CaseStudyPageProps {
  motionEnabled: boolean;
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({ motionEnabled }) => {
  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-10 pb-16 space-y-14">
      {/* Editorial Header */}
      <header className="space-y-4 max-w-3xl">
        <p className="text-xs font-medium text-teal-300">
          Project Case Study · Telangana HMIS · FY2018–19 to FY2020–21 (Provisional)
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
          Telangana District Health-Service Segmentation
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          Adapting a hospital segmentation analytical brief to public district-year Health
          Management Information System (HMIS) aggregates across 31 paired districts, with a
          dedicated diagnostic focus on Hyderabad.
        </p>
      </header>

      {/* 01. Objective & Data Sources */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ScrollReveal motionEnabled={motionEnabled} variant="right" delayMs={0} className="h-full">
          <div className="h-full rounded-2xl border border-indigo-400/20 bg-[#0B1126] p-6 space-y-3">
            <h2 className="font-display text-xl font-semibold text-white">
              01. Analytical Objective
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Hospital-level segmentation frameworks typically rely on facility admissions, beds,
              and revenue. Because those hospital billing and clinical micro-records are not publicly
              available in this workspace dataset, this project adapts the segmentation brief to
              district-year public HMIS aggregates so planners can distinguish core high-throughput
              districts from lower-activity districts and track year-over-year stability.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal motionEnabled={motionEnabled} variant="left" delayMs={100} className="h-full">
          <div className="h-full rounded-2xl border border-indigo-400/20 bg-[#0B1126] p-6 space-y-3">
            <h2 className="font-display text-xl font-semibold text-white">
              02. Data Scope & Cleaning Discipline
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Source records cover annual allopathic outpatient (OPD) visits and institutional
              deliveries from FY2018–19 through FY2020–21. Only the 31 Telangana districts with
              paired multi-year history were retained for longitudinal comparison, and FY2020–21
              figures are explicitly flagged as provisional throughout every model and chart.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* 03. Model Selection & Why K-means K=2 Was Chosen */}
      <section className="space-y-6">
        <ScrollReveal motionEnabled={motionEnabled} variant="up">
          <div className="space-y-2 max-w-3xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              03. Model Selection & Why K-means (K = 2) Was Chosen
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Candidate clustering solutions were screened against a strict 5% minimum segment-size
              eligibility rule across both comparison periods (requiring at least 2 of 31 districts
              per cluster). K-means with K=2 passed in both periods and achieved a mean silhouette
              score of 0.370.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <ScrollReveal motionEnabled={motionEnabled} variant="up" delayMs={60} className="lg:col-span-7">
            <div className="overflow-x-auto rounded-2xl border border-indigo-400/20 bg-[#0B1126]">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-indigo-400/15 bg-[#090F22] text-xs text-slate-400">
                  <tr>
                    <th className="py-3.5 px-4 font-medium">Candidate Model</th>
                    <th className="py-3.5 px-4 font-medium">5% Size Rule</th>
                    <th className="py-3.5 px-4 font-medium">Mean Silhouette</th>
                    <th className="py-3.5 px-4 font-medium">Outcome</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-indigo-400/10">
                  {MODEL_COMPARISON.map((row) => (
                    <tr key={row.model} className="align-top">
                      <td className="py-4 px-4">
                        <p className="font-medium text-white">{row.model}</p>
                        <p className="text-xs text-slate-400 mt-1">{row.rationale}</p>
                      </td>
                      <td className="py-4 px-4 text-xs text-slate-300 whitespace-nowrap">
                        {row.minSegmentRuleStatus}
                      </td>
                      <td className="py-4 px-4 font-mono text-xs text-lime-300 tabular-nums">
                        {row.meanSilhouette}
                      </td>
                      <td className="py-4 px-4 text-xs font-semibold whitespace-nowrap">
                        <span
                          className={
                            row.selectionOutcome === 'Selected'
                              ? 'text-teal-300'
                              : 'text-slate-400'
                          }
                        >
                          {row.selectionOutcome}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>

          <ScrollReveal motionEnabled={motionEnabled} variant="scale" delayMs={140} className="lg:col-span-5">
            <SilhouetteBenchmarkChart motionEnabled={motionEnabled} />
          </ScrollReveal>
        </div>
      </section>

      {/* 04. Segment Profiles & Migration */}
      <section className="space-y-6">
        <ScrollReveal motionEnabled={motionEnabled} variant="up">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            04. Segment Profiles & Period Migration
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SEGMENT_PROFILES.map((seg, index) => (
            <ScrollReveal
              key={seg.id}
              motionEnabled={motionEnabled}
              delayMs={index * 90}
              variant="scale"
              className="h-full"
            >
              <div className="h-full rounded-2xl border border-indigo-400/20 bg-[#0B1126] p-6 space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-white">{seg.name}</h3>
                  <span className="font-mono text-sm font-semibold text-teal-300 tabular-nums">
                    {seg.districtCount} / {STUDY_META.pairedDistrictCount} districts
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">{seg.summary}</p>
                <p className="text-xs leading-relaxed text-slate-400">{seg.limitationsNote}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal motionEnabled={motionEnabled} variant="up" delayMs={80}>
          <MigrationFlowChart motionEnabled={motionEnabled} />
        </ScrollReveal>
      </section>

      {/* 05. Recommended Actions, Planning Assumptions & Measurable Targets */}
      <section className="space-y-6">
        <ScrollReveal motionEnabled={motionEnabled} variant="up">
          <div className="space-y-2 max-w-3xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              05. Recommended Actions, Cost Assumptions & Targets
            </h2>
            <p className="text-sm text-amber-300/95">
              Important caveat: all recommended cost items below are planning assumptions for
              operational prioritization—not actual approved budgets or proven savings.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {RECOMMENDATIONS.map((rec, index) => (
            <ScrollReveal
              key={rec.id}
              motionEnabled={motionEnabled}
              delayMs={index * 90}
              variant="up"
              className="h-full"
            >
              <article className="h-full rounded-2xl border border-indigo-400/20 bg-[#0B1126] p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-teal-300">{rec.targetGroup}</p>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {rec.actionTitle}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-300">
                    {rec.operationalRationale}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-indigo-400/15 text-xs">
                  <div>
                    <p className="font-medium text-amber-300">Planning Cost Assumption</p>
                    <p className="text-slate-400 leading-relaxed mt-1">
                      {rec.planningCostAssumption}
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-lime-300">Measurable Target</p>
                    <p className="text-slate-300 leading-relaxed mt-1">{rec.measurableTarget}</p>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
};
