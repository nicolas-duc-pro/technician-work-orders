"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type DeleteWorkOrderButtonProps = {
  id: string;
  title: string;
};

export function DeleteWorkOrderButton({ id, title }: DeleteWorkOrderButtonProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    const confirmed = window.confirm(`Delete "${title}"? This cannot be undone.`);
    if (!confirmed) return;

    setIsDeleting(true);
    setError(null);

    const response = await fetch(`/api/work-orders/${id}`, { method: "DELETE" });

    if (!response.ok) {
      setError("Could not delete this work order.");
      setIsDeleting(false);
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleDelete}
        disabled={isDeleting}
        className="rounded-md border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-medium text-rose-800 hover:bg-rose-100 disabled:opacity-60"
      >
        {isDeleting ? "Deleting…" : "Delete"}
      </button>
      {error ? (
        <p role="alert" className="text-sm text-rose-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}
