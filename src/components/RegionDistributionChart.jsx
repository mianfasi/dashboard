"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import customers from "@/app/data/customer";

// Calculate count of customers per region
const getRegionDistributionData = () => {
  const regionCount = {};

  customers.forEach((customer) => {
    regionCount[customer.region] = (regionCount[customer.region] || 0) + 1;
  });

  return Object.keys(regionCount).map((region) => ({
    region,
    count: regionCount[region],
  }));
};

export default function RegionDistributionChart() {
  const data = getRegionDistributionData();

  return (
    <div className="max-w-xl my-10 p-6 rounded-lg  border-[#CFDBE8] border">
      <h2 className="text-2xl font-bold mb-4 text-center">Customer Distribution by Region</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          layout="vertical"
          data={data}
          margin={{ top: 10, right: 30, left: 50, bottom: 10 }}
        >
          <XAxis type="number" />
          <YAxis type="category" dataKey="region" />
          <Tooltip />
          <Bar dataKey="count" fill="#ccc" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
