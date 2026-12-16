import React from 'react';
import { ExternalLink } from 'lucide-react';
import { DATA_AVAILABILITY_MATRIX, SOURCE_LINKS } from '../data/verifiedStudy';
import { ScrollReveal } from '../components/MotionPrimitives';

interface SourcesPageProps {
  motionEnabled: boolean;
}

export const SourcesPage: React.FC<SourcesPageProps> = ({ motionEnabled }) => {
  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-10 pb-16 space-y-14">
      <header className="space-y-4 max-w-3xl">
        <p className="text-xs font-medium text-rose-300">
          Sources & Limitations · Scope & Grain Disclosure
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
          Public Sources & Unavailable Hospital Measures
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          All findings are derived from public district-year HMIS aggregates (FY2018–19 to
          provisional FY2020–21). Patient-level clinical records and hospital billing measures are
          explicitly absent and never inferred.
        </p>
      </header>

      {/* Public Source Portals */}
      <section className="space-y-5">
        <ScrollReveal motionEnabled={motionEnabled} variant="up">
          <h2 className="font-display text-2xl font-bold text-white">
            Cited Public Data Portals
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SOURCE_LINKS.map((src, index) => (
            <ScrollReveal
              key={src.id}
              motionEnabled={motionEnabled}
              delayMs={index * 80}
              variant="up"
              className="h-full"
            >
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group h-full rounded-2xl border border-indigo-400/20 bg-[#0B1126] p-6 flex flex-col justify-between space-y-4 hover:border-teal-400/50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
              >
                <div className="space-y-2">
                  <p className="text-xs text-slate-400">{src.organization}</p>
                  <h3 className="font-display text-lg font-semibold text-white group-hover:text-teal-300 transition-colors">
                    {src.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-300">{src.coverage}</p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-300">
                  <span>Open public portal</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Available vs Unavailable Measures Matrix */}
      <ScrollReveal motionEnabled={motionEnabled}>
        <section className="space-y-5">
          <div className="space-y-2 max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-white">
              Data Grain Audit: What Is Present vs. Unavailable
            </h2>
            <p className="text-sm text-slate-300">
              Available records are district-year aggregates, not patient-level or hospital billing
              data. Any cost estimates in this brief represent planning assumptions, not actual
              budgets or proven savings.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-indigo-400/20 bg-[#0B1126]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-indigo-400/15 bg-[#090F22] text-xs text-slate-400">
                <tr>
                  <th className="py-3.5 px-4 font-medium">Measure / Dimension</th>
                  <th className="py-3.5 px-4 font-medium">Status</th>
                  <th className="py-3.5 px-4 font-medium">Evidence Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-indigo-400/10">
                {DATA_AVAILABILITY_MATRIX.map((row) => (
                  <tr key={row.measure}>
                    <td className="py-4 px-4 font-medium text-white">{row.measure}</td>
                    <td className="py-4 px-4 text-xs font-semibold whitespace-nowrap">
                      <span
                        className={
                          row.status === 'Available' ? 'text-lime-300' : 'text-rose-300'
                        }
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-xs text-slate-300">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
};
