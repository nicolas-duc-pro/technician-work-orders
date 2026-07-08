import Link from "next/link";
import {
  formatUpdatedAt,
  priorityClassName,
  statusClassName,
} from "@/lib/work-orders/presentation";
import type { WorkOrder } from "@/lib/work-orders/types";

type WorkOrderTableProps = {
  orders: WorkOrder[];
};

export function WorkOrderTable({ orders }: WorkOrderTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-zinc-200 bg-white shadow-sm">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase tracking-wide text-zinc-500">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">
              Title
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Priority
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Status
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Updated
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-zinc-50/80">
              <td className="px-4 py-3">
                <Link
                  href={`/work-orders/${order.id}`}
                  className="font-medium text-zinc-900 no-underline hover:underline"
                >
                  {order.title}
                </Link>
              </td>
              <td className="px-4 py-3">
                <span
                  className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${priorityClassName(order.priority)}`}
                >
                  {order.priority}
                </span>
              </td>
              <td className="px-4 py-3">
                <span
                  className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClassName(order.status)}`}
                >
                  {order.status}
                </span>
              </td>
              <td className="px-4 py-3 text-zinc-600">
                {formatUpdatedAt(order.updatedAt)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
