import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { StatCard } from "@/components/dashboard/stat-card";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { ComplianceWidget } from "@/components/dashboard/compliance-widget";
import { StorageChart } from "@/components/dashboard/storage-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  FileText, Users, AlertCircle, Clock, Shield,
  Upload, FolderOpen, Bot, ArrowRight, CheckCircle2,
  TrendingUp, Share2
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <DashboardLayout title="Dashboard">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-6 mb-6 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white rounded-full" />
          <div className="absolute -right-5 top-10 w-20 h-20 bg-white rounded-full" />
          <div className="absolute right-20 -bottom-5 w-32 h-32 bg-white rounded-full" />
        </div>
        <div className="relative">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-bold">Good morning, Rahul! 👋</h2>
              <p className="text-white/80 text-sm mt-1">
                You have <span className="font-semibold text-white">3 compliance deadlines</span> this week and <span className="font-semibold text-white">2 documents</span> awaiting your review.
              </p>
            </div>
            <Badge className="bg-white/20 text-white border-0 text-xs">Professional Plan</Badge>
          </div>
          <div className="flex flex-wrap gap-3 mt-4">
            <Link href="/vault/upload">
              <Button size="sm" className="bg-white/20 hover:bg-white/30 text-white border-0 backdrop-blur-sm">
                <Upload className="w-3.5 h-3.5" />
                Upload Documents
              </Button>
            </Link>
            <Link href="/compliance">
              <Button size="sm" className="bg-white/20 hover:bg-white/30 text-white border-0 backdrop-blur-sm">
                <CheckCircle2 className="w-3.5 h-3.5" />
                View Compliance
              </Button>
            </Link>
            <Link href="/ai-assistant">
              <Button size="sm" className="bg-white/20 hover:bg-white/30 text-white border-0 backdrop-blur-sm">
                <Bot className="w-3.5 h-3.5" />
                Ask AI Assistant
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Total Documents"
          value="1,284"
          change={12}
          icon={<FileText className="w-5 h-5 text-indigo-600" />}
          iconBg="bg-indigo-50 dark:bg-indigo-900/20"
        />
        <StatCard
          title="Team Members"
          value="18"
          change={5}
          icon={<Users className="w-5 h-5 text-purple-600" />}
          iconBg="bg-purple-50 dark:bg-purple-900/20"
        />
        <StatCard
          title="Compliance Pending"
          value="7"
          change={-2}
          changeLabel="vs last month"
          icon={<AlertCircle className="w-5 h-5 text-red-500" />}
          iconBg="bg-red-50 dark:bg-red-900/20"
        />
        <StatCard
          title="Expiring Soon"
          value="4"
          description="within 30 days"
          icon={<Clock className="w-5 h-5 text-yellow-500" />}
          iconBg="bg-yellow-50 dark:bg-yellow-900/20"
        />
      </div>

      {/* Quick Access Folders */}
      <Card className="mb-6">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Quick Access</CardTitle>
            <Link href="/vault" className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              View Vault <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {[
              { label: "GST", count: 142, color: "from-blue-500 to-indigo-600", icon: "📊" },
              { label: "ROC/MCA", count: 38, color: "from-purple-500 to-violet-600", icon: "🏛️" },
              { label: "Income Tax", count: 97, color: "from-green-500 to-emerald-600", icon: "💰" },
              { label: "Bank", count: 215, color: "from-yellow-500 to-amber-600", icon: "🏦" },
              { label: "Legal", count: 64, color: "from-red-500 to-rose-600", icon: "⚖️" },
              { label: "Agreements", count: 89, color: "from-orange-500 to-amber-600", icon: "📝" },
              { label: "Employees", count: 173, color: "from-teal-500 to-cyan-600", icon: "👥" },
            ].map((folder) => (
              <Link
                key={folder.label}
                href={`/vault?folder=${folder.label.toLowerCase()}`}
                className="group flex flex-col items-center gap-2 p-3 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all cursor-pointer"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${folder.color} flex items-center justify-center text-lg shadow-sm group-hover:scale-110 transition-transform`}>
                  {folder.icon}
                </div>
                <span className="text-xs font-medium text-gray-700 dark:text-gray-300 text-center leading-tight">{folder.label}</span>
                <span className="text-xs text-gray-500">{folder.count}</span>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Compliance Overview */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Compliance Tracker</CardTitle>
                <Link href="/compliance">
                  <Button variant="ghost" size="sm">
                    View All <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <ComplianceWidget />
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Storage */}
          <Card>
            <CardHeader>
              <CardTitle>Storage Usage</CardTitle>
            </CardHeader>
            <CardContent>
              <StorageChart />
            </CardContent>
          </Card>

          {/* AI Assistant CTA */}
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-4 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Bot className="w-5 h-5" />
              <span className="font-semibold text-sm">AI Assistant</span>
            </div>
            <p className="text-xs text-white/80 mb-3">
              Ask anything about your documents, compliance, or agreements.
            </p>
            <div className="bg-white/10 rounded-lg p-2 mb-3 text-xs text-white/70">
              &ldquo;When does my FSSAI license expire?&rdquo;
            </div>
            <Link href="/ai-assistant">
              <Button size="sm" className="w-full bg-white/20 hover:bg-white/30 text-white border-0">
                Open AI Assistant
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mt-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Activity</CardTitle>
              <Link href="/audit">
                <Button variant="ghost" size="sm">
                  Audit Trail <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <ActivityFeed />
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
