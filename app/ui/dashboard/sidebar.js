import Link from "next/link";
import { ArrowLeftStartOnRectangleIcon, BuildingOffice2Icon } from "@heroicons/react/24/outline";
import NavLinks from "./nav-links";

export default function SideNav() {
  return (
    <aside className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <Link
        href="/"
        className="mb-4 flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-4 text-white"
      >
        <BuildingOffice2Icon className="h-6 w-6" />
        <span className="text-xl font-semibold">Acme</span>
      </Link>
      <div className="flex grow flex-col gap-2">
        <NavLinks />
      </div>
      <button
        type="button"
        className="mt-4 flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-600"
      >
        <ArrowLeftStartOnRectangleIcon className="h-5 w-5" />
        Sign Out
      </button>
    </aside>
  );
}
