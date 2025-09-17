import { useEffect, useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";

export default function MyPayslipsPage() {
  const [payslips, setPayslips] = useState([]);

  const fetchPayslips = async () => {
    try {
      const res = await api.get("/payroll/mine"); // assuming backend supports this
      setPayslips(res.data);
    } catch (err) {
      toast.error("Failed to load payslips");
    }
  };

  const handleDownload = async (id) => {
    try {
      const res = await api.get(`/payroll/${id}/payslip`, {
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `payslip-${id}.pdf`);
      document.body.appendChild(link);
      link.click();
    } catch (err) {
      toast.error("Download failed");
    }
  };

  useEffect(() => {
    fetchPayslips();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">My Payslips</h1>
      <ul>
        {payslips.map((p) => (
          <li
            key={p.id}
            className="flex justify-between items-center p-3 border mb-2"
          >
            <span>{p.month} — ${p.amount}</span>
            <button
              onClick={() => handleDownload(p.id)}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Download
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
