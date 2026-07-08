import { formatDistanceToNow } from "@/lib/format";
import type { WorkOrderPriority, WorkOrderStatus } from "@/lib/work-orders/types";

const priorityStyles: Record<WorkOrderPriority, string> = {
  Low: "bg-slate-100 text-slate-700",
  Medium: "bg-amber-50 text-amber-800",
  High: "bg-rose-50 text-rose-800",
};

const statusStyles: Record<WorkOrderStatus, string> = {
  Open: "bg-sky-50 text-sky-800",
  "In Progress": "bg-violet-50 text-violet-800",
  Done: "bg-emerald-50 text-emerald-800",
};

export function formatUpdatedAt(value: string): string {
  return formatDistanceToNow(new Date(value));
}

export function priorityClassName(priority: WorkOrderPriority): string {
  return priorityStyles[priority];
}

export function statusClassName(status: WorkOrderStatus): string {
  return statusStyles[status];
}
