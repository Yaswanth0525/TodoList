import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="bg-[#0b0c0e] px-8 py-5 flex justify-between items-center shadow-md rounded-b-xl border-b border-[#1a1a1a] relative">
        {/* Left: Logo + Title */}
        <div className="text-white font-bold text-xl flex items-center space-x-3">
          <img
            src="https://static.vecteezy.com/system/resources/previews/010/063/519/original/todo-list-icon-notepad-with-completed-todo-list-3d-render-png.png"
            alt="TODO Logo"
            className="h-16 w-16 object-contain"
          />
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8 font-semibold text- text-gray-300">
          <Link to="/" className="hover:text-white transition">Home</Link>
          <Link to="/login" className="hover:text-white transition">Login</Link>
          <Link to="/register" className="hover:text-white transition">Register</Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-300 hover:text-white focus:outline-none"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-[#121317] border-t border-gray-800 z-50 flex flex-col items-start px-8 py-4 md:hidden text-gray-300 space-y-4 text-lg font-semibold">
            <Link to="/" className="hover:text-white" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/login" className="hover:text-white" onClick={() => setIsOpen(false)}>Login</Link>
            <Link to="/register" className="hover:text-white" onClick={() => setIsOpen(false)}>Register</Link>
          </div>
        )}
      </nav>

      {/* Glowing Line */}
      <div className="h-1 bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 shadow-lg rounded-b-full"></div>
    </>
  );
}

export default Navbar;
