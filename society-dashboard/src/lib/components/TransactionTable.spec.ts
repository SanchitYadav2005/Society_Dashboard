// @vitest-environment jsdom
import { render, screen } from "@testing-library/svelte";
import { describe, expect, it } from "vitest";
import TransactionTable from "#lib/components/TransactionTable.svelte";
import type { Transaction } from "#lib/types.ts";

const transactions: Transaction[] = [
  {
    id: "1",
    date: "2026-11-05",
    description: "Maintenance",
    category: "maintenance",
    type: "credit",
    amount: 105000,
  },
  {
    id: "2",
    date: "2026-11-10",
    description: "Security agency",
    category: "security",
    type: "debit",
    amount: 35000,
  },
];

describe("TransactionTable", () => {
  it("renders one row per transaction", () => {
    render(TransactionTable, { transactions });
    // +1 for the header row
    expect(screen.getAllByRole("row")).toHaveLength(transactions.length + 1);
  });

  it("shows a message when there are no transactions", () => {
    render(TransactionTable, { transactions: [] });
    expect(
      screen.getByText("No transactions match these filters."),
    ).toBeDefined();
    expect(screen.queryByRole("table")).toBeNull();
  });
});
