import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const { user } = useAuth();

  return (
    <aside className="w-64 bg-white shadow h-[calc(100vh-56px)] p-4">
      <nav className="space-y-2">
        <NavLink to="/dashboard" className="block px-2 py-2 rounded hover:bg-gray-100">
          Overview
        </NavLink>

        {user?.role === "HR" && (
          <>
            <NavLink to="/dashboard/hr/employees" className="block px-2 py-2 rounded hover:bg-gray-100">Employees</NavLink>
            <NavLink to="/dashboard/hr/payroll" className="block px-2 py-2 rounded hover:bg-gray-100">Payroll</NavLink>
            <NavLink to="/dashboard/hr/approvals" className="block px-2 py-2 rounded hover:bg-gray-100">Approvals</NavLink>
          </>
        )}

        {user?.role === "Employee" && (
          <>
            <NavLink to="/dashboard/employee/payslips" className="block px-2 py-2 rounded hover:bg-gray-100">My Payslips</NavLink>
            <NavLink to="/dashboard/employee/savings" className="block px-2 py-2 rounded hover:bg-gray-100">My Savings</NavLink>
            <NavLink to="/dashboard/employee/advance" className="block px-2 py-2 rounded hover:bg-gray-100">Request Advance</NavLink>
          </>
        )}
      </nav>
    </aside>
  );
}
