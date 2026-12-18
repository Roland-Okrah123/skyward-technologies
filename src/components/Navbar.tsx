import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import logo from "../assets/logo.png";

function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Products", path: "/products" },
    { name: "Projects", path: "/projects" },
    { name: "Solutions", path: "/solutions" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-5 md:px-6 py-3 md:py-4 flex items-center justify-between gap-5">
        <NavLink to="/" className="flex items-center gap-3 shrink-0" aria-label="Skyward Technologies home">
          <img
            src={logo}
            alt="Skyward Technologies Logo"
            className="h-16 w-16 md:h-20 md:w-20 object-contain"
          />
          <div className="leading-tight">
            <p className="text-2xl md:text-3xl font-bold tracking-tight text-blue-700">Skyward</p>
            <p className="text-sm md:text-base text-gray-600">Technologies</p>
          </div>
        </NavLink>

        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-base font-medium transition-colors duration-200 ${isActive ? "text-blue-700" : "text-gray-600 hover:text-blue-600"}`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <NavLink
            to="/contact"
            className="flex items-center gap-2 bg-blue-700 text-white px-5 py-3 rounded-lg text-base font-semibold hover:bg-blue-800 transition shrink-0"
          >
            Get Started <ArrowRight size={18} />
          </NavLink>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          className="lg:hidden text-blue-700 p-2"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t px-6 py-6 space-y-5 shadow-md">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block text-base font-medium ${isActive ? "text-blue-700" : "text-gray-600"}`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <NavLink
            to="/contact"
            onClick={() => setOpen(false)}
            className="block text-center bg-blue-700 text-white py-3 rounded-lg font-semibold"
          >
            Get Started
          </NavLink>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
