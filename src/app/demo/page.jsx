"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BarChart3, CreditCard, Loader2, PlayCircle, ShieldCheck, TrendingUp, Wallet } from "lucide-react";
import { useAuthContext } from "@/context/AuthContext";
import { getDashboardData } from "@/services/AIService";
import { formatCurrency } from "@/utils/formatters";

const skeletonCards = [
  { label: "Total Expenses", value: "--", icon: Wallet },
  { label: "Balance", value: "--", icon: TrendingUp },
  { label: "Transactions", value: "--", icon: CreditCard },
  { label: "Healthy Spend", value: "--", icon: ShieldCheck },
];

export default function DemoPage() {
  const { user, authReady } = useAuthContext();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!authReady) return;

    if (!user) {
      setLoading(false);
      return;
    }

    let active = true;

    getDashboardData()
      .then((dashboard) => {
        if (active) {
          setData(dashboard);
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError?.message || "Unable to load the live demo data.");
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [authReady, user]);

  const summaryCards = data
    ? [
        { label: "Total Expenses", value: formatCurrency(data.totalExpenses), icon: Wallet },
        { label: "Balance", value: formatCurrency(data.balance), icon: TrendingUp },
        { label: "Transactions", value: String(data.transactionCount || 0), icon: CreditCard },
        { label: "Health Score", value: data.transactionCount > 0 ? "Strong" : "New", icon: ShieldCheck },
      ]
    : skeletonCards;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 md:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 p-px shadow-2xl shadow-indigo-200/50">
          <div className="rounded-3xl bg-white/80 p-6 backdrop-blur-md md:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-700">
                  <PlayCircle className="h-3.5 w-3.5" />
                  Live project demo
                </p>
                <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
                  Watch the Expense Mate workflow in action
                </h1>
              </div>

              {!user && (
                <div className="flex flex-wrap gap-3">
                  <Link href="/login" className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                    Login to view live data
                  </Link>
                  <Link href="/signup" className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-100">
                    Create account
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {!authReady ? (
          <div className="mt-8 flex items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <Loader2 className="mr-3 h-5 w-5 animate-spin text-indigo-600" />
            Loading authentication state...
          </div>
        ) : !user ? (
          <section className="mt-8 rounded-2xl border border-dashed border-indigo-200 bg-indigo-50 p-6 text-slate-700 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">Demo mode is ready</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              This page is connected to the real Expense Mate backend. To view live metrics from your authenticated user, log in first. After login, the dashboard data is fetched directly from the project API.
            </p>
          </section>
        ) : loading ? (
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {skeletonCards.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm animate-pulse">
                  <div className="flex items-center justify-between">
                    <div className="h-3 w-20 rounded bg-slate-200" />
                    <div className="h-8 w-8 rounded-lg bg-slate-200" />
                  </div>
                  <div className="mt-6 h-7 w-24 rounded bg-slate-200" />
                  <div className="mt-3 h-3 w-14 rounded bg-slate-100" />
                </div>
              );
            })}
          </div>
        ) : error ? (
          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800 shadow-sm">
            <h2 className="text-lg font-semibold">Live data could not be loaded</h2>
            <p className="mt-2 text-sm">{error}</p>
            <Link href="/dashboard" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-red-700 hover:text-red-800">
              Go to dashboard <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <>
            <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {summaryCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500">
                      <span className="text-sm font-medium">{card.label}</span>
                      <span className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="mt-6 text-2xl font-bold text-slate-900">{card.value}</div>
                    <div className="mt-2 text-xs text-slate-500">Live backend data</div>
                  </div>
                );
              })}
            </section>

            <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">Expense overview</h2>
                    <p className="text-sm text-slate-500">Data from the authenticated dashboard API</p>
                  </div>
                  <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    <BarChart3 className="h-3.5 w-3.5" />
                    Active
                  </div>
                </div>

                <div className="space-y-4">
                  {(data?.categories || []).map((item) => {
                    const total = data?.totalExpenses || 1;
                    const width = Math.max((item.amount / total) * 100, 8);

                    return (
                      <div key={item.category}>
                        <div className="mb-1 flex items-center justify-between text-sm">
                          <span className="font-medium text-slate-700">{item.category}</span>
                          <span className="text-slate-500">{formatCurrency(item.amount)}</span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500" style={{ width: `${width}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">Recent transactions</h2>
                <div className="mt-5 space-y-3">
                  {(data?.recentTransactions || []).map((item) => (
                    <div key={item.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-slate-800">{item.title}</p>
                          <p className="text-xs text-slate-500">{item.category}</p>
                        </div>
                        <span className="text-sm font-semibold text-slate-900">{formatCurrency(item.amount)}</span>
                      </div>
                      <p className="mt-2 text-xs text-slate-500">{new Date(item.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
