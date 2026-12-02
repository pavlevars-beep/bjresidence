import { randomUUID } from "crypto";
import { readCollection, writeCollection } from "./collection-store";
import { EXPENSE_CATEGORIES, EXPENSE_CURRENCIES } from "./expense-categories";
import type { Expense, ExpenseCategory } from "./types";

const BLOB_PATH = "data/residence/expenses.json";

export type ExpenseInput = Pick<Expense, "date" | "category" | "amount" | "currency" | "cabinId" | "note">;

/** Validates and normalizes a create/update body; null when it is not a usable expense. */
export function parseExpenseInput(body: unknown): ExpenseInput | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const amount = Number(b.amount);
  if (typeof b.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(b.date)) return null;
  if (!EXPENSE_CATEGORIES.includes(b.category as ExpenseCategory)) return null;
  if (!Number.isFinite(amount) || amount <= 0) return null;
  if (!(EXPENSE_CURRENCIES as readonly string[]).includes(b.currency as string)) return null;
  return {
    date: b.date,
    category: b.category as ExpenseCategory,
    amount,
    currency: b.currency as string,
    cabinId: typeof b.cabinId === "string" && b.cabinId ? b.cabinId : null,
    note: typeof b.note === "string" ? b.note.trim().slice(0, 500) : "",
  };
}

export async function getExpenses(): Promise<Expense[]> {
  return readCollection<Expense>(BLOB_PATH);
}

export async function createExpense(input: ExpenseInput): Promise<Expense> {
  const items = await getExpenses();
  const now = new Date().toISOString();
  const expense: Expense = { id: randomUUID(), ...input, createdAt: now, updatedAt: now };
  await writeCollection(BLOB_PATH, [...items, expense]);
  return expense;
}

export async function updateExpense(id: string, input: ExpenseInput): Promise<Expense | null> {
  const items = await getExpenses();
  const index = items.findIndex((e) => e.id === id);
  if (index === -1) return null;
  const updated: Expense = { ...items[index], ...input, updatedAt: new Date().toISOString() };
  const next = [...items];
  next[index] = updated;
  await writeCollection(BLOB_PATH, next);
  return updated;
}

export async function deleteExpense(id: string): Promise<boolean> {
  const items = await getExpenses();
  const next = items.filter((e) => e.id !== id);
  if (next.length === items.length) return false;
  await writeCollection(BLOB_PATH, next);
  return true;
}
