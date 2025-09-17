export default function StatCard({ label, value }) {
  return (
    <div className="bg-white p-6 rounded shadow">
      <p className="text-gray-500">{label}</p>
      <p className="text-3xl font-semibold mt-2">{value}</p>
    </div>
  );
}
