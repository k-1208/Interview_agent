"use client";

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface ChartProps {
  data: any[];
  dataKeys: string[];
  colors: string[];
  labels: string[];
  title: string;
}

const colorMap: { [key: string]: string } = {
  "bg-blue-500": "#3b82f6",
  "bg-green-500": "#22c55e",
  "bg-cyan": "#06b6d4",
  "bg-purple-500": "#a855f7",
  "bg-orange-500": "#f97316",
};

const Chart: React.FC<ChartProps> = ({
  data,
  dataKeys,
  colors,
  labels,
  title,
}) => {
  return (
    <div className="bg-[#1a1d2e] rounded-lg p-4 sm:p-6 border border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base sm:text-lg font-semibold text-white">
          {title}
        </h2>
        <div className="flex gap-3 sm:gap-4 flex-wrap">
          {labels.map((label, index) => (
            <div key={index} className="flex items-center gap-2">
              <div
                className={`w-3 h-3 rounded ${colors[index]}`}
                style={{
                  backgroundColor: colorMap[colors[index]] || colors[index],
                }}
              ></div>
              <span className="text-xs sm:text-sm text-gray-400">{label}</span>
            </div>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="date" stroke="#9ca3af" tick={{ fill: "#9ca3af" }} />
          <YAxis stroke="#9ca3af" tick={{ fill: "#9ca3af" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1f2937",
              border: "1px solid #374151",
              borderRadius: "8px",
              color: "#fff",
            }}
          />
          <Legend />
          {dataKeys.map((key, index) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              stroke={colorMap[colors[index]] || colors[index]}
              strokeWidth={2}
              dot={{ fill: colorMap[colors[index]] || colors[index], r: 4 }}
              activeDot={{ r: 6 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Chart;
