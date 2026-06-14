"use client";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, TrendingUp, TrendingDown } from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

const uploadTrend = [
  { month: "Jan", uploads: 87, downloads: 54, shares: 23 },
  { month: "Feb", uploads: 112, downloads: 68, shares: 31 },
  { month: "Mar", uploads: 95, downloads: 72, shares: 28 },
  { month: "Apr", uploads: 143, downloads: 89, shares: 42 },
  { month: "May", uploads: 128, downloads: 94, shares: 38 },
  { month: "Jun", uploads: 167, downloads: 108, shares: 51 },
];

const complianceScore = [
  { month: "Jan", score: 72 },
  { month: "Feb", score: 78 },
  { month: "Mar", score: 75 },
  { month: "Apr", score: 84 },
  { month: "May", score: 88 },
  { month: "Jun", score: 92 },
];

const docByCategory = [
  { category: "GST", count: 142 },
  { category: "Bank", count: 215 },
  { category: "Legal", count: 64 },
  { category: "Agreements", count: 89 },
  { category: "Employees", count: 173 },
  { category: "ROC", count: 38 },
  { category: "Tax", count: 97 },
];

const userActivity = [
  { name: "Rahul Sharma", actions: 284, uploads: 112, downloads: 89, role: "Founder" },
  { name: "Priya Patel", actions: 127, uploads: 43, downloads: 67, role: "CA" },
  { name: "Amit Kumar", actions: 89, uploads: 31, downloads: 45, role: "Accountant" },
  { name: "Sneha Reddy", actions: 56, uploads: 28, downloads: 22, role: "HR" },
  { name: "Vikram Singh", actions: 43, uploads: 8, downloads: 31, role: "Lawyer" },
];

export default function AnalyticsPage() {
  return (
    <DashboardLayout title="Analytics">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Analytics & Reports</h1>
          <p className="text-sm text-gray-500">Document usage, compliance trends, and team activity</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="text-sm border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300">
            <option>Last 6 months</option>
            <option>Last 3 months</option>
            <option>Last year</option>
          </select>
          <Button variant="outline" size="sm"><Download className="w-3.5 h-3.5" /> Export PDF</Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Uploads", value: "732", change: 18, up: true },
          { label: "Total Downloads", value: "485", change: 12, up: true },
          { label: "Documents Shared", value: "213", change: -5, up: false },
          { label: "Compliance Score", value: "92%", change: 8, up: true },
        ].map(kpi => (
          <div key={kpi.label} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4">
            <p className="text-sm text-gray-500 mb-1">{kpi.label}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{kpi.value}</p>
            <div className="flex items-center gap-1 mt-1">
              {kpi.up ? <TrendingUp className="w-3.5 h-3.5 text-green-500" /> : <TrendingDown className="w-3.5 h-3.5 text-red-500" />}
              <span className={`text-xs font-semibold ${kpi.up ? "text-green-600" : "text-red-600"}`}>
                {kpi.up ? "+" : ""}{kpi.change}%
              </span>
              <span className="text-xs text-gray-500">vs prev. period</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Document Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Document Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={uploadTrend}>
                <defs>
                  <linearGradient id="colorUploads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorDownloads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "12px" }} />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Area type="monotone" dataKey="uploads" stroke="#4f46e5" fillOpacity={1} fill="url(#colorUploads)" name="Uploads" />
                <Area type="monotone" dataKey="downloads" stroke="#7c3aed" fillOpacity={1} fill="url(#colorDownloads)" name="Downloads" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Compliance Score Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Compliance Score Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={complianceScore}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis domain={[60, 100]} tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "12px" }} />
                <Line type="monotone" dataKey="score" stroke="#10b981" strokeWidth={3} dot={{ fill: "#10b981", r: 4 }} name="Score %" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Documents by Category */}
        <Card>
          <CardHeader>
            <CardTitle>Documents by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={docByCategory} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis dataKey="category" type="category" tick={{ fontSize: 12 }} width={70} />
                <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "12px" }} />
                <Bar dataKey="count" fill="#4f46e5" radius={[0, 4, 4, 0]} name="Documents" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* User Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Top User Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {userActivity.map((user, i) => (
                <div key={user.name} className="flex items-center gap-3">
                  <span className="text-xs font-bold text-gray-400 w-4">{i + 1}</span>
                  <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {user.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{user.name}</p>
                      <span className="text-xs text-gray-500 font-medium">{user.actions} actions</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full">
                      <div
                        className="h-1.5 bg-indigo-500 rounded-full"
                        style={{ width: `${(user.actions / userActivity[0].actions) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
