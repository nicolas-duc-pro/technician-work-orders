"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { STATUSES, type WorkOrderStatus } from "@/lib/work-orders/types";

type StatusFilterProps = {
  value?: WorkOrderStatus;
};

export function StatusFilter({ value }: StatusFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function onChange(next: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (!next) {
      params.delete("status");
    } else {
      params.set("status", next);
    }

    const query = params.toString();
    router.push(query ? `/?${query}` : "/");
  }

  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="font-medium text-zinc-700">Status</span>
      <select
        aria-label="Filter by status"
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm"
      >
        <option value="">All statuses</option>
        {STATUSES.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>
    </label>
  );
}
