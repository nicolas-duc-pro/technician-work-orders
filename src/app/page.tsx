import Link from "next/link";
import { Suspense } from "react";
import { StatusFilter } from "@/components/status-filter";
import { WorkOrderTable } from "@/components/work-order-table";
import { listWorkOrders } from "@/lib/work-orders/repository";
import { STATUSES, type WorkOrderStatus } from "@/lib/work-orders/types";

export const dynamic = "force-dynamic";

type PageProps = {
  searchParams: Promise<{ status?: string }>;
};

function resolveStatus(value?: string): WorkOrderStatus | undefined {
  if (!value) return undefined;
  return STATUSES.includes(value as WorkOrderStatus)
    ? (value as WorkOrderStatus)
    : undefined;
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const status = resolveStatus(params.status);
  const orders = await listWorkOrders({ status });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Open queue</h1>
          <p className="mt-1 text-sm text-zinc-600">
            {orders.length} order{orders.length === 1 ? "" : "s"}
            {status ? ` · filtered to ${status}` : ""}
          </p>
        </div>
        <Suspense fallback={<div className="h-[62px] w-48 animate-pulse rounded-md bg-zinc-200" />}>
          <StatusFilter value={status} />
        </Suspense>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-lg border border-dashed border-zinc-300 bg-white p-8 text-center">
          <p className="text-sm text-zinc-600">No work orders match this view.</p>
          <Link
            href="/work-orders/new"
            className="mt-3 inline-block text-sm font-medium no-underline"
          >
            Create one
          </Link>
        </div>
      ) : (
        <WorkOrderTable orders={orders} />
      )}
    </div>
  );
}
