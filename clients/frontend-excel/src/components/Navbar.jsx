import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const isLoggedIn = !!localStorage.getItem("token");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-[#f5f5dc] px-6 py-3 flex justify-between items-center shadow-md">
      {/* Logo / Title */}
      <Link to="/" className="text-2xl font-bold text-[#8b4513]">
        ExcelApp
      </Link>

      {/* Menu */}
      <div className="space-x-4">
        {!isLoggedIn && (
          <>
            <Link
              to="/login"
              className="bg-[#8b4513] text-white px-4 py-2 rounded hover:opacity-90 transition"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-white border border-[#8b4513] text-[#8b4513] px-4 py-2 rounded hover:bg-[#8b4513] hover:text-white transition"
            >
              Register
            </Link>
          </>
        )}

        {isLoggedIn && (
          <>
            <Link
              to="/"
              className="bg-white border border-[#8b4513] text-[#8b4513] px-4 py-2 rounded hover:bg-[#8b4513] hover:text-white transition"
            >
              Dashboard
            </Link>
            <button
              onClick={handleLogout}
              className="bg-[#8b4513] text-white px-4 py-2 rounded hover:opacity-90 transition"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
