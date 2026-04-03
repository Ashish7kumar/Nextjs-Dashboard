import DashboardCards from "@/app/ui/dashboard/cards";
import RevenueChart from "@/app/ui/dashboard/revenue-chart";
import { getCardData, getRevenueByMonth } from "@/lib/data";

export default function DashboardPage() {
  const cardData = getCardData();
  const revenue = getRevenueByMonth();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
      <DashboardCards data={cardData} />
      <RevenueChart revenue={revenue} />
    </div>
  );
}
