import SideNav from "@/app/ui/dashboard/sidebar";

export default function Layout({ children }) {
  return (
    <div className="mx-auto grid min-h-screen max-w-7xl gap-4 p-4 md:grid-cols-[240px_1fr]">
      <SideNav />
      <main className="rounded-xl border border-slate-200 bg-slate-50 p-4">{children}</main>
    </div>
  );
}
