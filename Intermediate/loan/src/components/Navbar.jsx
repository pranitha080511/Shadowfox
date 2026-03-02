import { Link } from "react-router-dom";
import { FaUniversity } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-4 bg-black/20 backdrop-blur-md text-white">
      <div className="flex items-center gap-2 text-xl font-bold">
        <FaUniversity />
        LoanPredict AI
      </div>

      <div className="space-x-6">
        <Link to="/" className="hover:text-blue-400 transition">
          Home
        </Link>
        <Link to="/loan" className="hover:text-blue-400 transition">
          Apply
        </Link>
      </div>
    </nav>
  );
}
