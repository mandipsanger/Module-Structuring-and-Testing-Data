
import assert from "node:assert";
import test from "node:test";

import { isProperFraction } from "../implement/2-is-proper-fraction.js";

test("Basic proper fraction", () => {
  assert.equal(isProperFraction(1, 2), true);
});

test("Numerator is greater than denominator", () => {
  assert.equal(isProperFraction(5, 3), false);
  assert.equal(isProperFraction(-5, 3), false);
  assert.equal(isProperFraction(5, -3), false);
  assert.equal(isProperFraction(-5, -3), false);
});

test("Numerator and denominator are equal", () => {
  assert.equal(isProperFraction(4, 4), false);
  assert.equal(isProperFraction(-4, 4), false);
  assert.equal(isProperFraction(4, -4), false);
  assert.equal(isProperFraction(-4, -4), false);
});

test("Numerator is smaller than denominator", () => {
  assert.equal(isProperFraction(2, 5), true);
  assert.equal(isProperFraction(-2, 5), true);
  assert.equal(isProperFraction(2, -5), false);
  assert.equal(isProperFraction(-2, -5), true);
});

test("Zero numerator and positive denominator", () => {
  assert.equal(isProperFraction(0, 5), true);
});

test("Zero numerator and negative denominator", () => {
  assert.equal(isProperFraction(0, -5), false);
});

test("Positive numerator and zero denominator", () => {
  assert.equal(isProperFraction(5, 0), false);
});

test("Negative numerator and zero denominator", () => {
  assert.equal(isProperFraction(-5, 0), false);
});

test("Both numerator and denominator are zero", () => {
  assert.equal(isProperFraction(0, 0), false);
});

test("Negative numerator and positive denominator", () => {
  assert.equal(isProperFraction(-2, 5), true);
});

test("Positive numerator and negative denominator", () => {
  assert.equal(isProperFraction(2, -5), false);
});

test("Both numerator and denominator are negative", () => {
  assert.equal(isProperFraction(-4, -5), true);
});
