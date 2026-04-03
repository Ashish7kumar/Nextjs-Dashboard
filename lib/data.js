const customers = [
  { id: "c1", name: "Ada Lovelace", email: "ada@lovelace.dev" },
  { id: "c2", name: "Grace Hopper", email: "grace@hopper.dev" },
  { id: "c3", name: "Margaret Hamilton", email: "margaret@apollo.dev" },
  { id: "c4", name: "Katherine Johnson", email: "katherine@nasa.dev" },
];

let invoices = [
  { id: "i1", customerId: "c1", amount: 15795, status: "paid", date: "2026-01-06" },
  { id: "i2", customerId: "c2", amount: 20345, status: "pending", date: "2026-02-12" },
  { id: "i3", customerId: "c3", amount: 5500, status: "paid", date: "2026-02-22" },
  { id: "i4", customerId: "c4", amount: 8900, status: "pending", date: "2026-03-01" },
  { id: "i5", customerId: "c1", amount: 40200, status: "paid", date: "2026-03-16" },
];

export function formatCurrency(cents) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
}

export function getCustomers() {
  return customers;
}

export function getInvoiceById(id) {
  return invoices.find((invoice) => invoice.id === id);
}

export function getFilteredInvoices(query = "") {
  const normalizedQuery = query.trim().toLowerCase();
  return invoices
    .map((invoice) => {
      const customer = customers.find((item) => item.id === invoice.customerId);
      return {
        ...invoice,
        customerName: customer?.name ?? "Unknown",
        customerEmail: customer?.email ?? "unknown@example.com",
      };
    })
    .filter((invoice) => {
      if (!normalizedQuery) return true;
      return (
        invoice.customerName.toLowerCase().includes(normalizedQuery) ||
        invoice.customerEmail.toLowerCase().includes(normalizedQuery) ||
        invoice.status.toLowerCase().includes(normalizedQuery)
      );
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getCardData() {
  const paid = invoices.filter((invoice) => invoice.status === "paid");
  const pending = invoices.filter((invoice) => invoice.status === "pending");

  return {
    numberOfInvoices: invoices.length,
    numberOfCustomers: customers.length,
    totalPaidInvoices: paid.reduce((sum, invoice) => sum + invoice.amount, 0),
    totalPendingInvoices: pending.reduce((sum, invoice) => sum + invoice.amount, 0),
  };
}

export function getRevenueByMonth() {
  const monthMap = new Map();

  for (const invoice of invoices) {
    const month = new Date(invoice.date).toLocaleString("en-US", { month: "short" });
    monthMap.set(month, (monthMap.get(month) ?? 0) + invoice.amount);
  }

  return [...monthMap.entries()].map(([month, amount]) => ({ month, amount }));
}

export function upsertInvoice({ id, customerId, amount, status }) {
  const parsedAmount = Number(amount);
  if (!customerId || Number.isNaN(parsedAmount) || parsedAmount <= 0 || !["pending", "paid"].includes(status)) {
    throw new Error("Invalid invoice payload");
  }

  if (id) {
    invoices = invoices.map((invoice) =>
      invoice.id === id
        ? { ...invoice, customerId, amount: Math.round(parsedAmount * 100), status }
        : invoice,
    );
    return id;
  }

  const newId = `i${Date.now()}`;
  invoices = [
    {
      id: newId,
      customerId,
      amount: Math.round(parsedAmount * 100),
      status,
      date: new Date().toISOString().slice(0, 10),
    },
    ...invoices,
  ];
  return newId;
}

export function removeInvoice(id) {
  invoices = invoices.filter((invoice) => invoice.id !== id);
}

export function getCustomerSummaries() {
  return customers.map((customer) => {
    const customerInvoices = invoices.filter((invoice) => invoice.customerId === customer.id);
    const pending = customerInvoices.filter((invoice) => invoice.status === "pending");
    const paid = customerInvoices.filter((invoice) => invoice.status === "paid");

    return {
      ...customer,
      totalInvoices: customerInvoices.length,
      totalPending: pending.reduce((sum, invoice) => sum + invoice.amount, 0),
      totalPaid: paid.reduce((sum, invoice) => sum + invoice.amount, 0),
    };
  });
}
