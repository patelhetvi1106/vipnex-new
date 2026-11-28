"use client";

import { useEffect, useState } from "react";

type VipNumber = {
  id: number;
  number: string;
  price: number;
  category: string;
  status: "AVAILABLE" | "RESERVED" | "SOLD";
  featured: boolean;
};

const initialNumbers: VipNumber[] = [
  { id: 1, number: "99999 99999", price: 250000, category: "Diamond", status: "AVAILABLE", featured: true },
  { id: 2, number: "88888 88888", price: 180000, category: "Diamond", status: "AVAILABLE", featured: true },
  { id: 3, number: "77777 77777", price: 95000, category: "Gold", status: "SOLD", featured: false },
];

export default function AdminManager() {
  const [numbers, setNumbers] = useState<VipNumber[]>(initialNumbers);
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("vipnex_numbers");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setNumbers(parsed);
      }
    } catch {
      console.error("Could not load saved VIP numbers.");
    } finally {
      setStorageReady(true);
    }
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    localStorage.setItem("vipnex_numbers", JSON.stringify(numbers));
  }, [numbers, storageReady]);
  const [number, setNumber] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Premium");
  const [status, setStatus] = useState<VipNumber["status"]>("AVAILABLE");
  const [featured, setFeatured] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  function resetForm() {
    setNumber("");
    setPrice("");
    setCategory("Premium");
    setStatus("AVAILABLE");
    setFeatured(false);
    setEditingId(null);
  }

  function saveNumber(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const cleanNumber = number.trim();
    const numericPrice = Number(price);

    if (!/^[0-9+\s-]{6,20}$/.test(cleanNumber) || !Number.isFinite(numericPrice) || numericPrice <= 0) {
      setMessage("Please enter a valid mobile number and price.");
      return;
    }

    const duplicate = numbers.some(
      (item) =>
        item.number.replace(/\D/g, "") === cleanNumber.replace(/\D/g, "") &&
        item.id !== editingId
    );

    if (duplicate) {
      setMessage("This mobile number already exists.");
      return;
    }

    if (editingId !== null) {
      setNumbers((current) =>
        current.map((item) =>
          item.id === editingId
            ? { ...item, number: cleanNumber, price: numericPrice, category, status, featured }
            : item
        )
      );
      setMessage("VIP number updated successfully.");
    } else {
      setNumbers((current) => [
        ...current,
        {
          id: Date.now(),
          number: cleanNumber,
          price: numericPrice,
          category,
          status,
          featured,
        },
      ]);
      setMessage("VIP number added successfully.");
    }

    resetForm();
  }

  function editNumber(item: VipNumber) {
    setEditingId(item.id);
    setNumber(item.number);
    setPrice(String(item.price));
    setCategory(item.category);
    setStatus(item.status);
    setFeatured(item.featured);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function deleteNumber(id: number) {
    if (!window.confirm("Delete this VIP number?")) return;
    setNumbers((current) => current.filter((item) => item.id !== id));
    if (editingId === id) resetForm();
    setMessage("VIP number deleted.");
  }

  const money = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <section className="mt-10 space-y-8">
      <div className="rounded-2xl bg-white p-6 text-[#06142D] shadow-xl">
        <h2 className="mb-6 text-2xl font-bold text-[#0B1F45]">
          {editingId ? "Edit VIP Number" : "Add New VIP Number"}
        </h2>

        <form onSubmit={saveNumber} className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold">Mobile Number</label>
            <input
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder="Example: 99999 12345"
              className="w-full rounded-lg border border-gray-300 p-3"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">Price (₹)</label>
            <input
              type="number"
              min="1"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter price"
              className="w-full rounded-lg border border-gray-300 p-3"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3"
            >
              <option>Diamond</option>
              <option>Gold</option>
              <option>Premium</option>
              <option>Silver</option>
              <option>Fancy</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as VipNumber["status"])}
              className="w-full rounded-lg border border-gray-300 p-3"
            >
              <option value="AVAILABLE">Available</option>
              <option value="RESERVED">Reserved</option>
              <option value="SOLD">Sold</option>
            </select>
          </div>

          <label className="flex items-center gap-3 font-medium md:col-span-2">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="h-4 w-4"
            />
            Show as Featured Number
          </label>

          <div className="flex flex-wrap gap-3 md:col-span-2">
            <button
              type="submit"
              className="rounded-lg bg-[#0B1F45] px-7 py-3 font-semibold text-white hover:bg-[#D4AF37]"
            >
              {editingId ? "Update Number" : "Add Number"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-gray-300 px-6 py-3 font-semibold"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {message && (
          <p className="mt-5 rounded-lg bg-blue-50 p-3 text-sm font-medium text-blue-800">
            {message}
          </p>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl bg-white text-[#06142D] shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 p-6">
          <h2 className="text-2xl font-bold">VIP Number Collection</h2>
          <span className="rounded-full bg-[#D4AF37]/20 px-4 py-2 font-bold">
            {numbers.length} Numbers
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#0B1F45] text-white">
              <tr>
                <th className="p-4">Number</th>
                <th className="p-4">Price</th>
                <th className="p-4">Category</th>
                <th className="p-4">Status</th>
                <th className="p-4">Featured</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {numbers.map((item) => (
                <tr key={item.id} className="border-b border-gray-100">
                  <td className="whitespace-nowrap p-4 font-bold">{item.number}</td>
                  <td className="whitespace-nowrap p-4">{money(item.price)}</td>
                  <td className="p-4">{item.category}</td>
                  <td className="p-4">
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold">
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4">{item.featured ? "Yes" : "No"}</td>
                  <td className="whitespace-nowrap p-4">
                    <button onClick={() => editNumber(item)} className="mr-3 font-semibold text-blue-700">
                      Edit
                    </button>
                    <button onClick={() => deleteNumber(item.id)} className="font-semibold text-red-600">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {numbers.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-500">
                    No VIP numbers added yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-sm text-amber-200">
        Demo mode: changes are temporary and reset when the page reloads. Database saving will be connected later.
      </p>
    </section>
  );
}
