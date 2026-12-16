import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp,
  computeCenterScale,
  computeDocumentScrollProgress,
  computeElementViewportProgress,
  computeParallaxOffset,
} from './scrollMath';

test('clamp bounds values including non-finite inputs', () => {
  assert.equal(clamp(1.5, 0, 1), 1);
  assert.equal(clamp(-0.2, 0, 1), 0);
  assert.equal(clamp(0.42, 0, 1), 0.42);
  assert.equal(clamp(Number.NaN, 0, 1), 0);
});

test('computeDocumentScrollProgress handles zero-overflow and normal scroll', () => {
  assert.equal(computeDocumentScrollProgress(0, 900, 900), 0);
  assert.equal(computeDocumentScrollProgress(200, 800, 900), 0);
  assert.equal(computeDocumentScrollProgress(450, 1800, 900), 0.5);
  assert.equal(computeDocumentScrollProgress(1200, 1800, 900), 1);
});

test('computeElementViewportProgress tracks travel from entering bottom to exiting top', () => {
  // Element top just at bottom edge of 900px viewport
  assert.equal(computeElementViewportProgress(900, 300, 900), 0);
  // Element centered: top = 300, height = 300 -> bottom = 600 -> traveled = 600 / 1200 = 0.5
  assert.equal(computeElementViewportProgress(300, 300, 900), 0.5);
  // Element bottom just exited top edge: top = -300, height = 300 -> traveled = 1200 / 1200 = 1
  assert.equal(computeElementViewportProgress(-300, 300, 900), 1);
});

test('computeParallaxOffset maps [0, 1] to [-max, +max] centered at 0', () => {
  assert.equal(computeParallaxOffset(0, 24), -24);
  assert.equal(computeParallaxOffset(0.5, 24), 0);
  assert.equal(computeParallaxOffset(1, 24), 24);
});

test('computeCenterScale peaks at viewport center and softens at edges', () => {
  assert.ok(Math.abs(computeCenterScale(0.5, 0.97, 1) - 1) < 1e-9);
  assert.ok(Math.abs(computeCenterScale(0, 0.97, 1) - 0.97) < 1e-9);
  assert.ok(Math.abs(computeCenterScale(1, 0.97, 1) - 0.97) < 1e-9);
});
