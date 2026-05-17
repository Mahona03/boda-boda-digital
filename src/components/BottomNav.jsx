import { NavLink } from "react-router-dom";
import { FiGrid, FiHome, FiMapPin } from "react-icons/fi";

const navItemClass = ({ isActive }) =>
  `flex flex-col items-center gap-1 text-xs font-medium ${
    isActive ? "text-amber-600" : "text-navy-800"
  }`;

export const BottomNav = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-sand-200 shadow-card md:hidden">
      <div className="max-w-md mx-auto px-6 py-3 flex items-center justify-between">
        <NavLink to="/" className={navItemClass}>
          <FiHome className="text-xl" />
          Home
        </NavLink>
        <NavLink to="/request" className={navItemClass}>
          <FiMapPin className="text-xl" />
          Request
        </NavLink>
        <NavLink to="/dashboard" className={navItemClass}>
          <FiGrid className="text-xl" />
          Dashboard
        </NavLink>
      </div>
    </nav>
  );
};
