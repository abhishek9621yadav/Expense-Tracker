"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useAuthContext } from "@/context/AuthContext";
import { getExpenses } from "@/services/ExpenseService";

const money = (value = 0) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));

export default function CategoriesPage() {
  const router = useRouter();
  const { user, accessToken } = useAuthContext();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !accessToken) {
      router.replace("/login");
      return;
    }

    const load = async () => {
      try {
        setLoading(true);
        const expenses = await getExpenses();
        const grouped = expenses.reduce((acc, item) => {
          const category = item.category || "Other";
          acc[category] = (acc[category] || 0) + Number(item.rs || 0);
          return acc;
        }, {});

        setItems(
          Object.entries(grouped)
            .map(([category, amount]) => ({ category, amount }))
            .sort((a, b) => b.amount - a.amount)
        );
      } catch (error) {
        const msg = error?.message || "Unable to load categories";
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

  const total = useMemo(() => items.reduce((sum, item) => sum + item.amount, 0), [items]);

  if (loading) {
    return <div className="mx-auto max-w-5xl p-6 text-gray-600">Loading categories...</div>;
  }

  return (
    <div className="mx-auto max-w-5xl mt-35 space-y-6 p-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">Categories</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Your spending categories</h1>
        <p className="mt-2 text-sm text-slate-500">This page reflects only your current account and excludes deleted expenses.</p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Category totals</h2>
          <span className="text-sm font-medium text-slate-600">Total: {money(total)}</span>
        </div>

        <div className="space-y-3">
          {items.length === 0 ? (
            <p className="text-sm text-slate-500">No category data available yet.</p>
          ) : (
            items.map((item) => (
              <div key={item.category} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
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
