import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-50 via-white to-indigo-100">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 shadow-sm bg-white">
        <h1 className="text-2xl font-bold text-indigo-600">Paynest</h1>
        <div className="space-x-6">
          <Link to="/" className="text-gray-600 hover:text-indigo-600">Home</Link>
          <Link to="/features" className="text-gray-600 hover:text-indigo-600">Features</Link>
          <Link to="/pricing" className="text-gray-600 hover:text-indigo-600">Pricing</Link>
          <Link to="/login" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">Login</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="flex-1 flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-5xl font-extrabold text-gray-800 leading-snug">
          AI-Powered <span className="text-indigo-600">Payroll</span> & <br />
          Smart HR Management
        </h2>
        <p className="mt-6 text-lg text-gray-600 max-w-2xl">
          Automate payroll, manage employees, and ensure compliance with Rwandan tax & social security rules – all in one platform.
        </p>
        <div className="mt-8 flex gap-4">
          <Link to="/register" className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700">
            Get Started
          </Link>
          <Link to="/login" className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:border-indigo-600 hover:text-indigo-600">
            Sign In
          </Link>
        </div>
      </header>

      {/* Features */}
      <section className="py-20 bg-white text-center">
        <h3 className="text-3xl font-bold text-gray-800 mb-6">Why Paynest?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8">
          <div className="p-6 shadow rounded-lg hover:shadow-lg">
            <h4 className="text-xl font-semibold text-indigo-600">Payroll Automation</h4>
            <p className="mt-3 text-gray-600">Auto-generate payslips, calculate taxes, and pay staff on time.</p>
          </div>
          <div className="p-6 shadow rounded-lg hover:shadow-lg">
            <h4 className="text-xl font-semibold text-indigo-600">Smart HR</h4>
            <p className="mt-3 text-gray-600">Manage employee records, roles, savings, and salary advances easily.</p>
          </div>
          <div className="p-6 shadow rounded-lg hover:shadow-lg">
            <h4 className="text-xl font-semibold text-indigo-600">AI Insights</h4>
            <p className="mt-3 text-gray-600">Get financial health insights & payroll analytics powered by AI.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-indigo-600 text-white py-6 text-center">
        <p>&copy; {new Date().getFullYear()} Paynest. All rights reserved.</p>
      </footer>
    </div>
  );
}
