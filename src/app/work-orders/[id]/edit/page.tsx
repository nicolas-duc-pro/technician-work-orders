import Link from "next/link";
import { notFound } from "next/navigation";
import { WorkOrderForm } from "@/components/work-order-form";
import { getWorkOrder } from "@/lib/work-orders/repository";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditWorkOrderPage({ params }: PageProps) {
  const { id } = await params;
  const order = await getWorkOrder(id);

  if (!order) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div>
        <Link
          href={`/work-orders/${order.id}`}
          className="text-sm text-zinc-600 no-underline hover:underline"
        >
          ← Back to detail
        </Link>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">Edit work order</h1>
      </div>
      <WorkOrderForm mode="edit" initialValues={order} />
    </div>
  );
}
