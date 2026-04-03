import { notFound } from "next/navigation";
import InvoiceForm from "@/app/ui/invoices/invoice-form";
import { updateInvoice } from "@/lib/actions";
import { getCustomers, getInvoiceById } from "@/lib/data";

export default function Page({ params }) {
  const invoice = getInvoiceById(params.id);
  const customers = getCustomers();

  if (!invoice) notFound();

  const updateInvoiceWithId = updateInvoice.bind(null, invoice.id);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Edit Invoice</h1>
      <InvoiceForm customers={customers} action={updateInvoiceWithId} invoice={invoice} />
    </div>
  );
}
