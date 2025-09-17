import { useEffect, useState } from "react";
import api from "../../services/api";
import PayrollTable from "../../components/payroll/PayrollTable";
import PayrollForm from "../../components/payroll/PayrollForm";
import toast from "react-hot-toast";

export default function PayrollPage() {
  const [payrolls, setPayrolls] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPayrolls = async () => {
    try {
      const res = await api.get("/payroll");
      setPayrolls(res.data);
    } catch (err) {
      toast.error("Failed to load payrolls");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (formData) => {
    try {
      await api.post("/payroll", formData);
      toast.success("Payroll generated");
      fetchPayrolls();
    } catch (err) {
      toast.error("Error generating payroll");
    }
  };

  useEffect(() => {
    fetchPayrolls();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Payroll Management</h1>
      <PayrollForm onCreate={handleCreate} />
      {loading ? (
        <p>Loading...</p>
      ) : (
        <PayrollTable payrolls={payrolls} />
      )}
    </div>
  );
}
