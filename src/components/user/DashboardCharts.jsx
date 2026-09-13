"use client";

import { useMemo } from "react";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from "chart.js";

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip
);

const colors = ["#2563eb", "#0f766e", "#f59e0b", "#dc2626", "#7c3aed", "#0891b2"];

const currency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value || 0);

const baseOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: "bottom", labels: { usePointStyle: true } },
  },
};

export default function DashboardCharts({ monthly = [], categories = [], trend = [] }) {
  const monthlyData = useMemo(
    () => ({
      labels: monthly.map((item) => item.label),
      datasets: [
        {
          label: "Income",
          data: monthly.map((item) => item.income),
          backgroundColor: "#0f766e",
          borderRadius: 5,
        },
        {
          label: "Expenses",
          data: monthly.map((item) => item.expenses),
          backgroundColor: "#2563eb",
          borderRadius: 5,
        },
      ],
    }),
    [monthly]
  );

  const categoryData = useMemo(
    () => ({
      labels: categories.map((item) => item.category),
      datasets: [
        {
          data: categories.map((item) => item.amount),
          backgroundColor: colors,
          borderColor: "#ffffff",
          borderWidth: 2,
        },
      ],
    }),
    [categories]
  );

  const trendData = useMemo(
    () => ({
      labels: trend.map((item) => item.date),
      datasets: [
        {
          label: "Daily spending",
          data: trend.map((item) => item.amount),
          borderColor: "#f59e0b",
          backgroundColor: "rgba(245, 158, 11, 0.16)",
          fill: true,
          tension: 0.35,
        },
      ],
    }),
    [trend]
  );

  const optionsWithCurrency = {
    ...baseOptions,
    scales: {
      y: {
        beginAtZero: true,
        ticks: { callback: (value) => currency(value) },
      },
    },
    plugins: {
      ...baseOptions.plugins,
      tooltip: { callbacks: { label: (context) => `${context.dataset.label}: ${currency(context.raw)}` } },
    },
  };

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 xl:col-span-2">
        <h2 className="font-semibold text-slate-900">Monthly income vs expenses</h2>
        <p className="mb-4 text-sm text-slate-500">The last 12 months from your account</p>
        <div className="h-72">
          <Bar data={monthlyData} options={optionsWithCurrency} />
        </div>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-semibold text-slate-900">Expense categories</h2>
        <p className="mb-4 text-sm text-slate-500">Your recorded spending by category</p>
        <div className="h-72">
          {categories.length ? <Doughnut data={categoryData} options={baseOptions} /> : <EmptyChart />}
        </div>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-5 xl:col-span-3">
        <h2 className="font-semibold text-slate-900">Recent spending trend</h2>
        <p className="mb-4 text-sm text-slate-500">Your daily expenses over the last seven days</p>
        <div className="h-64">
          <Line data={trendData} options={optionsWithCurrency} />
        </div>
      </section>
    </div>
  );
}

function EmptyChart() {
  return <div className="grid h-full place-items-center text-sm text-slate-500">No transaction data yet</div>;
}
