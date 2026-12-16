export type RouteId =
  | 'home'
  | 'case-study'
  | 'methods'
  | 'results'
  | 'resources'
  | 'sources';

export interface HyderabadMetricSeries {
  id: 'opd' | 'deliveries';
  label: string;
  unit: string;
  fy2019_20: number;
  fy2020_21_provisional: number;
  contextNote: string;
}

export interface SegmentProfile {
  id: 'core' | 'lower';
  name: string;
  districtCount: number;
  sharePercent: number;
  accentColor: 'aqua' | 'violet';
  summary: string;
  operationalFocus: string;
  limitationsNote: string;
}

export interface ModelCandidateRow {
  model: string;
  kValue: string;
  minSegmentRuleStatus: 'Passed in both periods' | 'Evaluated against 5% floor' | 'Violates 5% rule / unstable';
  meanSilhouette: string;
  selectionOutcome: 'Selected' | 'Not selected';
  rationale: string;
}

export interface ActionRecommendation {
  id: string;
  targetGroup: string;
  actionTitle: string;
  operationalRationale: string;
  planningCostAssumption: string;
  measurableTarget: string;
}

export interface ResourceArtifact {
  id: string;
  title: string;
  expectedFormat: string;
  category: string;
  workspaceStatus: 'generated-brief' | 'not-supplied';
  description: string;
  filePathHint: string;
}

export interface SourceLink {
  id: string;
  organization: string;
  title: string;
  url: string;
  coverage: string;
}

export const HERO_ARTWORK_PATH = '/src/assets/images/telangana_data_topology_1797398901566.jpg';

export const STUDY_META = {
  title: 'Telangana District Health-Service Segmentation',
  focusSubtitle: 'Hyderabad Focus · Public HMIS District-Year Aggregates',
  periodRange: 'FY2018–19 to FY2020–21 (Provisional)',
  pairedDistrictCount: 31,
  provisionalYear: 'FY2020–21',
  dataGrain: 'District-year aggregate counts (no patient-level or hospital billing records)',
  selectedModel: 'K-means (K = 2)',
  meanSilhouette: 0.37,
  minSegmentRulePct: 5,
  coreDistrictCount: 9,
  lowerDistrictCount: 22,
  stayedDistrictCount: 26,
  movedDistrictCount: 5,
} as const;

export const HYDERABAD_METRICS: HyderabadMetricSeries[] = [
  {
    id: 'opd',
    label: 'Allopathic Outpatient (OPD) Visits',
    unit: 'Annual visits (count)',
    fy2019_20: 5328226,
    fy2020_21_provisional: 4951514,
    contextNote:
      'FY2020–21 provisional aggregate reflects a 376,712-visit contraction (-7.07%) relative to FY2019–20 across public HMIS district totals.',
  },
  {
    id: 'deliveries',
    label: 'Institutional Deliveries',
    unit: 'Annual deliveries (count)',
    fy2019_20: 129183,
    fy2020_21_provisional: 84719,
    contextNote:
      'FY2020–21 provisional aggregate dropped by 44,464 institutional deliveries (-34.42%) compared with FY2019–20, underscoring sharper disruption in facility-based maternal volume than general OPD.',
  },
];

export const SEGMENT_PROFILES: SegmentProfile[] = [
  {
    id: 'core',
    name: 'Core Service Districts',
    districtCount: 9,
    sharePercent: (9 / 31) * 100,
    accentColor: 'aqua',
    summary:
      'High-volume regional service hubs led by Hyderabad that concentrate tertiary outpatient throughput and institutional delivery capacity.',
    operationalFocus:
      'Prioritize surge-capacity resilience, referral load balancing, and provisional reporting reconciliation across FY2020–21.',
    limitationsNote:
      'Cluster membership reflects district-year aggregate volume rather than individual facility occupancy or bed counts.',
  },
  {
    id: 'lower',
    name: 'Lower-Activity Districts',
    districtCount: 22,
    sharePercent: (22 / 31) * 100,
    accentColor: 'violet',
    summary:
      'Majority cohort representing 70.97% of Telangana’s 31 paired districts, exhibiting lower annual allopathic OPD and institutional delivery volumes.',
    operationalFocus:
      'Strengthen primary-care capture, maternal delivery access, and outreach continuity to prevent referral bottlenecks into core districts.',
    limitationsNote:
      'Lower aggregate totals do not identify clinical case mix, severity, or private-sector substitution.',
  },
];

export const MIGRATION_SUMMARY = {
  fromPeriod: 'FY2019–20',
  toPeriod: 'FY2020–21 (Provisional)',
  totalPairedDistricts: 31,
  retainedCount: 26,
  movedCount: 5,
  retainedPercent: (26 / 31) * 100,
  movedPercent: (5 / 31) * 100,
  note:
    'Out of 31 districts with paired historical records, 26 maintained their cluster classification while 5 shifted segments between FY2019–20 and provisional FY2020–21. Exact district-by-district transition pairs require the external assignment CSV.',
};

export const MODEL_COMPARISON: ModelCandidateRow[] = [
  {
    model: 'K-means Clustering',
    kValue: 'K = 2',
    minSegmentRuleStatus: 'Passed in both periods',
    meanSilhouette: '0.370',
    selectionOutcome: 'Selected',
    rationale:
      'Met the >=5% minimum segment-size constraint (>=2 of 31 districts) across both paired comparison periods with cohesive separation (9 core vs 22 lower-activity districts in FY2020–21 provisional).',
  },
  {
    model: 'Higher-K Partitions (K >= 3)',
    kValue: 'K = 3+',
    minSegmentRuleStatus: 'Violates 5% rule / unstable',
    meanSilhouette: 'Not retained (disqualified by 5% size gate)',
    selectionOutcome: 'Not selected',
    rationale:
      'Isolates single-district extreme outliers (such as Hyderabad at 1/31 = 3.23% of districts), breaking the 5% minimum segment-size eligibility threshold in at least one period.',
  },
  {
    model: 'Alternative Unconstrained Clustering',
    kValue: 'Variable',
    minSegmentRuleStatus: 'Evaluated against 5% floor',
    meanSilhouette: 'See external model comparison table if supplied',
    selectionOutcome: 'Not selected',
    rationale:
      'Candidate alternatives either produced singleton clusters below the 5% floor or lacked clear paired-period interpretability compared with K-means K=2.',
  },
];

export const RECOMMENDATIONS: ActionRecommendation[] = [
  {
    id: 'hyderabad-maternal-recovery',
    targetGroup: 'Hyderabad Core Hub (FY2020–21 Provisional Watch)',
    actionTitle: 'Audit maternal referral & delivery drop-off (-34.42% provisional)',
    operationalRationale:
      'Hyderabad institutional deliveries fell from 129,183 (FY2019–20) to 84,719 (FY2020–21 provisional), a steeper contraction than allopathic OPD (-7.07%).',
    planningCostAssumption:
      'Planning assumption only: allocate rapid maternal outreach & HMIS reconciliation team hours using existing state maternal-health cell staff rather than new capital spend (not an actual budget or proven savings).',
    measurableTarget:
      'Verify provisional FY2020–21 reporting completeness within 1 reporting cycle and track quarterly institutional delivery recovery toward FY2019–20 baseline (129,183/year).',
  },
  {
    id: 'migration-monitoring',
    targetGroup: '5 Migrated Districts (FY2019–20 -> FY2020–21)',
    actionTitle: 'Stabilize transition-tier districts that shifted segments',
    operationalRationale:
      'While 26 of 31 paired districts kept their segment, 5 districts (16.1%) changed classification between periods, indicating sensitivity near the core/lower boundary.',
    planningCostAssumption:
      'Planning assumption only: prioritize targeted data-quality audits and district HMIS review workshops before committing facility-level resource reallocations (not an actual budget).',
    measurableTarget:
      'Re-score all 5 transitioned districts once FY2020–21 HMIS figures finalize from provisional status; measure year-over-year OPD and delivery variance.',
  },
  {
    id: 'lower-activity-capacity',
    targetGroup: '22 Lower-Activity Districts (71.0% of Cohort)',
    actionTitle: 'Strengthen baseline primary OPD & institutional delivery retention',
    operationalRationale:
      '22 districts sit in the lower-activity cluster in FY2020–21 (provisional), creating potential referral pressure on the 9 core service districts.',
    planningCostAssumption:
      'Planning assumption only: model mobile antenatal outreach and PHC scheduling pilots as illustrative operational levers pending facility-level budget validation.',
    measurableTarget:
      'Track district-year OPD and delivery growth rate annually across the 22-district cohort using paired HMIS denominators.',
  },
];

export const DATA_AVAILABILITY_MATRIX = [
  {
    measure: 'District-year Allopathic Outpatient (OPD) Visits',
    status: 'Available' as const,
    detail: 'Public HMIS annual district totals (FY2018–19 to FY2020–21 provisional).',
  },
  {
    measure: 'District-year Institutional Deliveries',
    status: 'Available' as const,
    detail: 'Public HMIS annual district totals across 31 paired Telangana districts.',
  },
  {
    measure: 'Patient-Level Records & Demographics',
    status: 'Unavailable' as const,
    detail: 'Not present in public district-year HMIS aggregates.',
  },
  {
    measure: 'Hospital-Level / Facility Identifiers',
    status: 'Unavailable' as const,
    detail: 'Aggregated to district-year grain; individual hospital throughput is unobserved.',
  },
  {
    measure: 'Revenue & Hospital Billing Data',
    status: 'Unavailable' as const,
    detail: 'No financial, payer, or billing variables exist in the HMIS aggregate extract.',
  },
  {
    measure: 'Diagnoses (ICD Codes) & Case Mix',
    status: 'Unavailable' as const,
    detail: 'Only broad allopathic OPD and institutional delivery counts are available.',
  },
  {
    measure: 'Inpatient Admissions, Beds, Length of Stay & Readmissions',
    status: 'Unavailable' as const,
    detail: 'Not available; requires hospital-level clinical/IPD administrative systems.',
  },
];

export const RESOURCE_ARTIFACTS: ResourceArtifact[] = [
  {
    id: 'verified-brief-md',
    title: 'Verified Case Study Summary (Markdown)',
    expectedFormat: 'Markdown (.md)',
    category: 'Generated from verified brief',
    workspaceStatus: 'generated-brief',
    description:
      'Clean downloadable summary containing strictly the verified findings, Hyderabad figures, K=2 silhouette (0.370), 22/9 split, 26/5 migration, limitations, and planning assumptions.',
    filePathHint: 'Generated client-side from verifiedStudy.ts',
  },
  {
    id: 'verified-metrics-json',
    title: 'Verified Metrics Snapshot (JSON)',
    expectedFormat: 'JSON (.json)',
    category: 'Generated from verified brief',
    workspaceStatus: 'generated-brief',
    description:
      'Machine-readable JSON of all verified district counts, Hyderabad FY2019–20 vs FY2020–21 provisional totals, and model eligibility thresholds.',
    filePathHint: 'Generated client-side from verifiedStudy.ts',
  },
  {
    id: 'full-report',
    title: 'Project Technical Report',
    expectedFormat: 'PDF / Markdown Report',
    category: 'Source artifact',
    workspaceStatus: 'not-supplied',
    description:
      'Full narrative report document. Not bundled inside the starter workspace directory; place in public/resources/ to enable direct file download.',
    filePathHint: 'public/resources/report.pdf',
  },
  {
    id: 'analysis-notebook',
    title: 'Clustering & EDA Analysis Notebook',
    expectedFormat: 'Jupyter Notebook (.ipynb)',
    category: 'Source artifact',
    workspaceStatus: 'not-supplied',
    description:
      'Python notebook covering HMIS cleaning, standardization, and K-means clustering. Not included in this workspace folder.',
    filePathHint: 'public/resources/telangana_hmis_segmentation.ipynb',
  },
  {
    id: 'district-assignments-csv',
    title: '31-District Segment Assignments & Migration CSV',
    expectedFormat: 'CSV (.csv)',
    category: 'Source artifact',
    workspaceStatus: 'not-supplied',
    description:
      'Per-district cluster labels and FY2019–20 to FY2020–21 migration rows. Omitted intentionally rather than fabricated.',
    filePathHint: 'public/resources/district_assignments.csv',
  },
  {
    id: 'model-comparison-csv',
    title: 'Candidate Model & Profile Comparison CSV',
    expectedFormat: 'CSV (.csv)',
    category: 'Source artifact',
    workspaceStatus: 'not-supplied',
    description:
      'Full candidate K evaluation matrix and centroid profile table. Not bundled in the workspace folder.',
    filePathHint: 'public/resources/model_comparison.csv',
  },
];

export const SOURCE_LINKS: SourceLink[] = [
  {
    id: 'mohfw-hmis',
    organization: 'Ministry of Health & Family Welfare (MoHFW), Government of India',
    title: 'Health Management Information System (HMIS) Portal & Standard Reports',
    url: 'https://hmis.mohfw.gov.in/',
    coverage: 'Primary national source for public district-level HMIS annual aggregates, including allopathic OPD visits and institutional deliveries.',
  },
  {
    id: 'data-gov-in',
    organization: 'Open Government Data (OGD) Platform India',
    title: 'data.gov.in — Health & Family Welfare District Datasets',
    url: 'https://data.gov.in/',
    coverage: 'Publicly accessible district-year HMIS data releases covering FY2018–19 through provisional FY2020–21.',
  },
  {
    id: 'telangana-health',
    organization: 'Government of Telangana — Health, Medical & Family Welfare Department',
    title: 'Telangana State Health & Family Welfare Portal',
    url: 'https://health.telangana.gov.in/',
    coverage: 'State administrative context for Telangana’s district health system and Hyderabad tertiary concentration.',
  },
];
