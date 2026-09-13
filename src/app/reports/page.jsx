"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useAuthContext } from "@/context/AuthContext";
import { getDashboardData } from "@/services/AIService";

const money = (value = 0) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));

export default function ReportsPage() {
  const router = useRouter();
  const { user, accessToken } = useAuthContext();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !accessToken) {
      router.replace("/login");
      return;
    }

    const load = async () => {
      try {
        setLoading(true);
        const response = await getDashboardData();
        setData(response);
      } catch (error) {
        const msg = error?.message || "Unable to load reports";
        toast.error(msg);
        if (error?.status === 401 || error?.status === 403) {
          router.replace("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [accessToken, router, user]);

  const summaryCards = useMemo(() => {
    if (!data) return [];

    return [
      { label: "Total expenses", value: money(data.totalExpenses) },
      { label: "Transactions", value: String(data.transactionCount || 0) },
      { label: "Balance", value: money(data.balance || 0) },
    ];
  }, [data]);

  if (loading) {
    return <div className="mx-auto max-w-6xl p-6 text-gray-600">Loading report data...</div>;
  }

  if (!data) {
    return <div className="mx-auto max-w-6xl p-6 text-red-600">Unable to load your report.</div>;
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6 mt-30">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">Reports</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Expense overview</h1>
        <p className="mt-2 text-sm text-slate-500">Only your logged-in user data is included. Deleted expenses are excluded.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {summaryCards.map((card) => (
          <div key={card.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{card.label}</p>
            <p className="mt-3 text-2xl font-bold text-slate-900">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Category breakdown</h2>
        <div className="mt-4 space-y-3">
          {(data.categories || []).length === 0 ? (
            <p className="text-sm text-slate-500">No categories yet. Add an expense to see reporting data.</p>
          ) : (
            (data.categories || []).map((item) => (
              <div key={item.category} className="rounded-xl bg-slate-50 p-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">{item.category}</span>
                  <span className="font-semibold text-slate-900">{money(item.amount)}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
