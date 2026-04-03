import Link from "next/link";

export default function InvoiceForm({ customers, action, invoice }) {
  return (
    <form action={action} className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div>
        <label htmlFor="customerId" className="mb-2 block text-sm font-medium">
          Customer
        </label>
        <select
          id="customerId"
          name="customerId"
          defaultValue={invoice?.customerId ?? ""}
          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
          required
        >
          <option value="" disabled>
            Select a customer
          </option>
          {customers.map((customer) => (
            <option key={customer.id} value={customer.id}>
              {customer.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="amount" className="mb-2 block text-sm font-medium">
          Amount (USD)
        </label>
        <input
          id="amount"
          name="amount"
          type="number"
          step="0.01"
          min="0.01"
          defaultValue={invoice ? invoice.amount / 100 : ""}
          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
          placeholder="19.99"
          required
        />
      </div>

      <fieldset>
        <legend className="mb-2 block text-sm font-medium">Status</legend>
        <div className="flex gap-3">
          {["pending", "paid"].map((status) => (
            <label key={status} className="flex items-center gap-2 text-sm">
              <input type="radio" name="status" value={status} defaultChecked={(invoice?.status ?? "pending") === status} />
              {status}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex gap-3">
        <Link
          href="/dashboard/invoices"
          className="rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700"
        >
          Cancel
        </Link>
        <button
          type="submit"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500"
        >
          Save Invoice
        </button>
      </div>
    </form>
  );
}
