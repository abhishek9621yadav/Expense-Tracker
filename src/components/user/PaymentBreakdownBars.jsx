"use client";

import React, { useMemo } from "react";
import { formatCurrency } from "@/utils/formatters";

export default function PaymentBreakdownBars({
  items = [],
  currency = "INR",
}) {
  const total = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + (item.amount || 0),
        0
      ),
    [items]
  );

  // No data
  if (!items.length) {
    return (
      <div className="text-sm text-gray-500">
        No data
      </div>
    );
  }

  const palette = [
    "#6366f1",
    "#14b8a6",
    "#f59e0b",
    "#ef4444",
    "#8b5cf6",
  ];

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const pct = total
          ? (item.amount / total) * 100
          : 0;

        const color =
          palette[index % palette.length];

        return (
          <div
            key={item.method}
            className="space-y-1"
          >
            {/* Label + Amount */}
            <div className="flex justify-between text-sm">

              <span className="inline-flex items-center gap-2">
                <span
                  className="inline-block w-2.5 h-2.5 rounded-sm"
                  style={{
                    backgroundColor: color,
                  }}
                />

                {item.method}
              </span>

              <span className="text-gray-600">
                {formatCurrency(
                  item.amount,
                  currency
                )}{" "}
                · {pct.toFixed(1)}%
              </span>

            </div>

            {/* Progress Bar */}
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${pct}%`,
                  backgroundColor: color,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

