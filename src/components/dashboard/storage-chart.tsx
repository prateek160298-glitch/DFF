"use client";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { name: "GST Docs", value: 2.4, color: "#4f46e5" },
  { name: "Agreements", value: 3.1, color: "#7c3aed" },
  { name: "Bank Docs", value: 1.8, color: "#ec4899" },
  { name: "Legal", value: 2.2, color: "#f59e0b" },
  { name: "Employees", value: 1.5, color: "#10b981" },
  { name: "Others", value: 1.4, color: "#64748b" },
];

export function StorageChart() {
  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <div>
      <div className="flex items-center justify-center h-40">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={48}
              outerRadius={72}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number) => [`${value} GB`, ""]}
              contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "12px" }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-2 mt-2">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
            <span className="text-xs text-gray-600 dark:text-gray-400 truncate">{item.name}</span>
            <span className="text-xs text-gray-900 dark:text-gray-200 ml-auto font-medium">{item.value}GB</span>
          </div>
        ))}
      </div>
      <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs">
        <span className="text-gray-500">Total Used</span>
        <span className="font-semibold text-gray-900 dark:text-white">{total.toFixed(1)} GB / 100 GB</span>
      </div>
    </div>
  );
}
