import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Clock, CheckCircle2, ChevronRight } from "lucide-react";
import { getDaysUntil } from "@/lib/utils";
import { COMPLIANCE_ITEMS } from "@/lib/constants";

export function ComplianceWidget() {
  return (
    <div className="space-y-2">
      {COMPLIANCE_ITEMS.slice(0, 6).map((item) => {
        const days = getDaysUntil(item.dueDate);
        const isOverdue = item.status === "overdue" || days < 0;
        const isUrgent = !isOverdue && days <= 7;

        return (
          <div
            key={item.id}
            className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer group"
          >
            <div className="flex-shrink-0">
              {isOverdue ? (
                <AlertCircle className="w-4 h-4 text-red-500" />
              ) : isUrgent ? (
                <Clock className="w-4 h-4 text-yellow-500" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-green-500" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{item.name}</p>
              <p className="text-xs text-gray-500">
                {isOverdue ? `Overdue by ${Math.abs(days)} days` : `Due in ${days} days`} · {item.category}
              </p>
            </div>
            <Badge
              variant={isOverdue ? "danger" : isUrgent ? "warning" : "success"}
              className="flex-shrink-0"
            >
              {isOverdue ? "Overdue" : isUrgent ? "Urgent" : "On Track"}
            </Badge>
            <ChevronRight className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
          </div>
        );
      })}
      <Link
        href="/compliance"
        className="flex items-center justify-center gap-2 py-2 text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
      >
        View all compliance items
        <ChevronRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
