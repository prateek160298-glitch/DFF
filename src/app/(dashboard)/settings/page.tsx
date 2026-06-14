"use client";
import { useState } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Building2, Bell, Shield, CreditCard, Users, Zap,
  Save, Upload, Check, Globe, Smartphone, Mail,
  MessageSquare, Lock, Key, Eye, EyeOff
} from "lucide-react";

const tabs = [
  { id: "company", label: "Company", icon: Building2 },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "billing", label: "Billing", icon: CreditCard },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("company");
  const [showApiKey, setShowApiKey] = useState(false);

  return (
    <DashboardLayout title="Settings">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-sm text-gray-500">Manage your company, security, notifications, and billing</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <div className="w-48 flex-shrink-0 hidden md:block">
          <nav className="space-y-1">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400"
                      : "text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 max-w-2xl space-y-6">
          {activeTab === "company" && (
            <>
              <Card>
                <CardHeader><CardTitle>Company Profile</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold">TC</div>
                    <div>
                      <Button variant="outline" size="sm"><Upload className="w-3.5 h-3.5" /> Upload Logo</Button>
                      <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 2MB</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Company Name</label>
                      <Input defaultValue="TechCorp Pvt. Ltd." />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Display Name</label>
                      <Input defaultValue="TechCorp" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">GST Number</label>
                      <Input defaultValue="27AAACT2727Q1Z2" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">PAN Number</label>
                      <Input defaultValue="AAACT2727Q" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">CIN Number</label>
                      <Input defaultValue="U72900MH2020PTC123456" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Business Type</label>
                      <select className="w-full h-10 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 text-sm text-gray-900 dark:text-gray-100">
                        <option>Private Limited Company</option>
                        <option>LLP</option>
                        <option>Partnership</option>
                        <option>Proprietorship</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Registered Address</label>
                    <textarea className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2.5 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500" rows={3} defaultValue="404, Tech Park, Andheri East, Mumbai - 400069, Maharashtra" />
                  </div>
                  <Button><Save className="w-4 h-4" /> Save Changes</Button>
                </CardContent>
              </Card>
            </>
          )}

          {activeTab === "notifications" && (
            <Card>
              <CardHeader><CardTitle>Notification Preferences</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                {[
                  { label: "Compliance Reminders", desc: "Get notified before compliance due dates", channels: ["email", "sms", "whatsapp", "push"] },
                  { label: "Document Expiry", desc: "Alerts when documents are about to expire", channels: ["email", "push"] },
                  { label: "Team Activity", desc: "When team members upload or share documents", channels: ["email", "push"] },
                  { label: "Security Alerts", desc: "Login attempts, permission changes", channels: ["email", "sms", "push"] },
                  { label: "Agreement Renewals", desc: "Contract renewal reminders", channels: ["email", "whatsapp"] },
                ].map(item => (
                  <div key={item.label} className="flex items-start justify-between gap-4 pb-4 border-b border-gray-100 dark:border-gray-800 last:border-0">
                    <div>
                      <p className="font-medium text-sm text-gray-900 dark:text-gray-100">{item.label}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                      <div className="flex items-center gap-2 mt-2">
                        {(["email", "sms", "whatsapp", "push"] as const).map(ch => {
                          const icons = { email: <Mail className="w-3 h-3" />, sms: <Smartphone className="w-3 h-3" />, whatsapp: <MessageSquare className="w-3 h-3" />, push: <Bell className="w-3 h-3" /> };
                          const active = item.channels.includes(ch);
                          return (
                            <div key={ch} className={`flex items-center gap-1 px-2 py-1 rounded-md text-xs ${active ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20" : "bg-gray-50 text-gray-400 dark:bg-gray-800"}`}>
                              {icons[ch]}{ch}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer mt-1">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-9 h-5 bg-gray-200 peer-checked:bg-indigo-600 rounded-full transition-colors" />
                      <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-4" />
                    </label>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {activeTab === "security" && (
            <>
              <Card>
                <CardHeader><CardTitle>Security Settings</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { label: "Two-Factor Authentication", desc: "Add an extra layer of security", enabled: true },
                    { label: "Biometric Login", desc: "Use fingerprint or face ID on mobile", enabled: false },
                    { label: "Session Timeout", desc: "Auto logout after 30 minutes of inactivity", enabled: true },
                    { label: "IP Restriction", desc: "Restrict access to specific IP ranges", enabled: false },
                    { label: "Document Watermarking", desc: "Auto-watermark all downloaded documents", enabled: true },
                  ].map(setting => (
                    <div key={setting.label} className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
                      <div>
                        <p className="font-medium text-sm text-gray-900 dark:text-gray-100">{setting.label}</p>
                        <p className="text-xs text-gray-500">{setting.desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked={setting.enabled} className="sr-only peer" />
                        <div className="w-9 h-5 bg-gray-200 peer-checked:bg-indigo-600 rounded-full transition-colors" />
                        <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-4" />
                      </label>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>API Access</CardTitle></CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-500 mb-3">Use this API key to integrate BusinessVault AI with other tools.</p>
                  <div className="flex items-center gap-2">
                    <Input
                      value={showApiKey ? "bv_live_sk_4f5g6h7j8k9l0m1n2o3p4q5r6s7t8u9v" : "bv_live_sk_••••••••••••••••••••••••••"}
                      readOnly
                      className="font-mono text-xs"
                    />
                    <Button variant="ghost" size="icon" onClick={() => setShowApiKey(!showApiKey)}>
                      {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                    <Button variant="outline" size="sm"><Key className="w-3.5 h-3.5" /> Regenerate</Button>
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {activeTab === "billing" && (
            <>
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Current Plan</CardTitle>
                    <Badge className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-0">Professional</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">₹999</span>
                    <span className="text-gray-500">/month</span>
                  </div>
                  <div className="space-y-3 mb-4">
                    {["100 GB Storage", "50 Team Members", "AI Assistant", "Advanced Analytics", "API Access", "Custom Folders", "Priority Support"].map(f => (
                      <div key={f} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-gray-500">Storage Used</span>
                      <span className="font-medium text-gray-900 dark:text-white">12.4 GB / 100 GB</span>
                    </div>
                    <Progress value={12.4} max={100} />
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm"><Zap className="w-3.5 h-3.5" /> Upgrade to Business</Button>
                    <Button variant="outline" size="sm">Cancel Plan</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>Billing History</CardTitle></CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {[
                      { date: "Jun 1, 2025", amount: "₹999", status: "Paid", invoice: "INV-2025-06" },
                      { date: "May 1, 2025", amount: "₹999", status: "Paid", invoice: "INV-2025-05" },
                      { date: "Apr 1, 2025", amount: "₹999", status: "Paid", invoice: "INV-2025-04" },
                    ].map(inv => (
                      <div key={inv.invoice} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800 last:border-0">
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{inv.invoice}</p>
                          <p className="text-xs text-gray-500">{inv.date}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-sm text-gray-900 dark:text-white">{inv.amount}</span>
                          <Badge variant="success">{inv.status}</Badge>
                          <Button variant="ghost" size="sm"><Download className="w-3.5 h-3.5" /></Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
