"use client";
import { useState } from "react";
import Link from "next/link";
import {
  Shield, Users, Building2, CreditCard, HardDrive,
  TrendingUp, Bell, BarChart3, Settings, LayoutDashboard,
  FileText, AlertCircle, CheckCircle2, LogOut, Search
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "users", label: "Users", icon: Users },
  { id: "companies", label: "Companies", icon: Building2 },
  { id: "plans", label: "Plans & Billing", icon: CreditCard },
  { id: "storage", label: "Storage", icon: HardDrive },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "settings", label: "Settings", icon: Settings },
];

const revenueData = [
  { month: "Jan", revenue: 42000, users: 124 },
  { month: "Feb", revenue: 58000, users: 167 },
  { month: "Mar", revenue: 71000, users: 198 },
  { month: "Apr", revenue: 89000, users: 245 },
  { month: "May", revenue: 112000, users: 312 },
  { month: "Jun", revenue: 138000, users: 389 },
];

const recentCompanies = [
  { name: "TechCorp Pvt. Ltd.", plan: "Professional", users: 18, storage: "12.4 GB", status: "active", joined: "Jun 14" },
  { name: "Acme Solutions LLP", plan: "Business", users: 45, storage: "78.2 GB", status: "active", joined: "Jun 13" },
  { name: "Kumar & Associates", plan: "Starter", users: 5, storage: "1.8 GB", status: "active", joined: "Jun 12" },
  { name: "Sharma Law Firm", plan: "Free", users: 2, storage: "0.4 GB", status: "active", joined: "Jun 10" },
  { name: "Export House India", plan: "Business", users: 32, storage: "245 GB", status: "suspended", joined: "Jun 8" },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="min-h-screen bg-gray-950 text-white flex">
      {/* Sidebar */}
      <aside className="w-60 flex-shrink-0 bg-gray-900 border-r border-gray-800 flex flex-col h-screen fixed left-0 top-0">
        <div className="h-16 px-4 flex items-center gap-2.5 border-b border-gray-800">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-white">BusinessVault</p>
            <p className="text-xs text-red-400 font-bold">Super Admin</p>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === item.id
                    ? "bg-indigo-600/20 text-indigo-400 border border-indigo-600/30"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-gray-800">
          <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg hover:bg-gray-800 cursor-pointer group">
            <Avatar name="Admin User" size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white">Super Admin</p>
              <p className="text-xs text-gray-500">admin@businessvault.ai</p>
            </div>
            <LogOut className="w-3.5 h-3.5 text-gray-500 opacity-0 group-hover:opacity-100" />
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="pl-60 flex-1">
        {/* Header */}
        <div className="h-16 bg-gray-900 border-b border-gray-800 flex items-center gap-4 px-6 sticky top-0 z-10">
          <h1 className="text-base font-semibold text-white capitalize">{activeTab.replace("-", " ")}</h1>
          <div className="flex-1 max-w-sm ml-4">
            <Input placeholder="Search..." className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 h-8" />
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <Badge variant="danger" className="text-xs">3 Alerts</Badge>
            <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white hover:bg-gray-800">
              <Bell className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <main className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { label: "Total Companies", value: "2,847", change: "+18%", icon: <Building2 className="w-5 h-5 text-indigo-400" />, bg: "bg-indigo-600/10 border-indigo-600/20" },
              { label: "Total Users", value: "18,392", change: "+24%", icon: <Users className="w-5 h-5 text-purple-400" />, bg: "bg-purple-600/10 border-purple-600/20" },
              { label: "Monthly Revenue", value: "₹13.8L", change: "+31%", icon: <TrendingUp className="w-5 h-5 text-green-400" />, bg: "bg-green-600/10 border-green-600/20" },
              { label: "Storage Used", value: "48.2 TB", change: "+15%", icon: <HardDrive className="w-5 h-5 text-yellow-400" />, bg: "bg-yellow-600/10 border-yellow-600/20" },
            ].map(stat => (
              <div key={stat.label} className={`bg-gray-900 rounded-xl border p-4 ${stat.bg}`}>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs text-gray-400 font-medium">{stat.label}</p>
                  {stat.icon}
                </div>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-green-400 font-medium mt-1">{stat.change} this month</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Revenue Chart */}
            <div className="lg:col-span-2">
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white text-base">Revenue & Growth</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={220}>
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                      <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 12 }} />
                      <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} />
                      <Tooltip contentStyle={{ background: "#111827", border: "1px solid #1f2937", borderRadius: "8px", color: "#fff", fontSize: "12px" }} />
                      <Area type="monotone" dataKey="revenue" stroke="#4f46e5" fill="url(#colorRevenue)" name="Revenue (₹)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Plan Distribution */}
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white text-base">Plan Distribution</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { plan: "Enterprise", count: 47, color: "bg-purple-500", pct: 2 },
                  { plan: "Business", count: 312, color: "bg-indigo-500", pct: 11 },
                  { plan: "Professional", count: 874, color: "bg-blue-500", pct: 31 },
                  { plan: "Starter", count: 1089, color: "bg-teal-500", pct: 38 },
                  { plan: "Free", count: 525, color: "bg-gray-500", pct: 18 },
                ].map(item => (
                  <div key={item.plan}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-gray-300">{item.plan}</span>
                      <span className="text-gray-400">{item.count} companies</span>
                    </div>
                    <div className="h-1.5 bg-gray-800 rounded-full">
                      <div className={`h-1.5 ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Recent Companies */}
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-white text-base">Recent Companies</CardTitle>
                <Button variant="ghost" size="sm" className="text-indigo-400 hover:text-indigo-300">View all</Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left py-3 px-6 text-xs font-semibold text-gray-500 uppercase">Company</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">Plan</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase hidden lg:table-cell">Users</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase hidden lg:table-cell">Storage</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Status</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">Joined</th>
                    <th className="py-3 px-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {recentCompanies.map(company => (
                    <tr key={company.name} className="hover:bg-gray-800/50 transition-colors group">
                      <td className="py-3 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-indigo-600/20 flex items-center justify-center text-xs font-bold text-indigo-400 flex-shrink-0">
                            {company.name.slice(0, 2).toUpperCase()}
                          </div>
                          <span className="font-medium text-gray-200 text-sm">{company.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 hidden md:table-cell">
                        <Badge variant={company.plan === "Business" ? "default" : company.plan === "Professional" ? "info" : "outline"} className="text-xs">
                          {company.plan}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-gray-400 text-xs hidden lg:table-cell">{company.users}</td>
                      <td className="py-3 px-4 text-gray-400 text-xs hidden lg:table-cell">{company.storage}</td>
                      <td className="py-3 px-4">
                        <Badge variant={company.status === "active" ? "success" : "danger"}>{company.status}</Badge>
                      </td>
                      <td className="py-3 px-4 text-gray-500 text-xs hidden md:table-cell">{company.joined}</td>
                      <td className="py-3 px-4">
                        <Button variant="ghost" size="sm" className="text-gray-500 hover:text-white opacity-0 group-hover:opacity-100 text-xs">Manage</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
