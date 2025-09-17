import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <header className="h-14 bg-white shadow px-4 flex items-center justify-between">
      <h1 className="font-semibold">Paynest</h1>
      <div className="text-sm">
        <span className="mr-4">{user?.email} ({user?.role})</span>
        <button onClick={logout} className="px-3 py-1 bg-red-500 text-white rounded">
          Logout
        </button>
      </div>
    </header>
  );
}
