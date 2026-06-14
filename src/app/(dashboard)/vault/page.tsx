"use client";
import { useState } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Upload, Search, Grid3X3, List, Filter, FolderOpen,
  FileText, File, Image, MoreVertical, Download, Share2,
  Eye, Trash2, Star, StarOff, Clock, CheckCircle2, Plus, ChevronRight
} from "lucide-react";
import { FOLDER_TYPES } from "@/lib/constants";
import { formatDate, formatBytes } from "@/lib/utils";

const documents = [
  { id: 1, name: "GSTR-3B June 2025.pdf", folder: "GST", size: 245760, updatedAt: "2025-06-15", type: "pdf", starred: true, status: "verified" },
  { id: 2, name: "GST Certificate.pdf", folder: "GST", size: 189440, updatedAt: "2025-05-10", type: "pdf", starred: false, status: "verified" },
  { id: 3, name: "Vendor Agreement - Acme Corp.pdf", folder: "Agreements", size: 512000, updatedAt: "2025-06-01", type: "pdf", starred: true, status: "active" },
  { id: 4, name: "Employee NDA Template.docx", folder: "Agreements", size: 98304, updatedAt: "2025-04-20", type: "docx", starred: false, status: "active" },
  { id: 5, name: "Balance Sheet FY2024.xlsx", folder: "Bank", size: 327680, updatedAt: "2025-03-31", type: "xlsx", starred: false, status: "verified" },
  { id: 6, name: "FSSAI License 2025.pdf", folder: "Licenses", size: 204800, updatedAt: "2024-12-01", type: "pdf", starred: true, status: "expiring" },
  { id: 7, name: "Import Export License.pdf", folder: "Import Export", size: 153600, updatedAt: "2025-01-15", type: "pdf", starred: false, status: "verified" },
  { id: 8, name: "PAN Card.jpg", folder: "Personal", size: 102400, updatedAt: "2024-06-10", type: "image", starred: false, status: "verified" },
  { id: 9, name: "ROC Incorporation Certificate.pdf", folder: "ROC / MCA", size: 430080, updatedAt: "2022-08-15", type: "pdf", starred: true, status: "verified" },
  { id: 10, name: "Lease Agreement Office.pdf", folder: "Legal", size: 716800, updatedAt: "2025-01-01", type: "pdf", starred: false, status: "active" },
  { id: 11, name: "TDS Certificate Q4.pdf", folder: "Income Tax", size: 163840, updatedAt: "2025-05-31", type: "pdf", starred: false, status: "verified" },
  { id: 12, name: "Amazon Seller Account.pdf", folder: "Amazon Seller", size: 77824, updatedAt: "2025-02-20", type: "pdf", starred: false, status: "verified" },
];

const fileIcons: Record<string, { icon: React.ReactNode; color: string }> = {
  pdf: { icon: <FileText className="w-5 h-5" />, color: "text-red-500 bg-red-50" },
  docx: { icon: <File className="w-5 h-5" />, color: "text-blue-500 bg-blue-50" },
  xlsx: { icon: <File className="w-5 h-5" />, color: "text-green-500 bg-green-50" },
  image: { icon: <Image className="w-5 h-5" />, color: "text-purple-500 bg-purple-50" },
};

export default function VaultPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDocs, setSelectedDocs] = useState<number[]>([]);

  const filtered = documents.filter(doc => {
    const matchesFolder = !selectedFolder || doc.folder === selectedFolder;
    const matchesSearch = !searchQuery || doc.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFolder && matchesSearch;
  });

  return (
    <DashboardLayout title="Document Vault">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Document Vault</h1>
          <p className="text-sm text-gray-500 mt-0.5">1,284 documents · 12.4 GB used</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Filter className="w-3.5 h-3.5" />
            Filter
          </Button>
          <Button size="sm">
            <Upload className="w-3.5 h-3.5" />
            Upload
          </Button>
          <Button variant="outline" size="sm">
            <Plus className="w-3.5 h-3.5" />
            New Folder
          </Button>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar - Folder Tree */}
        <div className="w-56 flex-shrink-0 hidden lg:block">
          <Card>
            <CardContent className="p-3">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-2 mb-2">Folders</p>
              <button
                onClick={() => setSelectedFolder(null)}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm transition-colors mb-1 ${!selectedFolder ? "bg-indigo-50 text-indigo-700 font-medium" : "text-gray-600 hover:bg-gray-50"}`}
              >
                <FolderOpen className="w-4 h-4" />
                All Documents
                <span className="ml-auto text-xs text-gray-400">1,284</span>
              </button>
              {FOLDER_TYPES.map(folder => (
                <button
                  key={folder.id}
                  onClick={() => setSelectedFolder(folder.label)}
                  className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm transition-colors ${selectedFolder === folder.label ? "bg-indigo-50 text-indigo-700 font-medium" : "text-gray-600 hover:bg-gray-50"}`}
                >
                  <FolderOpen className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{folder.label}</span>
                </button>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Search & View Toggle */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1">
              <Input
                placeholder="Search documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                icon={<Search className="w-4 h-4" />}
              />
            </div>
            <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${viewMode === "grid" ? "bg-indigo-600 text-white" : "text-gray-500 hover:bg-gray-50"} transition-colors`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 ${viewMode === "list" ? "bg-indigo-600 text-white" : "text-gray-500 hover:bg-gray-50"} transition-colors`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Breadcrumb */}
          <div className="flex items-center gap-1 text-sm text-gray-500 mb-4">
            <span className="hover:text-indigo-600 cursor-pointer" onClick={() => setSelectedFolder(null)}>Vault</span>
            {selectedFolder && (
              <>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-gray-900 dark:text-gray-100 font-medium">{selectedFolder}</span>
              </>
            )}
          </div>

          {/* Grid View */}
          {viewMode === "grid" && (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
              {filtered.map(doc => {
                const iconConfig = fileIcons[doc.type] || fileIcons.pdf;
                return (
                  <div
                    key={doc.id}
                    className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 hover:shadow-md transition-all cursor-pointer group relative"
                  >
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                      <button className="p-1 hover:bg-gray-100 rounded-md"><Eye className="w-3.5 h-3.5 text-gray-500" /></button>
                      <button className="p-1 hover:bg-gray-100 rounded-md"><MoreVertical className="w-3.5 h-3.5 text-gray-500" /></button>
                    </div>
                    <div className={`w-10 h-10 rounded-xl ${iconConfig.color} flex items-center justify-center mb-3`}>
                      {iconConfig.icon}
                    </div>
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100 leading-snug mb-1 line-clamp-2">{doc.name}</p>
                    <p className="text-xs text-gray-500">{formatBytes(doc.size)}</p>
                    <div className="flex items-center justify-between mt-2">
                      <Badge
                        variant={doc.status === "expiring" ? "warning" : doc.status === "active" ? "info" : "success"}
                        className="text-[10px]"
                      >
                        {doc.status}
                      </Badge>
                      {doc.starred && <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />}
                    </div>
                    <p className="text-xs text-gray-400 mt-2">{formatDate(doc.updatedAt)}</p>
                  </div>
                );
              })}
            </div>
          )}

          {/* List View */}
          {viewMode === "list" && (
            <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Folder</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Size</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Modified</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="py-3 px-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {filtered.map(doc => {
                    const iconConfig = fileIcons[doc.type] || fileIcons.pdf;
                    return (
                      <tr key={doc.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group cursor-pointer">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-lg ${iconConfig.color} flex items-center justify-center flex-shrink-0`}>
                              <div className="w-4 h-4">{iconConfig.icon}</div>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-gray-100 truncate max-w-[200px]">{doc.name}</p>
                              {doc.starred && <Star className="w-3 h-3 text-yellow-500 fill-yellow-500 inline mr-1" />}
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-500 hidden md:table-cell">{doc.folder}</td>
                        <td className="py-3 px-4 text-gray-500 hidden lg:table-cell">{formatBytes(doc.size)}</td>
                        <td className="py-3 px-4 text-gray-500 hidden lg:table-cell">{formatDate(doc.updatedAt)}</td>
                        <td className="py-3 px-4">
                          <Badge variant={doc.status === "expiring" ? "warning" : doc.status === "active" ? "info" : "success"}>
                            {doc.status}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"><Eye className="w-3.5 h-3.5 text-gray-500" /></button>
                            <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"><Download className="w-3.5 h-3.5 text-gray-500" /></button>
                            <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"><Share2 className="w-3.5 h-3.5 text-gray-500" /></button>
                            <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"><MoreVertical className="w-3.5 h-3.5 text-gray-500" /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <FolderOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">No documents found</p>
              <p className="text-gray-400 text-sm">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
