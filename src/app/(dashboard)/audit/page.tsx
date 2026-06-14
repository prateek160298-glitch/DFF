"use client";
import { useState } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Search, Download, Filter, Activity, Upload, Download as DownloadIcon, Eye, Share2, Edit2, Trash2, LogIn, LogOut, Key } from "lucide-react";

const auditLogs = [
  { id: 1, user: "Rahul Sharma", action: "UPLOAD", resource: "GSTR-3B June 2025.pdf", ip: "192.168.1.100", device: "Chrome / macOS", timestamp: "2025-06-14 14:23:45", status: "success" },
  { id: 2, user: "Priya Patel", action: "VIEW", resource: "Vendor Agreement - Acme Corp.pdf", ip: "10.0.0.45", device: "Safari / iOS", timestamp: "2025-06-14 13:45:12", status: "success" },
  { id: 3, user: "Amit Kumar", action: "DOWNLOAD", resource: "Balance Sheet FY2024.xlsx", ip: "192.168.1.102", device: "Firefox / Windows", timestamp: "2025-06-14 12:30:09", status: "success" },
  { id: 4, user: "Unknown", action: "LOGIN_FAILED", resource: "Authentication", ip: "45.123.67.89", device: "Chrome / Linux", timestamp: "2025-06-14 11:15:33", status: "failed" },
  { id: 5, user: "Sneha Reddy", action: "SHARE", resource: "Employee NDA Template.docx", ip: "10.0.0.67", device: "Chrome / Windows", timestamp: "2025-06-14 10:58:21", status: "success" },
  { id: 6, user: "Rahul Sharma", action: "DELETE", resource: "Old Invoice May 2023.pdf", ip: "192.168.1.100", device: "Chrome / macOS", timestamp: "2025-06-13 16:42:00", status: "success" },
  { id: 7, user: "Vikram Singh", action: "LOGIN", resource: "Authentication", ip: "10.0.0.89", device: "Safari / macOS", timestamp: "2025-06-13 09:00:15", status: "success" },
  { id: 8, user: "Amit Kumar", action: "EDIT", resource: "Partnership Agreement.pdf", ip: "192.168.1.102", device: "Firefox / Windows", timestamp: "2025-06-12 15:22:37", status: "success" },
  { id: 9, user: "Rahul Sharma", action: "PERMISSION_CHANGE", resource: "Team Member: Kavya Nair", ip: "192.168.1.100", device: "Chrome / macOS", timestamp: "2025-06-12 11:30:00", status: "success" },
  { id: 10, user: "Priya Patel", action: "LOGOUT", resource: "Authentication", ip: "10.0.0.45", device: "Safari / iOS", timestamp: "2025-06-11 18:45:22", status: "success" },
];

const actionConfig: Record<string, { icon: React.ReactNode; color: string; bg: string }> = {
  UPLOAD: { icon: <Upload className="w-3.5 h-3.5" />, color: "text-green-600", bg: "bg-green-50 dark:bg-green-900/20" },
  VIEW: { icon: <Eye className="w-3.5 h-3.5" />, color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-900/20" },
  DOWNLOAD: { icon: <DownloadIcon className="w-3.5 h-3.5" />, color: "text-indigo-600", bg: "bg-indigo-50 dark:bg-indigo-900/20" },
  SHARE: { icon: <Share2 className="w-3.5 h-3.5" />, color: "text-purple-600", bg: "bg-purple-50 dark:bg-purple-900/20" },
  EDIT: { icon: <Edit2 className="w-3.5 h-3.5" />, color: "text-yellow-600", bg: "bg-yellow-50 dark:bg-yellow-900/20" },
  DELETE: { icon: <Trash2 className="w-3.5 h-3.5" />, color: "text-red-600", bg: "bg-red-50 dark:bg-red-900/20" },
  LOGIN: { icon: <LogIn className="w-3.5 h-3.5" />, color: "text-teal-600", bg: "bg-teal-50 dark:bg-teal-900/20" },
  LOGOUT: { icon: <LogOut className="w-3.5 h-3.5" />, color: "text-gray-600", bg: "bg-gray-50 dark:bg-gray-800" },
  LOGIN_FAILED: { icon: <Key className="w-3.5 h-3.5" />, color: "text-red-600", bg: "bg-red-50 dark:bg-red-900/20" },
  PERMISSION_CHANGE: { icon: <Key className="w-3.5 h-3.5" />, color: "text-orange-600", bg: "bg-orange-50 dark:bg-orange-900/20" },
};

export default function AuditPage() {
  const [search, setSearch] = useState("");

  const filtered = auditLogs.filter(log =>
    log.user.toLowerCase().includes(search.toLowerCase()) ||
    log.action.toLowerCase().includes(search.toLowerCase()) ||
    log.resource.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout title="Audit Trail">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Audit Trail</h1>
          <p className="text-sm text-gray-500">Complete activity log for compliance and security</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm"><Filter className="w-3.5 h-3.5" /> Filter</Button>
          <Button variant="outline" size="sm"><Download className="w-3.5 h-3.5" /> Export</Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Events", value: "8,432", sub: "All time" },
          { label: "Today's Events", value: "47", sub: "Last 24 hours" },
          { label: "Security Alerts", value: "3", sub: "Last 7 days", alert: true },
          { label: "Unique Users", value: "18", sub: "This month" },
        ].map(stat => (
          <div key={stat.label} className={`bg-white dark:bg-gray-900 rounded-xl border p-4 ${stat.alert ? "border-red-200 dark:border-red-900" : "border-gray-200 dark:border-gray-800"}`}>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
            <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mt-0.5">{stat.label}</p>
            <p className="text-xs text-gray-400">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="mb-4">
        <Input placeholder="Search audit logs..." value={search} onChange={(e) => setSearch(e.target.value)} icon={<Search className="w-4 h-4" />} />
      </div>

      {/* Logs Table */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">User</th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Resource</th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">IP Address</th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden xl:table-cell">Device</th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Timestamp</th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {filtered.map(log => {
              const config = actionConfig[log.action] || actionConfig.VIEW;
              return (
                <tr key={log.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <td className="py-3 px-4">
                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${config.color} ${config.bg}`}>
                      {config.icon}
                      {log.action.replace("_", " ")}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      {log.user !== "Unknown" ? (
                        <Avatar name={log.user} size="sm" />
                      ) : (
                        <div className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center text-xs text-gray-500">?</div>
                      )}
                      <span className="text-gray-900 dark:text-gray-100 font-medium text-xs">{log.user}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-400 text-xs hidden md:table-cell max-w-[200px] truncate">{log.resource}</td>
                  <td className="py-3 px-4 text-gray-500 text-xs font-mono hidden lg:table-cell">{log.ip}</td>
                  <td className="py-3 px-4 text-gray-500 text-xs hidden xl:table-cell">{log.device}</td>
                  <td className="py-3 px-4 text-gray-500 text-xs">{log.timestamp}</td>
                  <td className="py-3 px-4">
                    <Badge variant={log.status === "success" ? "success" : "danger"} className="text-xs">
                      {log.status}
                    </Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
