"use client";
import { useState } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2, AlertCircle, Clock, Calendar, Bell,
  Plus, Filter, Download, ChevronRight, RefreshCw,
  FileText, TrendingUp
} from "lucide-react";
import { getDaysUntil, formatDate } from "@/lib/utils";

const complianceItems = [
  { id: "gst-r1", name: "GSTR-1 (July 2025)", category: "GST", dueDate: "2025-07-11", status: "upcoming", frequency: "Monthly", penalty: "₹200/day after due date" },
  { id: "gst-r3b", name: "GSTR-3B (July 2025)", category: "GST", dueDate: "2025-07-20", status: "upcoming", frequency: "Monthly", penalty: "₹50/day + Interest" },
  { id: "tds-q1", name: "TDS Return - Q1 FY26", category: "TDS", dueDate: "2025-07-31", status: "upcoming", frequency: "Quarterly", penalty: "₹200/day" },
  { id: "pf-june", name: "PF Monthly Return - June", category: "PF/ESIC", dueDate: "2025-07-15", status: "pending", frequency: "Monthly", penalty: "12% interest" },
  { id: "esic-june", name: "ESIC Monthly Contribution", category: "PF/ESIC", dueDate: "2025-07-21", status: "pending", frequency: "Monthly", penalty: "12% interest" },
  { id: "advance-tax", name: "Advance Tax - Q1 FY26", category: "Income Tax", dueDate: "2025-06-15", status: "overdue", frequency: "Quarterly", penalty: "1% interest/month" },
  { id: "roc-aoc4", name: "Annual ROC Filing - AOC-4", category: "ROC", dueDate: "2025-10-29", status: "upcoming", frequency: "Annual", penalty: "₹100/day" },
  { id: "roc-mgt7", name: "Annual ROC Filing - MGT-7", category: "ROC", dueDate: "2025-11-29", status: "upcoming", frequency: "Annual", penalty: "₹100/day" },
  { id: "fssai", name: "FSSAI License Renewal", category: "Licenses", dueDate: "2025-12-31", status: "upcoming", frequency: "Annual", penalty: "Business shutdown" },
  { id: "trademark", name: "Trademark Renewal", category: "IP", dueDate: "2026-02-15", status: "upcoming", frequency: "10 Years", penalty: "Mark abandoned" },
  { id: "gst-r1-june", name: "GSTR-1 (June 2025)", category: "GST", dueDate: "2025-06-11", status: "completed", frequency: "Monthly", penalty: "" },
  { id: "gst-r3b-june", name: "GSTR-3B (June 2025)", category: "GST", dueDate: "2025-06-20", status: "completed", frequency: "Monthly", penalty: "" },
];

const categories = ["All", "GST", "TDS", "Income Tax", "PF/ESIC", "ROC", "Licenses", "IP"];

export default function CompliancePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeTab, setActiveTab] = useState<"all" | "overdue" | "upcoming" | "completed">("all");

  const filtered = complianceItems.filter(item => {
    const categoryMatch = activeCategory === "All" || item.category === activeCategory;
    const tabMatch =
      activeTab === "all" ||
      (activeTab === "overdue" && item.status === "overdue") ||
      (activeTab === "upcoming" && (item.status === "upcoming" || item.status === "pending")) ||
      (activeTab === "completed" && item.status === "completed");
    return categoryMatch && tabMatch;
  });

  const stats = {
    overdue: complianceItems.filter(i => i.status === "overdue").length,
    pending: complianceItems.filter(i => i.status === "pending").length,
    upcoming: complianceItems.filter(i => i.status === "upcoming").length,
    completed: complianceItems.filter(i => i.status === "completed").length,
  };

  const score = Math.round((stats.completed / complianceItems.length) * 100);

  return (
    <DashboardLayout title="Compliance Center">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Compliance Center</h1>
          <p className="text-sm text-gray-500">Track all statutory and regulatory filings</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm"><Bell className="w-3.5 h-3.5" /> Reminders</Button>
          <Button variant="outline" size="sm"><Download className="w-3.5 h-3.5" /> Export</Button>
          <Button size="sm"><Plus className="w-3.5 h-3.5" /> Add Filing</Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">Score</span>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-indigo-600">{score}%</div>
          <div className="text-xs text-gray-500 mt-1">Compliance Health</div>
        </div>
        {[
          { label: "Overdue", count: stats.overdue, color: "text-red-600", bg: "bg-red-50", icon: <AlertCircle className="w-4 h-4 text-red-500" /> },
          { label: "Pending", count: stats.pending, color: "text-yellow-600", bg: "bg-yellow-50", icon: <Clock className="w-4 h-4 text-yellow-500" /> },
          { label: "Upcoming", count: stats.upcoming, color: "text-blue-600", bg: "bg-blue-50", icon: <Calendar className="w-4 h-4 text-blue-500" /> },
          { label: "Completed", count: stats.completed, color: "text-green-600", bg: "bg-green-50", icon: <CheckCircle2 className="w-4 h-4 text-green-500" /> },
        ].map(stat => (
          <div key={stat.label} className={`bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-500">{stat.label}</span>
              {stat.icon}
            </div>
            <div className={`text-3xl font-bold ${stat.color}`}>{stat.count}</div>
            <div className="text-xs text-gray-500 mt-1">filings</div>
          </div>
        ))}
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat
                ? "bg-indigo-600 text-white"
                : "bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Tab Filter */}
      <div className="flex items-center gap-1 mb-4 border-b border-gray-200 dark:border-gray-800">
        {(["all", "overdue", "upcoming", "completed"] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium capitalize border-b-2 -mb-px transition-colors ${
              activeTab === tab
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab}
            {tab === "overdue" && stats.overdue > 0 && (
              <span className="ml-1.5 w-4 h-4 bg-red-500 text-white text-xs rounded-full inline-flex items-center justify-center">
                {stats.overdue}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Compliance List */}
      <div className="space-y-3">
        {filtered.map(item => {
          const days = getDaysUntil(item.dueDate);
          const isOverdue = item.status === "overdue";
          const isCompleted = item.status === "completed";

          return (
            <div
              key={item.id}
              className={`bg-white dark:bg-gray-900 rounded-xl border p-4 flex items-center gap-4 hover:shadow-sm transition-all cursor-pointer group ${
                isOverdue ? "border-red-200 dark:border-red-900" : "border-gray-200 dark:border-gray-800"
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                isOverdue ? "bg-red-50 dark:bg-red-900/20" :
                isCompleted ? "bg-green-50 dark:bg-green-900/20" :
                days <= 7 ? "bg-yellow-50 dark:bg-yellow-900/20" :
                "bg-blue-50 dark:bg-blue-900/20"
              }`}>
                {isOverdue ? <AlertCircle className="w-5 h-5 text-red-500" /> :
                 isCompleted ? <CheckCircle2 className="w-5 h-5 text-green-500" /> :
                 days <= 7 ? <Clock className="w-5 h-5 text-yellow-500" /> :
                 <Calendar className="w-5 h-5 text-blue-500" />}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-medium text-gray-900 dark:text-gray-100 text-sm">{item.name}</p>
                  <Badge variant={
                    isOverdue ? "danger" : isCompleted ? "success" :
                    item.status === "pending" ? "warning" : "info"
                  }>
                    {item.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                  <span>{item.category}</span>
                  <span>·</span>
                  <span>{item.frequency}</span>
                  <span>·</span>
                  <span>Due: {formatDate(item.dueDate)}</span>
                  {item.penalty && <span className="text-red-500">· Penalty: {item.penalty}</span>}
                </div>
              </div>

              <div className="text-right flex-shrink-0">
                <p className={`text-sm font-semibold ${
                  isOverdue ? "text-red-600" : days <= 7 ? "text-yellow-600" : "text-gray-900 dark:text-gray-100"
                }`}>
                  {isCompleted ? "Done" : isOverdue ? `${Math.abs(days)}d overdue` : `${days}d left`}
                </p>
                <p className="text-xs text-gray-400">{formatDate(item.dueDate)}</p>
              </div>

              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="ghost" size="icon"><Bell className="w-4 h-4" /></Button>
                <Button variant="ghost" size="icon"><FileText className="w-4 h-4" /></Button>
                {!isCompleted && (
                  <Button size="sm">Mark Done</Button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
