import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">🚀 Assignment</h1>

      <div className="flex gap-6">
        <Link to="/" className="hover:text-blue-400">
          Login
        </Link>
        <Link to="/signup" className="hover:text-blue-400">
          Signup
        </Link>
        <Link to="/dashboard" className="hover:text-blue-400">
          Dashboard
        </Link>
      </div>
    </nav>
  );
}
