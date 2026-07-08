export type WorkOrderPriority = "Low" | "Medium" | "High";
export type WorkOrderStatus = "Open" | "In Progress" | "Done";

export type WorkOrder = {
  id: string;
  title: string;
  description: string;
  priority: WorkOrderPriority;
  status: WorkOrderStatus;
  updatedAt: string;
};

export const PRIORITIES: WorkOrderPriority[] = ["Low", "Medium", "High"];
export const STATUSES: WorkOrderStatus[] = ["Open", "In Progress", "Done"];
