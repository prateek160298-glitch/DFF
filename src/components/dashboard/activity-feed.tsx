import { Avatar } from "@/components/ui/avatar";
import { Upload, Download, Eye, Share2, Edit2, Trash2 } from "lucide-react";

const activities = [
  { user: "Rahul Sharma", action: "uploaded", item: "GST Return Q1 2025.pdf", time: "2 min ago", type: "upload" },
  { user: "Priya Patel", action: "viewed", item: "Vendor Agreement - Acme Corp.pdf", time: "15 min ago", type: "view" },
  { user: "Amit Kumar", action: "downloaded", item: "Balance Sheet FY2024.xlsx", time: "1 hr ago", type: "download" },
  { user: "Sneha Reddy", action: "shared", item: "Employee NDA Template.docx", time: "3 hr ago", type: "share" },
  { user: "Rahul Sharma", action: "updated", item: "Business License 2025.pdf", time: "Yesterday", type: "edit" },
  { user: "Amit Kumar", action: "deleted", item: "Old Invoice May 2023.pdf", time: "2 days ago", type: "delete" },
];

const actionConfig = {
  upload: { icon: Upload, color: "text-green-500", bg: "bg-green-50 dark:bg-green-900/20" },
  view: { icon: Eye, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-900/20" },
  download: { icon: Download, color: "text-indigo-500", bg: "bg-indigo-50 dark:bg-indigo-900/20" },
  share: { icon: Share2, color: "text-purple-500", bg: "bg-purple-50 dark:bg-purple-900/20" },
  edit: { icon: Edit2, color: "text-yellow-500", bg: "bg-yellow-50 dark:bg-yellow-900/20" },
  delete: { icon: Trash2, color: "text-red-500", bg: "bg-red-50 dark:bg-red-900/20" },
};

export function ActivityFeed() {
  return (
    <div className="space-y-3">
      {activities.map((activity, i) => {
        const config = actionConfig[activity.type as keyof typeof actionConfig];
        const Icon = config.icon;
        return (
          <div key={i} className="flex items-start gap-3 group">
            <Avatar name={activity.user} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-900 dark:text-gray-100">
                <span className="font-medium">{activity.user}</span>{" "}
                <span className="text-gray-500">{activity.action}</span>{" "}
                <span className="font-medium truncate">&ldquo;{activity.item}&rdquo;</span>
              </p>
              <p className="text-xs text-gray-400 mt-0.5">{activity.time}</p>
            </div>
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${config.bg}`}>
              <Icon className={`w-3.5 h-3.5 ${config.color}`} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
