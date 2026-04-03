import { formatCurrency, getCustomerSummaries } from "@/lib/data";

export default function CustomersPage() {
  const customers = getCustomerSummaries();

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Customers</h1>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Invoices</th>
              <th className="px-4 py-3 font-medium">Pending</th>
              <th className="px-4 py-3 font-medium">Paid</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id} className="border-t border-slate-100">
                <td className="px-4 py-3 font-medium">{customer.name}</td>
                <td className="px-4 py-3 text-slate-600">{customer.email}</td>
                <td className="px-4 py-3">{customer.totalInvoices}</td>
                <td className="px-4 py-3 text-amber-700">{formatCurrency(customer.totalPending)}</td>
                <td className="px-4 py-3 text-emerald-700">{formatCurrency(customer.totalPaid)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
