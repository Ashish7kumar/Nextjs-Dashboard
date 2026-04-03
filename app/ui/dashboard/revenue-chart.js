import { formatCurrency } from "@/lib/data";

export default function RevenueChart({ revenue }) {
  const maxAmount = Math.max(...revenue.map((item) => item.amount), 1);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold">Recent Revenue</h2>
      <div className="space-y-3">
        {revenue.map((row) => (
          <div key={row.month} className="space-y-1">
            <div className="flex justify-between text-sm text-slate-600">
              <span>{row.month}</span>
              <span>{formatCurrency(row.amount)}</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-blue-500"
                style={{ width: `${(row.amount / maxAmount) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
