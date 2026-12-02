import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { deleteExpense, parseExpenseInput, updateExpense } from "@/lib/residence/expenses-store";
import { logActivity } from "@/lib/residence/activity-log-store";

export const dynamic = "force-dynamic";

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  const input = parseExpenseInput(await request.json().catch(() => null));
  if (!input) return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });

  const expense = await updateExpense(params.id, input);
  if (!expense) return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });
  await logActivity("expense_updated", "Trošak izmenjen", "expense", params.id);
  return NextResponse.json({ ok: true, expense });
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  const deleted = await deleteExpense(params.id);
  if (!deleted) return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });
  await logActivity("expense_deleted", "Trošak obrisan", "expense", params.id);
  return NextResponse.json({ ok: true });
}
