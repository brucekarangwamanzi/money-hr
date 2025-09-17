import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import RoleBasedRoute from "../components/RoleBasedRoute";
import DashboardLayout from "../layouts/DashboardLayout";

// pages
import LoginPage from "../pages/LoginPage";
import UnauthorizedPage from "../pages/UnauthorizedPage";
import Overview from "../pages/dashboard/Overview";
import EmployeesPage from "../pages/hr/EmployeesPage";
import PayrollPage from "../pages/hr/PayrollPage";
import ApprovalsPage from "../pages/hr/ApprovalsPage";
import MyPayslipsPage from "../pages/employee/MyPayslipsPage";
import MySavingsPage from "../pages/employee/MySavingsPage";
import RequestAdvancePage from "../pages/employee/RequestAdvancePage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />

          <Route element={<RoleBasedRoute allowed={["HR"]} />}>
            <Route path="hr/employees" element={<EmployeesPage />} />
            <Route path="hr/payroll" element={<PayrollPage />} />
            <Route path="hr/approvals" element={<ApprovalsPage />} />
          </Route>

          <Route element={<RoleBasedRoute allowed={["EMPLOYEE", "Employee"]} />}>
            <Route path="employee/payslips" element={<MyPayslipsPage />} />
            <Route path="employee/savings" element={<MySavingsPage />} />
            <Route path="employee/advance" element={<RequestAdvancePage />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
