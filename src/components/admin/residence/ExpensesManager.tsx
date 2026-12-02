"use client";

import { useMemo, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { Field, SectionCard, inputClass } from "@/components/admin/ui";
import { Button } from "@/components/ui/Button";
import { formatDateDisplay } from "@/lib/residence/date-math";
import { EXPENSE_CATEGORIES, EXPENSE_CATEGORY_LABEL, EXPENSE_CURRENCIES } from "@/lib/residence/expense-categories";
import type { Expense, ExpenseCategory } from "@/lib/residence/types";

export interface IncomeEntry {
  date: string;
  amount: number;
  currency: string;
}

type Totals = Record<string, number>;

const MONTH_NAMES = ["januar", "februar", "mart", "april", "maj", "jun", "jul", "avgust", "septembar", "oktobar", "novembar", "decembar"];

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function monthLabel(month: string): string {
  const [y, m] = month.split("-");
  return `${MONTH_NAMES[Number(m) - 1]} ${y}.`;
}

/** 12400.5 -> "12.400,5" — manual so server and browser render the same text. */
function formatAmount(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  const [int, dec] = Math.abs(rounded).toFixed(2).split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const decimals = dec === "00" ? "" : `,${dec.replace(/0$/, "")}`;
  return `${rounded < 0 ? "−" : ""}${grouped}${decimals}`;
}

/** Accepts "12400", "12.400", "12 400", "1.250,50" and "35.5". */
function parseAmount(raw: string): number {
  let v = raw.replace(/\s/g, "");
  if (v.includes(",")) v = v.replace(/\./g, "").replace(",", ".");
  else if (/^\d{1,3}(\.\d{3})+$/.test(v)) v = v.replace(/\./g, "");
  return Number(v);
}

function formatTotals(totals: Totals, signed = false): string {
  const parts = Object.entries(totals)
    .filter(([, v]) => v !== 0)
    .map(([c, v]) => `${signed && v > 0 ? "+" : ""}${formatAmount(v)} ${c}`);
  return parts.length ? parts.join(" · ") : "0";
}

function addTo(totals: Totals, currency: string, amount: number) {
  totals[currency] = (totals[currency] ?? 0) + amount;
}

interface FormState {
  date: string;
  category: ExpenseCategory;
  amount: string;
  currency: string;
  cabinId: string;
  note: string;
}

function emptyForm(currency: string): FormState {
  return { date: todayISO(), category: "electricity", amount: "", currency, cabinId: "", note: "" };
}

export function ExpensesManager({
  initialExpenses,
  income,
  cabins,
}: {
  initialExpenses: Expense[];
  income: IncomeEntry[];
  cabins: { id: string; name: string }[];
}) {
  const [expenses, setExpenses] = useState(initialExpenses);
  const lastCurrency = [...initialExpenses].sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0]?.currency ?? "RSD";
  const [form, setForm] = useState<FormState>(() => emptyForm(lastCurrency));
  const [editingId, setEditingId] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");
  const [month, setMonth] = useState(todayISO().slice(0, 7));

  const cabinName = useMemo(() => new Map(cabins.map((c) => [c.id, c.name])), [cabins]);

  const months = useMemo(() => {
    const set = new Set([todayISO().slice(0, 7), ...expenses.map((e) => e.date.slice(0, 7))]);
    return Array.from(set).sort().reverse();
  }, [expenses]);

  const inMonth = (date: string) => !month || date.startsWith(month);
  const visible = expenses.filter((e) => inMonth(e.date)).sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));

  const expenseTotals: Totals = {};
  const byCategory = new Map<ExpenseCategory, Totals>();
  for (const e of visible) {
    addTo(expenseTotals, e.currency, e.amount);
    const t = byCategory.get(e.category) ?? {};
    addTo(t, e.currency, e.amount);
    byCategory.set(e.category, t);
  }
  const incomeTotals: Totals = {};
  for (const i of income) if (inMonth(i.date)) addTo(incomeTotals, i.currency, i.amount);
  const net: Totals = { ...incomeTotals };
  for (const [c, v] of Object.entries(expenseTotals)) addTo(net, c, -v);
  const periodLabel = month ? monthLabel(month) : "ukupno";

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function startEdit(e: Expense) {
    setEditingId(e.id);
    setForm({ date: e.date, category: e.category, amount: String(e.amount), currency: e.currency, cabinId: e.cabinId ?? "", note: e.note });
    setStatus("idle");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setEditingId(null);
    setForm((f) => emptyForm(f.currency));
    setStatus("idle");
  }

  async function save() {
    const amount = parseAmount(form.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      setStatus("error");
      return;
    }
    setStatus("saving");
    try {
      const res = await fetch(editingId ? `/api/admin/residence/expenses/${editingId}` : "/api/admin/residence/expenses", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, amount }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error("failed");
      const saved: Expense = data.expense;
      setExpenses((prev) => (editingId ? prev.map((e) => (e.id === saved.id ? saved : e)) : [...prev, saved]));
      setMonth(saved.date.slice(0, 7));
      resetForm();
    } catch {
      setStatus("error");
    }
  }

  async function remove(e: Expense) {
    if (!window.confirm(`Obrisati trošak ${EXPENSE_CATEGORY_LABEL[e.category]} ${formatAmount(e.amount)} ${e.currency} (${formatDateDisplay(e.date)})?`)) return;
    const res = await fetch(`/api/admin/residence/expenses/${e.id}`, { method: "DELETE" });
    if (res.ok) {
      setExpenses((prev) => prev.filter((x) => x.id !== e.id));
      if (editingId === e.id) resetForm();
    } else {
      window.alert("Brisanje nije uspelo, pokušaj ponovo.");
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <SectionCard title={editingId ? "Izmena troška" : "Novi trošak"} description="Upiši račun čim ga platiš — zbir po mesecu se računa sam.">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Vrsta">
            <select value={form.category} onChange={(e) => set("category", e.target.value as ExpenseCategory)} className={inputClass}>
              {EXPENSE_CATEGORIES.map((c) => (
                <option key={c} value={c}>{EXPENSE_CATEGORY_LABEL[c]}</option>
              ))}
            </select>
          </Field>
          <Field label="Iznos">
            <div className="flex gap-2">
              <input
                type="text"
                inputMode="decimal"
                placeholder="npr. 12400"
                value={form.amount}
                onChange={(e) => set("amount", e.target.value.replace(/[^\d., ]/g, ""))}
                className={`${inputClass} min-w-0 flex-1`}
              />
              <div className="w-24 shrink-0">
                <select value={form.currency} onChange={(e) => set("currency", e.target.value)} className={inputClass} aria-label="Valuta">
                  {EXPENSE_CURRENCIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
          </Field>
          <Field label="Datum plaćanja">
            <input type="date" value={form.date} onChange={(e) => set("date", e.target.value)} className={inputClass} />
          </Field>
          <Field label="Kabina">
            <select value={form.cabinId} onChange={(e) => set("cabinId", e.target.value)} className={inputClass}>
              <option value="">Ceo objekat</option>
              {cabins.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </Field>
          <Field label="Napomena" className="sm:col-span-2">
            <input value={form.note} onChange={(e) => set("note", e.target.value)} placeholder="npr. račun za oktobar" className={inputClass} />
          </Field>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button type="button" onClick={save} disabled={status === "saving" || !form.amount}>
            {status === "saving" ? "Čuvanje..." : editingId ? "Sačuvaj izmene" : "Dodaj trošak"}
          </Button>
          {editingId && (
            <Button type="button" variant="ghost" onClick={resetForm}>Otkaži</Button>
          )}
          {status === "error" && <span className="text-sm text-red-700">Greška pri čuvanju — proveri iznos i datum.</span>}
        </div>
      </SectionCard>

      <div className="flex items-center gap-3">
        <span className="text-xs font-semibold uppercase tracking-wide text-ink/50">Mesec</span>
        <select value={month} onChange={(e) => setMonth(e.target.value)} className={`${inputClass} max-w-[200px]`}>
          {months.map((m) => (
            <option key={m} value={m}>{monthLabel(m)}</option>
          ))}
          <option value="">Svi meseci</option>
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile label={`Troškovi — ${periodLabel}`} value={formatTotals(expenseTotals)} />
        <StatTile label={`Prihod (kirije) — ${periodLabel}`} value={formatTotals(incomeTotals)} />
        <StatTile label={`Razlika — ${periodLabel}`} value={formatTotals(net, true)} hint="Po valuti, bez preračunavanja kursa." />
      </div>

      {byCategory.size > 0 && (
        <div className="rounded-2xl border border-ink/8 bg-white/70 p-4 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink/45">Po vrsti troška</p>
          <ul className="mt-2 divide-y divide-ink/5">
            {EXPENSE_CATEGORIES.filter((c) => byCategory.has(c)).map((c) => (
              <li key={c} className="flex justify-between gap-3 py-1.5 text-sm">
                <span className="text-ink/70">{EXPENSE_CATEGORY_LABEL[c]}</span>
                <span className="font-medium text-ink">{formatTotals(byCategory.get(c)!)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {visible.length === 0 ? (
        <p className="text-sm text-ink/50">Nema upisanih troškova za {month ? monthLabel(month) : "izabrani period"}.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {visible.map((e) => (
            <li key={e.id} className="flex items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-white p-3.5">
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink">{EXPENSE_CATEGORY_LABEL[e.category]}</p>
                <p className="truncate text-xs text-ink/50">
                  {formatDateDisplay(e.date)} · {e.cabinId ? cabinName.get(e.cabinId) ?? "Kabina" : "Ceo objekat"}
                  {e.note ? ` · ${e.note}` : ""}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <p className="mr-2 text-sm font-semibold text-ink">{formatAmount(e.amount)} {e.currency}</p>
                <button type="button" onClick={() => startEdit(e)} className="rounded-full p-2 text-ink/50 hover:bg-ink/5 hover:text-ink" aria-label="Izmeni">
                  <Pencil size={15} />
                </button>
                <button type="button" onClick={() => remove(e)} className="rounded-full p-2 text-ink/50 hover:bg-red-50 hover:text-red-700" aria-label="Obriši">
                  <Trash2 size={15} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function StatTile({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-2xl border border-ink/8 bg-white/70 p-4 shadow-soft">
      <p className="text-xs font-semibold uppercase tracking-wide text-ink/45">{label}</p>
      <p className="mt-1.5 text-xl font-semibold text-ink">{value}</p>
      {hint && <p className="mt-1 text-xs text-ink/40">{hint}</p>}
    </div>
  );
}
