export default function PayrollTable({ payrolls }) {
  return (
    <table className="w-full mt-4 border border-gray-200">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-2 text-left">Employee</th>
          <th className="p-2">Salary</th>
          <th className="p-2">Month</th>
          <th className="p-2">Status</th>
        </tr>
      </thead>
      <tbody>
        {payrolls.map((p) => (
          <tr key={p.id} className="border-t">
            <td className="p-2">{p.employeeName}</td>
            <td className="p-2">${p.amount}</td>
            <td className="p-2">{p.month}</td>
            <td className="p-2">{p.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
