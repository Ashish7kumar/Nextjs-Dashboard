import InvoiceForm from "@/app/ui/invoices/invoice-form";
import { createInvoice } from "@/lib/actions";
import { getCustomers } from "@/lib/data";

export default function Page() {
  const customers = getCustomers();

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Create Invoice</h1>
      <InvoiceForm customers={customers} action={createInvoice} />
    </div>
  );
}
