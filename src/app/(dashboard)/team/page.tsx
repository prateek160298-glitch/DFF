"use client";
import { useState } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Users, Plus, Search, Mail, Phone, MoreVertical,
  Shield, Eye, Upload, Download, Edit2, Trash2, Key
} from "lucide-react";

const roles = [
  { id: "founder", label: "Founder", color: "bg-purple-100 text-purple-700", permissions: ["view", "upload", "edit", "delete", "share", "download", "admin"] },
  { id: "ca", label: "CA", color: "bg-blue-100 text-blue-700", permissions: ["view", "upload", "download", "share"] },
  { id: "accountant", label: "Accountant", color: "bg-green-100 text-green-700", permissions: ["view", "upload", "download"] },
  { id: "lawyer", label: "Lawyer", color: "bg-orange-100 text-orange-700", permissions: ["view", "download"] },
  { id: "auditor", label: "Auditor", color: "bg-gray-100 text-gray-700", permissions: ["view"] },
  { id: "hr", label: "HR", color: "bg-pink-100 text-pink-700", permissions: ["view", "upload", "download"] },
  { id: "employee", label: "Employee", color: "bg-teal-100 text-teal-700", permissions: ["view"] },
];

const members = [
  { id: 1, name: "Rahul Sharma", email: "rahul@techcorp.com", phone: "+91 98765 43210", role: "founder", status: "active", lastActive: "Just now", docsAccessed: 284 },
  { id: 2, name: "Priya Patel", email: "priya@techcorp.com", phone: "+91 98765 43211", role: "ca", status: "active", lastActive: "2 hours ago", docsAccessed: 127 },
  { id: 3, name: "Amit Kumar", email: "amit@techcorp.com", phone: "+91 98765 43212", role: "accountant", status: "active", lastActive: "Yesterday", docsAccessed: 89 },
  { id: 4, name: "Sneha Reddy", email: "sneha@techcorp.com", phone: "+91 98765 43213", role: "hr", status: "active", lastActive: "1 day ago", docsAccessed: 56 },
  { id: 5, name: "Vikram Singh", email: "vikram@techcorp.com", phone: "+91 98765 43214", role: "lawyer", status: "active", lastActive: "3 days ago", docsAccessed: 43 },
  { id: 6, name: "Kavya Nair", email: "kavya@techcorp.com", phone: "+91 98765 43215", role: "auditor", status: "inactive", lastActive: "1 week ago", docsAccessed: 12 },
  { id: 7, name: "Arjun Mehta", email: "arjun@techcorp.com", phone: "+91 98765 43216", role: "employee", status: "pending", lastActive: "Never", docsAccessed: 0 },
];

const permissionIcons = {
  view: <Eye className="w-3.5 h-3.5" />,
  upload: <Upload className="w-3.5 h-3.5" />,
  download: <Download className="w-3.5 h-3.5" />,
  edit: <Edit2 className="w-3.5 h-3.5" />,
  delete: <Trash2 className="w-3.5 h-3.5" />,
  share: <Shield className="w-3.5 h-3.5" />,
  admin: <Key className="w-3.5 h-3.5" />,
};

export default function TeamPage() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"members" | "roles">("members");

  const filtered = members.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout title="Team">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Team Management</h1>
          <p className="text-sm text-gray-500">{members.length} members · Role-based access control</p>
        </div>
        <Button size="sm"><Plus className="w-3.5 h-3.5" /> Invite Member</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Members", value: members.length, color: "text-indigo-600" },
          { label: "Active", value: members.filter(m => m.status === "active").length, color: "text-green-600" },
          { label: "Pending Invite", value: members.filter(m => m.status === "pending").length, color: "text-yellow-600" },
          { label: "Inactive", value: members.filter(m => m.status === "inactive").length, color: "text-gray-500" },
        ].map(stat => (
          <div key={stat.label} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4">
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-gray-200 dark:border-gray-800 mb-6">
        {(["members", "roles"] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium capitalize border-b-2 -mb-px transition-colors ${
              activeTab === tab ? "border-indigo-600 text-indigo-600" : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab === "members" ? "Members" : "Roles & Permissions"}
          </button>
        ))}
      </div>

      {activeTab === "members" && (
        <>
          <div className="mb-4">
            <Input placeholder="Search members..." value={search} onChange={(e) => setSearch(e.target.value)} icon={<Search className="w-4 h-4" />} />
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Member</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Role</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Status</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Last Active</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden xl:table-cell">Docs Accessed</th>
                  <th className="py-3 px-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {filtered.map(member => {
                  const role = roles.find(r => r.id === member.role);
                  return (
                    <tr key={member.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <Avatar name={member.name} size="sm" />
                          <div>
                            <p className="font-medium text-gray-900 dark:text-gray-100">{member.name}</p>
                            <p className="text-xs text-gray-500 flex items-center gap-1">
                              <Mail className="w-3 h-3" />{member.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 hidden md:table-cell">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${role?.color}`}>{role?.label}</span>
                      </td>
                      <td className="py-3 px-4 hidden lg:table-cell">
                        <Badge variant={member.status === "active" ? "success" : member.status === "pending" ? "warning" : "outline"}>
                          {member.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-gray-500 text-xs hidden lg:table-cell">{member.lastActive}</td>
                      <td className="py-3 px-4 text-gray-700 dark:text-gray-300 font-medium text-xs hidden xl:table-cell">{member.docsAccessed}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="icon"><Key className="w-4 h-4" /></Button>
                          <Button variant="ghost" size="icon"><MoreVertical className="w-4 h-4" /></Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {activeTab === "roles" && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {roles.map(role => (
            <Card key={role.id}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">
                    <span className={`px-2 py-1 rounded-full text-sm font-semibold ${role.color}`}>{role.label}</span>
                  </CardTitle>
                  <span className="text-xs text-gray-500">
                    {members.filter(m => m.role === role.id).length} members
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {(["view", "upload", "download", "edit", "delete", "share", "admin"] as const).map(perm => {
                    const hasPermission = role.permissions.includes(perm);
                    return (
                      <div key={perm} className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                          {permissionIcons[perm]}
                          <span className="capitalize">{perm}</span>
                        </div>
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center ${hasPermission ? "bg-green-500" : "bg-gray-200 dark:bg-gray-700"}`}>
                          {hasPermission && <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <Button variant="outline" size="sm" className="w-full mt-4">Edit Permissions</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
