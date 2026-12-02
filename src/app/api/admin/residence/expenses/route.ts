import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { createExpense, getExpenses, parseExpenseInput } from "@/lib/residence/expenses-store";
import { logActivity } from "@/lib/residence/activity-log-store";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ ok: true, expenses: await getExpenses() });
}

export async function POST(request: Request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  const input = parseExpenseInput(await request.json().catch(() => null));
  if (!input) return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });

  const expense = await createExpense(input);
  await logActivity("expense_created", `Trošak ${expense.amount} ${expense.currency} (${expense.date})`, "expense", expense.id);
  return NextResponse.json({ ok: true, expense });
}
