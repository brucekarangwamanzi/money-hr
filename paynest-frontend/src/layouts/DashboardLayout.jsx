import Navbar from "../components/Navbar";
import Sidebar from "../components/sidebar";


export default function DashboardLayout() {
  const [isOpen, setIsOpen] = useState(true);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (!user || !user.role) return <Navigate to="/login" />;

  const menus = {
    hr: [
      { name: "Dashboard", path: "/dashboard" },
      { name: "Employees", path: "/hr/employees" },
      { name: "Payroll", path: "/hr/payroll" },
    ],
    employee: [
      { name: "Dashboard", path: "/dashboard" },
      { name: "My Profile", path: "/employee/profile" },
      { name: "My Savings", path: "/employee/savings" },
    ],
  };

  const userMenus = menus[user.role] || [];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`${
          isOpen ? "w-64" : "w-20"
        } bg-white shadow-lg transition-all duration-300`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h1
            className={`font-bold text-lg ${
              isOpen ? "block" : "hidden"
            } md:block`}
          >
            Paynest
          </h1>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-gray-600 hover:bg-gray-200 rounded"
          >
            {isOpen ? "«" : "»"}
          </button>
        </div>

        <nav className="mt-4 flex flex-col space-y-2">
          {userMenus.map((menu) => (
            <Link
              key={menu.path}
              to={menu.path}
              className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-md"
            >
              {menu.name}
            </Link>
          ))}

          <button
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("user");
              window.location.href = "/login";
            }}
            className="px-4 py-2 text-red-600 hover:bg-red-100 rounded-md mt-4"
          >
            Logout
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <Outlet />
      </div>
    </div>
  );
}

