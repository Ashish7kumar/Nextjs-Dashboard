import { BanknotesIcon, ClockIcon, DocumentTextIcon, UserGroupIcon } from "@heroicons/react/24/outline";
import { formatCurrency } from "@/lib/data";

const cardConfig = [
  { title: "Collected", key: "totalPaidInvoices", icon: BanknotesIcon },
  { title: "Pending", key: "totalPendingInvoices", icon: ClockIcon },
  { title: "Invoices", key: "numberOfInvoices", icon: DocumentTextIcon },
  { title: "Customers", key: "numberOfCustomers", icon: UserGroupIcon },
];

export default function DashboardCards({ data }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cardConfig.map((card) => {
        const Icon = card.icon;
        const value = card.key.includes("total") ? formatCurrency(data[card.key]) : data[card.key];
        return (
          <article key={card.key} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center gap-2 text-slate-500">
              <Icon className="h-5 w-5" />
              <h2 className="text-sm font-medium">{card.title}</h2>
            </div>
            <p className="text-2xl font-semibold tracking-tight">{value}</p>
          </article>
        );
      })}
    </div>
  );
}
