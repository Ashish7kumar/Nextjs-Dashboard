"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HomeIcon, DocumentDuplicateIcon, UserGroupIcon } from "@heroicons/react/24/outline";

const links = [
  { name: "Home", href: "/dashboard", icon: HomeIcon },
  { name: "Invoices", href: "/dashboard/invoices", icon: DocumentDuplicateIcon },
  { name: "Customers", href: "/dashboard/customers", icon: UserGroupIcon },
];

export default function NavLinks() {
  const pathname = usePathname();

  return links.map((link) => {
    const LinkIcon = link.icon;
    const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
    return (
      <Link
        key={link.name}
        href={link.href}
        className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition ${
          active ? "bg-blue-100 text-blue-700" : "text-slate-600 hover:bg-slate-100"
        }`}
      >
        <LinkIcon className="h-5 w-5" />
        <span>{link.name}</span>
      </Link>
    );
  });
}
