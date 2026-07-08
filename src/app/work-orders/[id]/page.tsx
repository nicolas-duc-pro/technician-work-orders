import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteWorkOrderButton } from "@/components/delete-work-order-button";
import {
  formatUpdatedAt,
  priorityClassName,
  statusClassName,
} from "@/lib/work-orders/presentation";
import { getWorkOrder } from "@/lib/work-orders/repository";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function WorkOrderDetailPage({ params }: PageProps) {
  const { id } = await params;
  const order = await getWorkOrder(id);

  if (!order) {
    notFound();
  }

  return (
    <article className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link href="/" className="text-sm text-zinc-600 no-underline hover:underline">
            ← Back to list
          </Link>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">{order.title}</h1>
          <p className="mt-2 text-sm text-zinc-600">
            Updated {formatUpdatedAt(order.updatedAt)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${priorityClassName(order.priority)}`}
          >
            {order.priority}
          </span>
          <span
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusClassName(order.status)}`}
          >
            {order.status}
          </span>
        </div>
      </div>

      <section className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
        <h2 className="text-sm font-medium uppercase tracking-wide text-zinc-500">
          Description
        </h2>
        <p className="mt-3 whitespace-pre-wrap text-zinc-800">{order.description}</p>
      </section>

      <div className="flex flex-wrap items-center gap-4">
        <Link
          href={`/work-orders/${order.id}/edit`}
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white no-underline hover:bg-zinc-800"
        >
          Edit
        </Link>
        <DeleteWorkOrderButton id={order.id} title={order.title} />
      </div>
    </article>
  );
}
