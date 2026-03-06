import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Landmark, Menu, X } from 'lucide-react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/notices', label: 'Public Register' },
    { to: '/about', label: 'Initiative' },
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-slate-100">
      <nav className="container-page px-4 md:px-8 py-4 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 group shrink-0"
          onClick={() => setIsOpen(false)}
        >
          <div className="h-10 w-10 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-lg group-hover:bg-indigo-600 transition-colors duration-500">
            <Landmark size={20} />
          </div>
          <div>
            <div className="text-sm font-black text-slate-900 tracking-tight uppercase">Civic Marriage</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hidden sm:block">Digital Transparency Portal</div>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${isActive
                  ? 'bg-slate-100 text-slate-900 shadow-inner'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-6 space-y-4 animate-fade-in shadow-xl">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-4 rounded-2xl text-sm font-bold uppercase tracking-widest transition-all ${isActive
                  ? 'bg-slate-100 text-slate-900'
                  : 'text-slate-500 hover:bg-slate-50'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;

