import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Work Orders",
  description: "Technician work order tracker",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <header className="border-b border-zinc-200 bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                Facilities
              </p>
              <Link href="/" className="text-lg font-semibold text-zinc-900 no-underline">
                Work Orders
              </Link>
            </div>
            <Link
              href="/work-orders/new"
              className="rounded-md bg-zinc-900 px-3 py-2 text-sm font-medium text-white no-underline hover:bg-zinc-800"
            >
              New order
            </Link>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">{children}</main>
      </body>
    </html>
  );
}
