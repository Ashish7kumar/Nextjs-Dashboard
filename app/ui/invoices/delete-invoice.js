import { TrashIcon } from "@heroicons/react/24/outline";
import { deleteInvoice } from "@/lib/actions";

export default function DeleteInvoice({ id }) {
  const deleteInvoiceWithId = deleteInvoice.bind(null, id);

  return (
    <form action={deleteInvoiceWithId}>
      <button
        type="submit"
        className="rounded-md border border-slate-200 p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
      >
        <span className="sr-only">Delete invoice</span>
        <TrashIcon className="h-4 w-4" />
      </button>
    </form>
  );
}
