import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateYoYChange,
  checkMinSegmentRule,
  formatCount,
  formatSignedPercent,
  generateVerifiedBriefMarkdown,
  validatePairedTotals,
} from './metrics';
import {
  HYDERABAD_METRICS,
  MIGRATION_SUMMARY,
  STUDY_META,
} from '../data/verifiedStudy';

test('Hyderabad OPD YoY change computes accurately from verified figures', () => {
  const opd = HYDERABAD_METRICS[0];
  assert.equal(opd.fy2019_20, 5328226);
  assert.equal(opd.fy2020_21_provisional, 4951514);
  const delta = calculateYoYChange(opd.fy2020_21_provisional, opd.fy2019_20);
  assert.equal(delta.absoluteChange, -376712);
  assert.equal(delta.direction, 'decrease');
  assert.ok(Math.abs(delta.percentChange - -7.07012) < 0.001);
});

test('Hyderabad institutional deliveries YoY change computes accurately', () => {
  const del = HYDERABAD_METRICS[1];
  assert.equal(del.fy2019_20, 129183);
  assert.equal(del.fy2020_21_provisional, 84719);
  const delta = calculateYoYChange(del.fy2020_21_provisional, del.fy2019_20);
  assert.equal(delta.absoluteChange, -44464);
  assert.equal(delta.direction, 'decrease');
  assert.ok(Math.abs(delta.percentChange - -34.41939) < 0.001);
});

test('Paired district counts sum to 31 for both segments and migration', () => {
  assert.equal(
    validatePairedTotals(
      STUDY_META.coreDistrictCount,
      STUDY_META.lowerDistrictCount,
      STUDY_META.pairedDistrictCount
    ),
    true
  );
  assert.equal(
    validatePairedTotals(
      MIGRATION_SUMMARY.retainedCount,
      MIGRATION_SUMMARY.movedCount,
      MIGRATION_SUMMARY.totalPairedDistricts
    ),
    true
  );
});

test('5% minimum segment-size eligibility rule passes for 9 and 22, fails for singleton', () => {
  const coreCheck = checkMinSegmentRule(9, 31, 0.05);
  assert.equal(coreCheck.eligible, true);
  assert.equal(coreCheck.minimumRequiredDistricts, 2);

  const lowerCheck = checkMinSegmentRule(22, 31, 0.05);
  assert.equal(lowerCheck.eligible, true);

  const singletonCheck = checkMinSegmentRule(1, 31, 0.05);
  assert.equal(singletonCheck.eligible, false);
});

test('Formatting helpers and brief markdown output include verified constants', () => {
  assert.equal(formatCount(4951514), '4,951,514');
  assert.equal(formatSignedPercent(-7.0701), '-7.07%');
  const md = generateVerifiedBriefMarkdown();
  assert.ok(md.includes('0.370'));
  assert.ok(md.includes('4,951,514'));
  assert.ok(md.includes('84,719'));
  assert.ok(md.includes('planning assumptions'));
});
