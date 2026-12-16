import React, { useState } from 'react';
import { AlertCircle, Check, Download } from 'lucide-react';
import {
  HYDERABAD_METRICS,
  MIGRATION_SUMMARY,
  MODEL_COMPARISON,
  RESOURCE_ARTIFACTS,
  SEGMENT_PROFILES,
  STUDY_META,
} from '../data/verifiedStudy';
import { generateVerifiedBriefMarkdown } from '../utils/metrics';
import { ScrollReveal } from '../components/MotionPrimitives';

interface ResourcesPageProps {
  motionEnabled: boolean;
}

export const ResourcesPage: React.FC<ResourcesPageProps> = ({ motionEnabled }) => {
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const triggerDownload = (filename: string, content: string, mimeType: string, id: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadedId(id);
    window.setTimeout(() => setDownloadedId(null), 2200);
  };

  const handleDownloadArtifact = (id: string) => {
    if (id === 'verified-brief-md') {
      triggerDownload(
        'telangana-hmis-verified-brief.md',
        generateVerifiedBriefMarkdown(),
        'text/markdown;charset=utf-8',
        id
      );
      return;
    }

    if (id === 'verified-metrics-json') {
      const payload = JSON.stringify(
        {
          studyMeta: STUDY_META,
          hyderabadMetrics: HYDERABAD_METRICS,
          segmentProfiles: SEGMENT_PROFILES,
          migrationSummary: MIGRATION_SUMMARY,
          modelComparison: MODEL_COMPARISON,
        },
        null,
        2
      );
      triggerDownload(
        'telangana-hmis-verified-metrics.json',
        payload,
        'application/json;charset=utf-8',
        id
      );
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-10 pb-16 space-y-12">
      <header className="space-y-4 max-w-3xl">
        <p className="text-xs font-medium text-sky-300">
          Resources & Downloads · Transparent Workspace Inventory
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
          Project Files & Verified Exports
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          To uphold strict analytical integrity, this site never fabricates missing CSV rows or
          synthetic notebooks. You can export the verified brief and JSON metrics below, while
          external source files not bundled in this starter folder are flagged transparently.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {RESOURCE_ARTIFACTS.map((artifact, index) => {
          const isAvailable = artifact.workspaceStatus === 'generated-brief';
          const justDownloaded = downloadedId === artifact.id;
          return (
            <ScrollReveal
              key={artifact.id}
              motionEnabled={motionEnabled}
              delayMs={index * 75}
              variant="up"
              className="h-full"
            >
              <div className="h-full rounded-2xl border border-indigo-400/20 bg-[#0B1126] p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <p className="text-xs text-slate-400">
                    {artifact.category} · {artifact.expectedFormat}
                  </p>
                  <h2 className="font-display text-xl font-semibold text-white">
                    {artifact.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {artifact.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-indigo-400/15 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs text-slate-400 truncate max-w-[260px]">
                    {artifact.filePathHint}
                  </span>

                  {isAvailable ? (
                    <button
                      type="button"
                      onClick={() => handleDownloadArtifact(artifact.id)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-400 text-slate-950 font-semibold text-xs hover:bg-teal-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
                    >
                      {justDownloaded ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Downloaded</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Download</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs text-amber-300/90 font-medium">
                      <AlertCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Not in supplied workspace</span>
                    </span>
                  )}
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </section>
    </div>
  );
};
