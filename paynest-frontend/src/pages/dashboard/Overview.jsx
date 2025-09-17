import StatCard from "./widgets/StatCard";

export default function Overview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <StatCard label="Employees" value="—" />
      <StatCard label="Monthly Payroll" value="—" />
      <StatCard label="Pending Advances" value="—" />
    </div>
  );
}
