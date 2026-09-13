"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CreditCard, List, Wallet } from "lucide-react";
import { getDashboardData } from "@/services/AIService";
import { useAuthContext } from "@/context/AuthContext";
import { formatCurrency, formatDate } from "@/utils/formatters";
import StatCard from "@/components/user/StatCard";
import DashboardCharts from "@/components/user/DashboardCharts";
import RecentTransactionsList from "@/components/user/RecentTransactionsList";
import DashboardSkeleton from "@/components/user/DashboardSkeleton";

export default function UserHome() {
  const router = useRouter();
  const { user, authReady, dashboardData, setDashboardData } = useAuthContext();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authReady) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (dashboardData) {
      setLoading(false);
      return;
    }

    let active = true;
    getDashboardData()
      .then((data) => {
        if (active) setDashboardData(data);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || "Unable to load your dashboard.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [authReady, dashboardData, router, setDashboardData, user]);

  if (!authReady || loading) return <DashboardSkeleton />;
  if (!user) return null;
  if (error) {
    return (
      <div className="mx-auto max-w-3xl rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800">
        <div className="flex items-center gap-2 font-semibold"><AlertCircle className="h-5 w-5" /> Dashboard unavailable</div>
        <p className="mt-2 text-sm">{error}</p>
        <button className="mt-4 rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white" onClick={() => window.location.reload()}>Try again</button>
      </div>
    );
  }

  const data = dashboardData;
  const hasTransactions = data.transactionCount > 0;

  return (
    <div className="mx-auto max-w-7xl space-y-5">
      <header className="rounded-2xl bg-slate-900 p-6 text-white shadow-sm">
        <p className="text-sm text-slate-300">Welcome back, {user.username}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">Your dashboard</h1>
        <p className="mt-2 text-sm text-slate-300">A private view of your recorded expenses.</p>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={<Wallet className="h-5 w-5" />} title="Total income" value={formatCurrency(data.totalIncome)} subtitle="No income records yet" accent="from-emerald-500/15 to-emerald-500/5" />
        <StatCard icon={<CreditCard className="h-5 w-5" />} title="Total expenses" value={formatCurrency(data.totalExpenses)} subtitle="All visible transactions" accent="from-blue-500/15 to-blue-500/5" />
        <StatCard icon={<Wallet className="h-5 w-5" />} title="Current balance" value={formatCurrency(data.balance)} subtitle="Income minus expenses" accent="from-amber-500/15 to-amber-500/5" />
        <StatCard icon={<List className="h-5 w-5" />} title="Transactions" value={data.transactionCount} subtitle="Your recorded transactions" accent="from-violet-500/15 to-violet-500/5" />
      </div>

      {!hasTransactions && <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">No transaction data yet. Add your first expense to populate your statistics and charts.</div>}

      <DashboardCharts monthly={data.monthly} categories={data.categories} trend={data.trend} />

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-3 flex items-center justify-between">
          <div><h2 className="font-semibold text-slate-900">Recent transactions</h2><p className="text-sm text-slate-500">Latest activity for {user.username}</p></div>
          {data.recentTransactions?.[0] && <span className="text-xs text-slate-500">Latest {formatDate(data.recentTransactions[0].date)}</span>}
        </div>
        <RecentTransactionsList items={data.recentTransactions} />
      </section>
    </div>
  );
}
