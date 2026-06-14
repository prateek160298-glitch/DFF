"use client";
import { useState } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  FileSignature, Search, Plus, Filter, Download,
  AlertCircle, Calendar, Users, DollarSign,
  Eye, MoreVertical, RefreshCw, Clock, CheckCircle2
} from "lucide-react";
import { formatDate, getDaysUntil } from "@/lib/utils";

const agreements = [
  {
    id: 1, name: "Office Lease Agreement", type: "Lease", parties: ["TechCorp Pvt Ltd", "Realty Solutions"],
    value: "₹1,80,000/year", startDate: "2025-01-01", endDate: "2027-12-31", status: "active",
    autoRenew: true, renewalNotice: 90, deposit: "₹1,50,000",
    keyTerms: ["3 years lock-in", "10% annual escalation", "No subletting"],
    riskLevel: "low",
  },
  {
    id: 2, name: "Vendor Agreement - Acme Corp", type: "Vendor", parties: ["TechCorp Pvt Ltd", "Acme Corp Solutions"],
    value: "₹24,00,000/year", startDate: "2025-06-01", endDate: "2027-05-31", status: "active",
    autoRenew: true, renewalNotice: 60, deposit: "₹2,00,000",
    keyTerms: ["Exclusivity clause", "12-month non-compete", "IP belongs to TechCorp"],
    riskLevel: "medium",
  },
  {
    id: 3, name: "Employment Contract - Priya Patel", type: "Employment", parties: ["TechCorp Pvt Ltd", "Priya Patel"],
    value: "₹18,00,000/year", startDate: "2024-03-01", endDate: "2026-02-28", status: "expiring",
    autoRenew: false, renewalNotice: 30, deposit: null,
    keyTerms: ["2-year term", "6-month notice period", "Non-solicitation"],
    riskLevel: "medium",
  },
  {
    id: 4, name: "NDA - CloudTech Partners", type: "NDA", parties: ["TechCorp Pvt Ltd", "CloudTech Partners"],
    value: "N/A", startDate: "2024-01-15", endDate: "2026-01-14", status: "active",
    autoRenew: false, renewalNotice: null, deposit: null,
    keyTerms: ["2-year confidentiality", "Mutual NDA", "₹50L penalty clause"],
    riskLevel: "low",
  },
  {
    id: 5, name: "Partnership Agreement - InnovateCo", type: "Partnership", parties: ["TechCorp Pvt Ltd", "InnovateCo LLP"],
    value: "Revenue Share 30%", startDate: "2025-04-01", endDate: "2026-03-31", status: "active",
    autoRenew: true, renewalNotice: 45, deposit: null,
    keyTerms: ["1 year initial term", "30/70 revenue split", "Joint IP ownership"],
    riskLevel: "high",
  },
  {
    id: 6, name: "Software License - Microsoft 365", type: "SaaS/License", parties: ["TechCorp Pvt Ltd", "Microsoft India"],
    value: "₹2,40,000/year", startDate: "2024-07-01", endDate: "2025-06-30", status: "expired",
    autoRenew: true, renewalNotice: 30, deposit: null,
    keyTerms: ["50 user licenses", "Annual billing", "Data residency: India"],
    riskLevel: "low",
  },
];

const riskColors = {
  low: "success" as const,
  medium: "warning" as const,
  high: "danger" as const,
};

const statusColors = {
  active: "success" as const,
  expiring: "warning" as const,
  expired: "danger" as const,
  draft: "outline" as const,
};

export default function AgreementsPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<number | null>(null);

  const filtered = agreements.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.type.toLowerCase().includes(search.toLowerCase())
  );

  const selectedAgreement = agreements.find(a => a.id === selected);

  return (
    <DashboardLayout title="Agreements">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Agreement Management</h1>
          <p className="text-sm text-gray-500">Track contracts, renewals, and obligations</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm"><Download className="w-3.5 h-3.5" /> Export</Button>
          <Button size="sm"><Plus className="w-3.5 h-3.5" /> New Agreement</Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Agreements", value: agreements.length, icon: <FileSignature className="w-5 h-5 text-indigo-600" />, bg: "bg-indigo-50" },
          { label: "Active", value: agreements.filter(a => a.status === "active").length, icon: <CheckCircle2 className="w-5 h-5 text-green-600" />, bg: "bg-green-50" },
          { label: "Expiring Soon", value: agreements.filter(a => a.status === "expiring").length, icon: <Clock className="w-5 h-5 text-yellow-600" />, bg: "bg-yellow-50" },
          { label: "Expired", value: agreements.filter(a => a.status === "expired").length, icon: <AlertCircle className="w-5 h-5 text-red-600" />, bg: "bg-red-50" },
        ].map(stat => (
          <div key={stat.label} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4">
            <div className={`w-9 h-9 rounded-xl ${stat.bg} dark:bg-opacity-20 flex items-center justify-center mb-2`}>
              {stat.icon}
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-6">
        {/* List */}
        <div className={`${selected ? "hidden lg:flex" : "flex"} flex-col flex-1 min-w-0 gap-4`}>
          <Input
            placeholder="Search agreements..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            icon={<Search className="w-4 h-4" />}
          />
          <div className="space-y-3">
            {filtered.map(agreement => {
              const days = getDaysUntil(agreement.endDate);
              return (
                <div
                  key={agreement.id}
                  onClick={() => setSelected(agreement.id === selected ? null : agreement.id)}
                  className={`bg-white dark:bg-gray-900 rounded-xl border p-4 cursor-pointer hover:shadow-md transition-all ${
                    selected === agreement.id
                      ? "border-indigo-400 shadow-sm shadow-indigo-100"
                      : "border-gray-200 dark:border-gray-800"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center flex-shrink-0">
                      <FileSignature className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm">{agreement.name}</p>
                        <Badge variant={statusColors[agreement.status as keyof typeof statusColors]}>{agreement.status}</Badge>
                        <Badge variant={riskColors[agreement.riskLevel as keyof typeof riskColors]} className="text-[10px]">
                          {agreement.riskLevel} risk
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-500 flex-wrap">
                        <span className="flex items-center gap-1"><Users className="w-3 h-3" />{agreement.parties.join(" · ")}</span>
                        <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" />{agreement.value}</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {days > 0 ? `Expires in ${days} days` : `Expired ${Math.abs(days)} days ago`}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <Button variant="ghost" size="icon"><Eye className="w-4 h-4" /></Button>
                      <Button variant="ghost" size="icon"><MoreVertical className="w-4 h-4" /></Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detail Panel */}
        {selectedAgreement && (
          <div className="w-full lg:w-80 flex-shrink-0">
            <Card className="sticky top-24">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{selectedAgreement.name}</CardTitle>
                  <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600 text-lg leading-none">×</button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">Type</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{selectedAgreement.type}</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">Status</p>
                    <Badge variant={statusColors[selectedAgreement.status as keyof typeof statusColors]}>{selectedAgreement.status}</Badge>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">Start Date</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{formatDate(selectedAgreement.startDate)}</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">End Date</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{formatDate(selectedAgreement.endDate)}</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-2">Parties</p>
                  {selectedAgreement.parties.map(p => (
                    <div key={p} className="flex items-center gap-2 py-1.5">
                      <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center">
                        <Users className="w-3 h-3 text-indigo-600" />
                      </div>
                      <span className="text-gray-700 dark:text-gray-300">{p}</span>
                    </div>
                  ))}
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-2">Key Terms (AI Extracted)</p>
                  <div className="space-y-1.5">
                    {selectedAgreement.keyTerms.map(term => (
                      <div key={term} className="flex items-start gap-2 text-xs text-gray-600 dark:text-gray-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0" />
                        {term}
                      </div>
                    ))}
                  </div>
                </div>

                {selectedAgreement.deposit && (
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
                    <p className="text-xs text-blue-600 font-medium mb-1">Security Deposit</p>
                    <p className="font-bold text-blue-700 dark:text-blue-400">{selectedAgreement.deposit}</p>
                  </div>
                )}

                <div className="flex gap-2">
                  <Button size="sm" className="flex-1"><Eye className="w-3.5 h-3.5" /> View</Button>
                  <Button variant="outline" size="sm" className="flex-1"><Download className="w-3.5 h-3.5" /></Button>
                  <Button variant="outline" size="sm"><RefreshCw className="w-3.5 h-3.5" /></Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
