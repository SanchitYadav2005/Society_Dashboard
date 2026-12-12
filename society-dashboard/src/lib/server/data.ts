// demo data to stimulate a backend API.

import type { Society, Transaction } from "#lib/types.ts";

export const society: Society = {
  id: "green-heights",
  name: "Green Heights",
  expectedMonthlyMaintenance: 120000, // 40 flats × ₹3,000 assumed
};

export const transactions: Transaction[] = [
  {
    id: "t1",
    date: "2026-09-05",
    description: "Maintenance from 36 flats",
    category: "maintenance",
    type: "credit",
    amount: 108000,
  },
  {
    id: "t2",
    date: "2026-09-10",
    description: "Security agency",
    category: "security",
    type: "debit",
    amount: 35000,
  },
  {
    id: "t3",
    date: "2026-09-18",
    description: "Water tanker",
    category: "water",
    type: "debit",
    amount: 9500,
  },
  {
    id: "t4",
    date: "2026-10-05",
    description: "Maintenance from 38 flats",
    category: "maintenance",
    type: "credit",
    amount: 114000,
  },
  {
    id: "t5",
    date: "2026-10-10",
    description: "Security agency",
    category: "security",
    type: "debit",
    amount: 35000,
  },
  {
    id: "t6",
    date: "2026-10-18",
    description: "Water tanker",
    category: "water",
    type: "debit",
    amount: 10000,
  },
  {
    id: "t7",
    date: "2026-10-22",
    description: "Lift repair",
    category: "repairs",
    type: "debit",
    amount: 18000,
  },
  {
    id: "t8",
    date: "2026-11-05",
    description: "Maintenance from 35 flats",
    category: "maintenance",
    type: "credit",
    amount: 105000,
  },
  {
    id: "t9",
    date: "2026-11-08",
    description: "Bank interest",
    category: "interest",
    type: "credit",
    amount: 2400,
  },
  {
    id: "t10",
    date: "2026-11-10",
    description: "Security agency",
    category: "security",
    type: "debit",
    amount: 35000,
  },
  {
    id: "t11",
    date: "2026-11-18",
    description: "Water tanker",
    category: "water",
    type: "debit",
    amount: 11800,
  },
  {
    id: "t12",
    date: "2026-11-25",
    description: "Common area power",
    category: "electricity",
    type: "debit",
    amount: 14200,
  },
];
