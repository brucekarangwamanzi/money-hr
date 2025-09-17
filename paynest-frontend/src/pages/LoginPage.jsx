import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");

      login(data.token);
      toast.success("Welcome back!");

      if (data.user?.role === "HR") navigate("/dashboard/hr/employees");
      else navigate("/dashboard/employee/payslips");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">
      <form onSubmit={onSubmit} className="bg-white w-96 p-8 rounded-xl shadow">
        <h1 className="text-2xl font-semibold mb-6 text-center">Paynest Login</h1>
        <label className="block text-sm mb-1">Email</label>
        <input
          className="w-full border rounded px-3 py-2 mb-4"
          type="email"
          value={email}
          onChange={e=>setEmail(e.target.value)}
          placeholder="you@university.edu"
          required
        />
        <label className="block text-sm mb-1">Password</label>
        <input
          className="w-full border rounded px-3 py-2 mb-6"
          type="password"
          value={password}
          onChange={e=>setPassword(e.target.value)}
          placeholder="********"
          required
        />
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded">
          Sign in
        </button>
      </form>
    </div>
  );
}
