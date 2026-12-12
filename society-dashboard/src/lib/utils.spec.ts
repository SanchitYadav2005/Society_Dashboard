import { describe, expect, it } from "vitest";
import type { Transaction } from "#lib/types.ts";
import { calculateSummary } from "#lib/utils.ts";

const base = { date: "2026-11-01", description: "Test" };

const sample: Transaction[] = [
  { ...base, id: "1", category: "maintenance", type: "credit", amount: 105000 },
  { ...base, id: "2", category: "interest", type: "credit", amount: 2400 },
  { ...base, id: "3", category: "security", type: "debit", amount: 35000 },
];

describe("calculateSummary", () => {
  it("calculates totals, balance and collection rate", () => {
    expect(calculateSummary(sample, 120000)).toEqual({
      collected: 107400,
      spent: 35000,
      balance: 72400,
      collectionRate: 87.5, // interest is excluded
    });
  });

  it("does not divide by zero", () => {
    expect(calculateSummary([], 0).collectionRate).toBe(0);
  });
});
