import type { ExpenseCategory } from "./types";

/** Client-safe list + labels (expenses-store.ts imports Node's crypto, so it can't be used in components). */
export const EXPENSE_CATEGORY_LABEL: Record<ExpenseCategory, string> = {
  electricity: "Struja",
  water: "Voda",
  internet: "Internet",
  utilities: "Komunalije / Infostan",
  cleaning: "Čišćenje i posteljina",
  maintenance: "Održavanje i popravke",
  supplies: "Potrošni materijal",
  taxes: "Porezi i takse",
  other: "Ostalo",
};

export const EXPENSE_CATEGORIES = Object.keys(EXPENSE_CATEGORY_LABEL) as ExpenseCategory[];

export const EXPENSE_CURRENCIES = ["RSD", "€"] as const;
