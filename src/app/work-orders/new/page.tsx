import Link from "next/link";
import { WorkOrderForm } from "@/components/work-order-form";

export default function NewWorkOrderPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div>
        <Link href="/" className="text-sm text-zinc-600 no-underline hover:underline">
          ← Back to list
        </Link>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">New work order</h1>
      </div>
      <WorkOrderForm mode="create" />
    </div>
  );
}
