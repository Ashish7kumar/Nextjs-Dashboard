import Link from "next/link";
import { PencilIcon, PlusIcon } from "@heroicons/react/24/outline";
import DeleteInvoice from "@/app/ui/invoices/delete-invoice";
import { formatCurrency, getFilteredInvoices } from "@/lib/data";

export default function InvoicesPage({ searchParams }) {
  const query = searchParams?.query ?? "";
  const invoices = getFilteredInvoices(query);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">Invoices</h1>
        <Link
          href="/dashboard/invoices/new"
          className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-500"
        >
          <PlusIcon className="h-4 w-4" />
          Create Invoice
        </Link>
      </div>

      <form className="max-w-md">
        <input
          type="search"
          name="query"
          defaultValue={query}
          placeholder="Search by customer, email, status"
          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
        />
      </form>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Amount</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="border-t border-slate-100">
                <td className="px-4 py-3">{invoice.customerName}</td>
                <td className="px-4 py-3 text-slate-600">{invoice.customerEmail}</td>
                <td className="px-4 py-3 font-medium">{formatCurrency(invoice.amount)}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2 py-1 text-xs font-medium ${
                      invoice.status === "paid" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {invoice.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Link
                      href={`/dashboard/invoices/${invoice.id}/edit`}
                      className="rounded-md border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100"
                    >
                      <span className="sr-only">Edit invoice</span>
                      <PencilIcon className="h-4 w-4" />
                    </Link>
                    <DeleteInvoice id={invoice.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
