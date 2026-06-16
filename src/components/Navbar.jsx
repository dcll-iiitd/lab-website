import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
        <div className="logo flex items-center min-w-0">
          <Link to="/" className="block">
            <img
              className="w-40 sm:w-40 md:w-64 h-auto object-contain transition-all duration-300"
              alt="DCLL IIITD"
              src="/images/logo/dcll-logo.svg"
            />
          </Link>
        </div>

        <div className="hidden md:flex gap-8 font-medium text-xs uppercase tracking-widest flex-shrink-0">
          <Link to="/research" className="hover:text-purple-600 transition">
            Research
          </Link>
          <Link to="/projects" className="hover:text-purple-600 transition">
            Projects
          </Link>
          <Link to="/publications" className="hover:text-purple-600 transition">
            Publications
          </Link>
          <Link to="/team" className="hover:text-purple-600 transition">
            Team
          </Link>
          <a href="#contact" className="hover:text-purple-600 transition">
            Contact
          </a>
        </div>

        <button
          id="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 text-slate-900 focus:outline-none flex-shrink-0 rounded-md hover:bg-slate-100 transition"
        >
          {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 absolute w-full left-0 top-20 shadow-lg">
          <div className="flex flex-col p-6 space-y-6 font-medium text-sm uppercase tracking-widest text-center">
            <Link
              to="/"
              className="text-purple-600 font-bold transition py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/research"
              className="hover:text-purple-600 transition py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Research
            </Link>
            <Link
              to="/projects"
              className="hover:text-purple-600 transition py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Projects
            </Link>
            <Link
              to="/publications"
              className="hover:text-purple-600 transition py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Publications
            </Link>
            <Link
              to="/team"
              className="hover:text-purple-600 transition py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Team
            </Link>
            <a
              href="#contact"
              className="hover:text-purple-600 transition py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
