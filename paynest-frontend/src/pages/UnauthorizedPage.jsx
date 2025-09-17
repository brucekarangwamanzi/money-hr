export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded shadow text-center">
        <h1 className="text-3xl font-bold text-red-600 mb-2">403</h1>
        <p className="mb-4">You don’t have permission to access this page.</p>
        <a href="/login" className="text-blue-600 underline">Go to login</a>
      </div>
    </div>
  );
}
