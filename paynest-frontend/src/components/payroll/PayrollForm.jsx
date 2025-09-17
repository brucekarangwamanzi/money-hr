import { useState } from "react";

export default function PayrollForm({ onCreate }) {
  const [form, setForm] = useState({ employeeId: "", amount: "", month: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate(form);
    setForm({ employeeId: "", amount: "", month: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-4 mb-6 bg-white p-4 shadow rounded"
    >
      <input
        type="text"
        placeholder="Employee ID"
        className="border p-2 rounded"
        value={form.employeeId}
        onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
      />
      <input
        type="number"
        placeholder="Amount"
        className="border p-2 rounded"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />
      <input
        type="text"
        placeholder="Month (e.g. Jan-2025)"
        className="border p-2 rounded"
        value={form.month}
        onChange={(e) => setForm({ ...form, month: e.target.value })}
      />
      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Generate
      </button>
    </form>
  );
}
