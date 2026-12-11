
"use client";

import { useState } from "react";
import { addExpense } from "@/lib/api";

type Item = {
  productName: string;
  quantity: string;
  unit: string;
  price: string;
};

export default function ExpenseForm() {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [items, setItems] = useState<Item[]>([
    { productName: "", quantity: "", unit: "kg", price: "" },
  ]);
  const [loading, setLoading] = useState(false);

  const total = items.reduce(
    (sum, item) => sum + Number(item.quantity) * Number(item.price),
    0
  );

  const addItem = () => {
    setItems([...items, { productName: "", quantity: "", unit: "kg", price: "" }]);
  };

  const updateItem = (index: number, field: keyof Item, value: string) => {
    setItems(items.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    ));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addExpense({
        date,
        items: items.map((item) => ({
          ...item,
          quantity: Number(item.quantity),
          price: Number(item.price),
        })),
      });

      alert("Bazar hisab saved!");
      setItems([{ productName: "", quantity: "", unit: "kg", price: "" }]);
    } catch {
      alert("Failed to save expense!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm shadow-orange-100/60"
    >
      <div className="flex items-center gap-4 border-b border-orange-100 bg-gradient-to-r from-orange-50 to-white px-6 py-5 sm:px-8">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500 text-2xl shadow-md shadow-orange-200">
          🧺
        </div>
        <div>
          <h2 className="text-xl font-bold tracking-tight text-gray-900">
            Add Daily Bazar
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Record today&apos;s groceries and keep your family budget on track.
          </p>
        </div>
      </div>

      <div className="space-y-7 p-5 sm:p-8">
        <div className="max-w-sm">
          <label
            htmlFor="bazar-date"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Bazar date
          </label>
          <input
            id="bazar-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-800 shadow-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
          />
        </div>

        <section aria-labelledby="products-heading">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h3 id="products-heading" className="font-bold text-gray-900">
                Items
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Add each product with its quantity and price.
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
              {items.length} {items.length === 1 ? "item" : "items"}
            </span>
          </div>

          <div className="space-y-3">
            {items.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-gray-200 bg-gray-50/70 p-4 sm:p-5"
              >
                <div className="mb-4 flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-xs font-bold text-orange-600 shadow-sm ring-1 ring-gray-200">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-semibold text-gray-700">
                    Product details
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-6 lg:grid-cols-12">
                  <div className="col-span-2 sm:col-span-6 lg:col-span-5">
                    <label
                      htmlFor={`product-name-${index}`}
                      className="mb-1.5 block text-xs font-medium text-gray-600"
                    >
                      Product name
                    </label>
                    <input
                      id={`product-name-${index}`}
                      placeholder="e.g. Rice"
                      value={item.productName}
                      onChange={(e) =>
                        updateItem(index, "productName", e.target.value)
                      }
                      required
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                    />
                  </div>

                  <div className="col-span-1 sm:col-span-2 lg:col-span-2">
                    <label
                      htmlFor={`quantity-${index}`}
                      className="mb-1.5 block text-xs font-medium text-gray-600"
                    >
                      Quantity
                    </label>
                    <input
                      id={`quantity-${index}`}
                      type="number"
                      min="0.01"
                      step="any"
                      placeholder="0"
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(index, "quantity", e.target.value)
                      }
                      required
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                    />
                  </div>

                  <div className="col-span-1 sm:col-span-2 lg:col-span-2">
                    <label
                      htmlFor={`unit-${index}`}
                      className="mb-1.5 block text-xs font-medium text-gray-600"
                    >
                      Unit
                    </label>
                    <select
                      id={`unit-${index}`}
                      value={item.unit}
                      onChange={(e) =>
                        updateItem(index, "unit", e.target.value)
                      }
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-sm text-gray-800 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                    >
                      <option value="kg">KG</option>
                      <option value="gram">Gram</option>
                      <option value="liter">Liter</option>
                      <option value="pcs">Piece</option>
                      <option value="dozen">Dozen</option>
                    </select>
                  </div>

                  <div className="col-span-2 sm:col-span-2 lg:col-span-3">
                    <label
                      htmlFor={`price-${index}`}
                      className="mb-1.5 block text-xs font-medium text-gray-600"
                    >
                      Price (৳)
                    </label>
                    <input
                      id={`price-${index}`}
                      type="number"
                      min="0"
                      step="any"
                      placeholder="0.00"
                      value={item.price}
                      onChange={(e) =>
                        updateItem(index, "price", e.target.value)
                      }
                      required
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addItem}
            className="mt-4 inline-flex items-center gap-2 rounded-xl border border-dashed border-orange-300 px-4 py-2.5 text-sm font-semibold text-orange-700 transition hover:border-orange-400 hover:bg-orange-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-100"
          >
            <span aria-hidden="true" className="text-lg leading-none">+</span>
            Add another product
          </button>
        </section>

        <div className="flex flex-col gap-4 rounded-2xl bg-orange-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="text-sm font-semibold text-gray-700">Daily total</p>
            <p className="mt-1 text-xs text-gray-500">
              Combined cost of {items.length === 1 ? "this item" : "all items"}
            </p>
          </div>
          <p className="text-3xl font-extrabold tracking-tight text-orange-600">
            ৳ {total.toLocaleString("en-BD")}
          </p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-orange-500 px-5 py-3.5 font-semibold text-white shadow-md shadow-orange-200 transition hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Saving..." : "Save Bazar Hisab"}
        </button>
      </div>
    </form>
  );
}
