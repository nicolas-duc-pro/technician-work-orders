import Link from "next/link";

export default function NotFound() {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-8 text-center shadow-sm">
      <h1 className="text-lg font-semibold">Work order not found</h1>
      <p className="mt-2 text-sm text-zinc-600">
        It may have been deleted or the link is incorrect.
      </p>
      <Link href="/" className="mt-4 inline-block text-sm font-medium no-underline">
        Return to list
      </Link>
    </div>
  );
}
