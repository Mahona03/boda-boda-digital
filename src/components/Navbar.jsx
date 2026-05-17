import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMapPin, FiMenu, FiX } from "react-icons/fi";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 bg-gray-900 text-white shadow-md z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <FiMapPin className="text-2xl" />
            <span>BodaBoda Digital</span>
          </Link>

          <div className="hidden md:flex gap-8">
            <Link
              to="/"
              className={`pb-2 font-medium transition ${
                isActive("/") ? "border-b-2 border-amber-500" : "hover:text-amber-500"
              }`}
            >
              Home
            </Link>
            <Link
              to="/request"
              className={`pb-2 font-medium transition ${
                isActive("/request")
                  ? "border-b-2 border-amber-500"
                  : "hover:text-amber-500"
              }`}
            >
              Request Ride
            </Link>
            <Link
              to="/dashboard"
              className={`pb-2 font-medium transition ${
                isActive("/dashboard")
                  ? "border-b-2 border-amber-500"
                  : "hover:text-amber-500"
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/profile"
              className={`pb-2 font-medium transition ${
                isActive("/profile")
                  ? "border-b-2 border-amber-500"
                  : "hover:text-amber-500"
              }`}
            >
              Profile
            </Link>
          </div>

          <button
            className="md:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation"
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              to="/"
              className="block px-4 py-2 hover:bg-white/10 rounded"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/request"
              className="block px-4 py-2 hover:bg-white/10 rounded"
              onClick={() => setIsOpen(false)}
            >
              Request Ride
            </Link>
            <Link
              to="/dashboard"
              className="block px-4 py-2 hover:bg-white/10 rounded"
              onClick={() => setIsOpen(false)}
            >
              Dashboard
            </Link>
            <Link
              to="/profile"
              className="block px-4 py-2 hover:bg-white/10 rounded"
              onClick={() => setIsOpen(false)}
            >
              Profile
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};
