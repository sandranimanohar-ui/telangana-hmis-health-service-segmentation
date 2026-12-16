import {
  HYDERABAD_METRICS,
  MIGRATION_SUMMARY,
  SEGMENT_PROFILES,
  STUDY_META,
} from '../data/verifiedStudy';

export interface YoYDeltaResult {
  absoluteChange: number;
  percentChange: number;
  direction: 'decrease' | 'increase' | 'flat';
}

export function calculateYoYChange(current: number, previous: number): YoYDeltaResult {
  const absoluteChange = current - previous;
  const percentChange = previous === 0 ? 0 : (absoluteChange / previous) * 100;
  const direction =
    absoluteChange < 0 ? 'decrease' : absoluteChange > 0 ? 'increase' : 'flat';
  return { absoluteChange, percentChange, direction };
}

export interface MinSegmentCheckResult {
  sharePercent: number;
  minimumRequiredDistricts: number;
  eligible: boolean;
}

export function checkMinSegmentRule(
  segmentSize: number,
  totalDistricts: number,
  minShareFraction = 0.05
): MinSegmentCheckResult {
  if (totalDistricts <= 0) {
    return { sharePercent: 0, minimumRequiredDistricts: 0, eligible: false };
  }
  const share = segmentSize / totalDistricts;
  const minimumRequiredDistricts = Math.ceil(totalDistricts * minShareFraction);
  return {
    sharePercent: share * 100,
    minimumRequiredDistricts,
    eligible: share >= minShareFraction && segmentSize > 0,
  };
}

export function validatePairedTotals(
  partA: number,
  partB: number,
  expectedTotal: number
): boolean {
  return partA >= 0 && partB >= 0 && partA + partB === expectedTotal;
}

export function formatCount(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

export function formatSignedPercent(value: number, decimals = 2): string {
  const prefix = value > 0 ? '+' : '';
  return `${prefix}${value.toFixed(decimals)}%`;
}

export function generateVerifiedBriefMarkdown(): string {
  const opd = HYDERABAD_METRICS[0];
  const del = HYDERABAD_METRICS[1];
  const opdDelta = calculateYoYChange(opd.fy2020_21_provisional, opd.fy2019_20);
  const delDelta = calculateYoYChange(del.fy2020_21_provisional, del.fy2019_20);

  return `# ${STUDY_META.title} (Hyderabad Focus)

- **Scope:** ${STUDY_META.periodRange}
- **Paired Districts:** ${STUDY_META.pairedDistrictCount}
- **Data Grain:** ${STUDY_META.dataGrain}
- **Selected Model:** ${STUDY_META.selectedModel} (Mean Silhouette: ${STUDY_META.meanSilhouette.toFixed(3)})
- **Minimum Segment-Size Rule:** >= ${STUDY_META.minSegmentRulePct}% in both periods

## FY2020–21 (Provisional) Segment Split
${SEGMENT_PROFILES.map(
  (s) => `- **${s.name}:** ${s.districtCount} districts (${s.sharePercent.toFixed(1)}%)`
).join('\n')}

## Period Migration (${MIGRATION_SUMMARY.fromPeriod} to ${MIGRATION_SUMMARY.toPeriod})
- **Retained Segment:** ${MIGRATION_SUMMARY.retainedCount} of ${MIGRATION_SUMMARY.totalPairedDistricts} districts (${MIGRATION_SUMMARY.retainedPercent.toFixed(1)}%)
- **Moved Segment:** ${MIGRATION_SUMMARY.movedCount} of ${MIGRATION_SUMMARY.totalPairedDistricts} districts (${MIGRATION_SUMMARY.movedPercent.toFixed(1)}%)

## Hyderabad Focus Metrics
- **${opd.label}:** ${formatCount(opd.fy2020_21_provisional)} (FY2020–21 Provisional) vs ${formatCount(opd.fy2019_20)} (FY2019–20) [${formatCount(opdDelta.absoluteChange)}, ${formatSignedPercent(opdDelta.percentChange)}]
- **${del.label}:** ${formatCount(del.fy2020_21_provisional)} (FY2020–21 Provisional) vs ${formatCount(del.fy2019_20)} (FY2019–20) [${formatCount(delDelta.absoluteChange)}, ${formatSignedPercent(delDelta.percentChange)}]

## Limitations & Planning Caveat
- Records are district-year HMIS aggregates, not patient-level or hospital billing records.
- Unavailable measures: patient records, hospital-level data, revenue, diagnoses, admissions, beds, length of stay, readmissions.
- All recommended costs are planning assumptions, not actual budgets or proven savings.
`;
}
