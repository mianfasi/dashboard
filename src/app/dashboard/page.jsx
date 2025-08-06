import CustomerOverview from "@/components/CustomerOverview";
import QuarterlySalesChart from "@/components/QuarterlySalesChart";
import RegionDistributionChart from "@/components/RegionDistributionChart";

export default function Dashboard() {
  return (
    <div className="container px-10 py-10">
      <h1 className="text-2xl text-black font-bold">Dashboard</h1>
      <p className="text-[#4D7399]  font-normal text-base">
        Overview of your sales performance and customer interactions.
      </p>

      <div className="py-10 grid grid-cols-1 md:grid-cols-2 mx-auto">
        <QuarterlySalesChart />
        <RegionDistributionChart/>
      </div>
      
      

      <CustomerOverview />
    </div>
  );
}
