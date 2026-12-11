
"use client";

import { useEffect, useState } from "react";
import { getExpenses } from "@/lib/api";

type Entry = {
  _id: string;
  date: string;
  dailyTotal: number;
  items: {
    productName: string;
    quantity: number;
    unit: string;
    price: number;
    totalPrice: number;
  }[];
};

export default function ExpenseHistory() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getExpenses()
      .then(setEntries)
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section
      id="expenses"
      className="mt-8 rounded-2xl border border-orange-100 bg-white p-6 shadow-sm"
    >
      <h2 className="mb-5 text-xl font-bold text-gray-900">
        Expense History
      </h2>

      {loading ? (
        <p className="text-gray-500">Loading expenses...</p>
      ) : entries.length === 0 ? (
        <p className="text-gray-500">No expense records found.</p>
      ) : (
        <div className="space-y-5">
          {entries.map((entry) => (
            <div
              key={entry._id}
              className="rounded-xl border border-gray-200 p-4"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold text-gray-800">
                  📅 {entry.date}
                </h3>

                <p className="font-bold text-orange-600">
                  ৳ {entry.dailyTotal.toLocaleString("en-BD")}
                </p>
              </div>

              <div className="space-y-3">
                {entry.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-wrap justify-between gap-2 text-sm"
                  >
                    <p className="text-gray-700">
                      {item.productName} — {item.quantity} {item.unit}
                    </p>

                    <p className="font-medium text-gray-800">
                      ৳ {item.totalPrice.toLocaleString("en-BD")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}