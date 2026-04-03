import Link from "next/link";
import { ChartBarIcon, DocumentTextIcon, UsersIcon } from "@heroicons/react/24/outline";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 py-12">
      <header className="space-y-4">
        <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
          Next.js + JavaScript
        </span>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          ACME starter website ready to ship.
        </h1>
        <p className="max-w-2xl text-lg text-slate-600">
          This project includes pre-styled components, Next.js App Router patterns, and real dashboard
          logic for invoices and customers.
        </p>
        <Link
          href="/dashboard"
          className="inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500"
        >
          Launch ACME Dashboard
        </Link>
      </header>
      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <ChartBarIcon className="mb-3 h-6 w-6 text-blue-600" />
          <h2 className="text-lg font-semibold">Chapter 1: Analytics</h2>
          <p className="mt-2 text-sm text-slate-600">
            KPI cards and monthly revenue chart demonstrate server-rendered dashboard patterns.
          </p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <DocumentTextIcon className="mb-3 h-6 w-6 text-blue-600" />
          <h2 className="text-lg font-semibold">Chapter 2: Invoices</h2>
          <p className="mt-2 text-sm text-slate-600">
            Search, create, edit, and delete invoice records with server actions and route handlers.
          </p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <UsersIcon className="mb-3 h-6 w-6 text-blue-600" />
          <h2 className="text-lg font-semibold">Chapter 3: Customers</h2>
          <p className="mt-2 text-sm text-slate-600">
            Customer views aggregate totals and status metrics from live app data.
          </p>
        </article>
      </section>
    </main>
  );
}
