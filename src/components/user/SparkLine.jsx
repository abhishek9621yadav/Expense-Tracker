
"use client";

import React, { useMemo } from "react";

export default function Sparkline({
  series = [],
  labels = [],
  positive = true,
  strokeWidth = 2,
}) {
  const { points } = useMemo(() => {
    const values = series.length ? series : [0];

    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;

    const width = 600;
    const height = 120;

    const stepX =
      values.length > 1
        ? width / (values.length - 1)
        : width;

    const pts = values.map((value, index) => {
      const x = index * stepX;

      const y =
        height -
        ((value - min) / range) * height;

      return [x, y];
    });

    return {
      points: pts,
    };
  }, [series]);

  if (!points.length) {
    return null;
  }

  const w = 600;
  const h = 120;

  // Green for positive, red for negative
  const color = positive
    ? "#10b981"
    : "#ef4444";

  // Create line path
  const path = points
    .map((point, index) =>
      index === 0
        ? `M ${point[0]},${point[1]}`
        : `L ${point[0]},${point[1]}`
    )
    .join(" ");

  // Create area under the line
  const areaPath = `
    ${path}
    L ${points[points.length - 1][0]},${h}
    L 0,${h}
    Z
  `;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      className="w-full h-full"
    >
      {/* Gradient */}
      <defs>
        <linearGradient
          id="spark-fill"
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor={color}
            stopOpacity="0.25"
          />

          <stop
            offset="100%"
            stopColor={color}
            stopOpacity="0.02"
          />
        </linearGradient>
      </defs>

      {/* Area */}
      <path
        d={areaPath}
        fill="url(#spark-fill)"
      />

      {/* Line */}
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />

      {/* Points */}
      {points.map((point, index) => (
        <circle
          key={index}
          cx={point[0]}
          cy={point[1]}
          r="2.5"
          fill={color}
        />
      ))}

      {/* Bottom Line */}
      <line
        x1="0"
        y1={h - 0.5}
        x2={w}
        y2={h - 0.5}
        stroke="#e5e7eb"
        strokeWidth="1"
      />
    </svg>
  );
}

