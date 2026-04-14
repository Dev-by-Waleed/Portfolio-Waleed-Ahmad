import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on route change / resize
  useEffect(() => {
    const close = () => setMenuOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-surface/90 backdrop-blur-md border-b border-surface-3"
        : "bg-transparent"
        }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="font-sora font-bold text-lg tracking-tight group"
        >
          <span className="text-white">waleed</span>
          <span className="text-cyan-400">.</span>
          <span className="text-slate-400 group-hover:text-cyan-400 transition-colors duration-200">
            dev
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map(({ label, to }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg font-dm font-medium text-sm transition-all duration-200 ${isActive
                    ? "text-cyan-400 bg-cyan-500/10"
                    : "text-slate-400 hover:text-white hover:bg-surface-2"
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
          <li className="ml-4">
            <Link
              to="/contact"
              className="btn-primary text-sm py-2 px-4"
            >
              Request Resume
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                />
              </svg>
            </Link>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden w-8 h-8 flex flex-col justify-center items-center gap-1.5 group"
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 bg-white transition-all duration-300 ${menuOpen ? "w-5 rotate-45 translate-y-2" : "w-5"
              }`}
          />
          <span
            className={`block h-0.5 bg-white transition-all duration-300 ${menuOpen ? "w-0 opacity-0" : "w-4"
              }`}
          />
          <span
            className={`block h-0.5 bg-white transition-all duration-300 ${menuOpen ? "w-5 -rotate-45 -translate-y-2" : "w-5"
              }`}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
          } bg-surface-1 border-b border-surface-3`}
      >
        <ul className="flex flex-col px-6 py-4 gap-1">
          {navLinks.map(({ label, to }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === "/"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-lg font-dm text-sm transition-all duration-200 ${isActive
                    ? "text-cyan-400 bg-cyan-500/10"
                    : "text-slate-400 hover:text-white"
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
          <li className="pt-2">
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="btn-primary text-sm py-2.5 w-full justify-center"
            >
              Request Resume ↗
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
