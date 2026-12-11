
"use client";

import { useEffect, useState } from "react";
import Header from "@/components/dashboard/header";
import SummaryCard from "@/components/dashboard/SummaryCard";
import ExpenseForm from "@/components/dashboard/ExpenseForm";
import { getExpenses, getMonthlyReport } from "@/lib/api";
import ExpenseHistory from "@/components/dashboard/ExpenseHistory";
type DailyEntry = {
  _id: string;
  date: string;
  dailyTotal: number;
  items: {
    productName: string;
    quantity: number;
    unit: string;
    price: number;
    totalPrice: number;
  }[];
};

export default function Home() {
  const [entries, setEntries] = useState<DailyEntry[]>([]);
  const [monthlyTotal, setMonthlyTotal] = useState(0);
  const [totalDays, setTotalDays] = useState(0);
  const [loading, setLoading] = useState(true);
  const [today, setToday] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const now = new Date();
        const [allEntries, report] = await Promise.all([
          getExpenses(),
          getMonthlyReport(now.getMonth() + 1, now.getFullYear()),
        ]);

        setEntries(allEntries);
        setMonthlyTotal(report.totalExpense);
        setTotalDays(report.totalDays);
        setToday(now.toISOString().split("T")[0]);
      } catch (error) {
        console.error("Failed to load data:", error);
      } finally {
        setLoading(false);
      }
    };

    void loadData();
  }, []);

  const todayTotal = entries
    .filter((entry) => entry.date === today)
    .reduce((sum, entry) => sum + entry.dailyTotal, 0);

  const totalProducts = entries.reduce(
    (sum, entry) => sum + entry.items.length,
    0
  );

  return (
    <main className="min-h-screen bg-orange-50/40">
      <Header />

      <div className="mx-auto max-w-7xl px-5 py-8">
        <h2 className="text-2xl font-bold text-gray-900">
          Welcome to Your Dashboard 👋
        </h2>

        <p className="mt-2 text-gray-500">
          Manage your monthly bazar expenses.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <SummaryCard
            title="Monthly Expense"
            amount={loading ? "Loading..." : `৳ ${monthlyTotal.toLocaleString("en-BD")}`}
            icon="💰"
          />

          <SummaryCard
            title="Today's Expense"
            amount={loading ? "Loading..." : `৳ ${todayTotal.toLocaleString("en-BD")}`}
            icon="🛒"
          />

          <SummaryCard
            title="Total Bazar Days"
            amount={loading ? "Loading..." : String(totalDays)}
            icon="📅"
          />
        </div>

        <div id="add-expense" className="mt-8">
          <ExpenseForm />
        </div>


<ExpenseHistory />
        <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">
            Total Products: {loading ? "..." : totalProducts}
          </h2>
        </section>
      </div>
    </main>
  );
}
