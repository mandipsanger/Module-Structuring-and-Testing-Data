
import assert from "node:assert/strict";
import { test } from "node:test";

import { getAngleType } from "../implement/1-get-angle-type.js";

// Case 1: Acute angles
test(`should return "Acute angle" when (0 < angle < 90)`, () => {
  assert.equal(getAngleType(1), "Acute angle");
  assert.equal(getAngleType(45), "Acute angle");
  assert.equal(getAngleType(89), "Acute angle");
});

// Case 2: Right angle
test(`should return "Right angle" when angle is 90`, () => {
  assert.equal(getAngleType(90), "Right angle");
});

// Case 3: Obtuse angles
test(`should return "Obtuse angle" when 90 < angle < 180`, () => {
  assert.equal(getAngleType(95), "Obtuse angle");
  assert.equal(getAngleType(100), "Obtuse angle");
  assert.equal(getAngleType(179), "Obtuse angle");
});

// Case 4: Straight angle
test(`should return "Straight angle" when angle is 180`, () => {
  assert.equal(getAngleType(180), "Straight angle");
});

// Case 5: Reflex angles
test(`should return "Reflex angle" when 180 < angle < 360`, () => {
  assert.equal(getAngleType(181), "Reflex angle");
  assert.equal(getAngleType(260), "Reflex angle");
  assert.equal(getAngleType(359), "Reflex angle");
});

// Case 6: Invalid angles
test(`should return "Invalid angle" for angles outside the valid range`, () => {
  assert.equal(getAngleType(0), "Invalid angle");
  assert.equal(getAngleType(-10), "Invalid angle");
  assert.equal(getAngleType(360), "Invalid angle");
  assert.equal(getAngleType(500), "Invalid angle");
});
