import assert from "node:assert/strict";
import test from "node:test";
import { sanitizeTaskId } from "./client";

test("sanitizeTaskId normalizes task identifiers for Stellar data keys", () => {
  assert.equal(sanitizeTaskId("Meridian-Smoke_01"), "meridiansmok");
});

test("sanitizeTaskId enforces the twelve-character audit-key budget", () => {
  assert.equal(sanitizeTaskId("abcdefghijklmnop"), "abcdefghijkl");
});

test("sanitizeTaskId falls back when no safe characters remain", () => {
  assert.equal(sanitizeTaskId("---___!!!"), "task");
});
