"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { removeInvoice, upsertInvoice } from "./data";

export async function createInvoice(formData) {
  upsertInvoice({
    customerId: formData.get("customerId"),
    amount: formData.get("amount"),
    status: formData.get("status"),
  });
  revalidatePath("/dashboard/invoices");
  revalidatePath("/dashboard");
  redirect("/dashboard/invoices");
}

export async function updateInvoice(id, formData) {
  upsertInvoice({
    id,
    customerId: formData.get("customerId"),
    amount: formData.get("amount"),
    status: formData.get("status"),
  });
  revalidatePath("/dashboard/invoices");
  revalidatePath("/dashboard");
  redirect("/dashboard/invoices");
}

export async function deleteInvoice(id) {
  removeInvoice(id);
  revalidatePath("/dashboard/invoices");
  revalidatePath("/dashboard");
}
