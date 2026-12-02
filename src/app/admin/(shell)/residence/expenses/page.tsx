import type { Metadata } from "next";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { getExpenses } from "@/lib/residence/expenses-store";
import { getPayments } from "@/lib/residence/payments-store";
import { getCabins } from "@/lib/residence/cabins-store";
import { ExpensesManager, type IncomeEntry } from "@/components/admin/residence/ExpensesManager";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Troškovi — BJ Residence Admin", robots: { index: false, follow: false } };

export default async function ExpensesPage() {
  if (!isAdminAuthenticated()) {
    return <AdminLogin />;
  }

  const [expenses, payments, cabins] = await Promise.all([getExpenses(), getPayments(), getCabins()]);

  // Income = rent and other payments; deposits are held money, not income.
  const income: IncomeEntry[] = payments
    .filter((p) => p.type === "rent" || p.type === "other")
    .map((p) => ({ date: p.paymentDate, amount: p.amount, currency: p.currency }));

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold text-ink">Troškovi</h1>
        <p className="mt-1 text-sm text-ink/55">Struja, voda, internet, popravke i ostali troškovi objekta, uz pregled po mesecima.</p>
      </div>

      <ExpensesManager
        initialExpenses={expenses}
        income={income}
        cabins={[...cabins].sort((a, b) => a.number - b.number).map((c) => ({ id: c.id, name: c.name }))}
      />
    </div>
  );
}
