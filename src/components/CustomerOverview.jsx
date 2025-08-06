"use client";

import customers from "@/app/data/customer";

export default function CustomerOverview() {
  return (
    <div className="flex justify-center items-center min-h-screen p-6">
      <div className="w-full max-w-5xl">
        <h2 className="text-2xl font-bold mb-6 text-center">Customer Overview</h2>

        <div className="overflow-x-auto rounded-md">
          <table className="min-w-full  border border-[#4D7399] rounded-full">
            <thead className="">
              <tr>
                <th className="px-4 py-3 text-center border">Name</th>
                <th className="px-4 py-3 text-center border">Contact</th>
                <th className="px-4 py-3 text-center border">Last Interaction</th>
                <th className="px-4 py-3 text-center border">Status</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer, idx) => {
                const isActive = customer.status === "active";
                return (
                  <tr
                    key={idx}
                    className={`text-center ${
                      isActive ? "bg-green-50" : "bg-red-50"
                    } border-t`}
                  >
                    <td className="px-4 py-3 border">{customer.name}</td>
                    <td className="px-4 py-3 border">{customer.contact}</td>
                    <td className="px-4 py-3 border">{customer.lastInteraction}</td>
                    <td className="px-4 py-3 border capitalize font-semibold">
                      <span
                        className="font-medium text-base text-black round-lg bg-[#E8EDF2] "
                      >
                        {customer.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
