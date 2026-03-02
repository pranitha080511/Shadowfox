import { Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar({ isAuth }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white border-b border-gray-700">
      {/* Top bar */}
      <div className="flex justify-between items-center px-8 py-4">
        {/* Logo */}
        <h1 className="text-xl font-bold">
          DNP <span className="text-blue-400">Messenger</span>
        </h1>

        {/* DESKTOP NAVIGATION (SCROLL LINKS) */}
        <ul className="hidden md:flex gap-8 text-gray-300">
          <li>
            <a href="#home" className="hover:text-white transition">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-white transition">
              About
            </a>
          </li>
          <li>
            <a href="#features" className="hover:text-white transition">
              Features
            </a>
          </li>
          <li>
            <a href="#testimonials" className="hover:text-white transition">
              Testimonials
            </a>
          </li>
        </ul>

        {/* DESKTOP AUTH (ROUTE LINKS) */}
        <div className="hidden md:block">
          {!isAuth ? (
            <Link
              to="/login"
              className="bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded transition"
            >
              Login
            </Link>
          ) : (
            <Link
              to="/"
              className="text-red-400 hover:text-red-300 transition"
            >
              Logout
            </Link>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <ul className="md:hidden px-8 pb-4 space-y-4 bg-gray-900 border-t border-gray-700">
          <li>
            <a href="#home" onClick={() => setOpen(false)}>Home</a>
          </li>
          <li>
            <a href="#about" onClick={() => setOpen(false)}>About</a>
          </li>
          <li>
            <a href="#features" onClick={() => setOpen(false)}>Features</a>
          </li>
          <li>
            <a href="#testimonials" onClick={() => setOpen(false)}>
              Testimonials
            </a>
          </li>

          <hr className="border-gray-700" />

          <li>
            {!isAuth ? (
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="block bg-blue-500 text-center py-2 rounded"
              >
                Login
              </Link>
            ) : (
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="text-red-400"
              >
                Logout
              </Link>
            )}
          </li>
        </ul>
      )}
    </nav>
  );
}
