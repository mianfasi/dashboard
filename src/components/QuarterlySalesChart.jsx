"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import customers from "@/app/data/customer";

// Function to calculate quarterly sales per customer
const getQuarterlySalesData = () => {
  return customers.map((customer) => {
    const quarters = {
      Q1: customer.salesPerMonth.slice(0, 3).reduce((sum, m) => sum + m.sales, 0),
      Q2: customer.salesPerMonth.slice(3, 6).reduce((sum, m) => sum + m.sales, 0),
      Q3: customer.salesPerMonth.slice(6, 9).reduce((sum, m) => sum + m.sales, 0),
      Q4: customer.salesPerMonth.slice(9, 12).reduce((sum, m) => sum + m.sales, 0),
    };

    return {
      name: customer.name,
      ...quarters,
    };
  });
};

export default function QuarterlySalesChart() {
  const data = getQuarterlySalesData();

  return (
    <div className=" max-w-xl my-10 p-6 rounded-lg  border-[#CFDBE8] border">
      <h2 className="text-2xl font-bold mb-4 text-center">Quarterly Sales Overview</h2>

      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="Q1" stackId="a" fill="#60a5fa" />
          <Bar dataKey="Q2" stackId="a" fill="#34d399" />
          <Bar dataKey="Q3" stackId="a" fill="#fbbf24" />
          <Bar dataKey="Q4" stackId="a" fill="#f87171" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
