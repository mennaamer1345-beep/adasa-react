import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';

export default function Navbar({ onOpenSearch }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }) =>
    `px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
      isActive
        ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
        : 'text-neutral-300 hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-[#121212]/95 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* الشعار - يمين */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
            <svg className="w-6 h-6 text-[#121212]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="12" r="3" />
              <path d="M12 3l3 6M21 12l-6 3M12 21l-3-6M3 12l6-3" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold text-white leading-tight">عدسة</span>
            <span className="text-[11px] text-orange-400 font-medium">عالم التصوير الفوتوغرافي</span>
          </div>
        </Link>

        {/* روابط التنقل - وسط */}
        <nav className="hidden md:flex items-center gap-1 bg-[#1b1b1b] border border-white/10 rounded-full p-1.5">
          <NavLink to="/" end className={navLinkClass}>
            الرئيسية
          </NavLink>
          <NavLink to="/blog" className={navLinkClass}>
            المدونة
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            من نحن
          </NavLink>
        </nav>

        {/* البحث وزر ابدأ القراءة - يسار */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onOpenSearch}
            aria-label="بحث"
            className="w-10 h-10 rounded-full flex items-center justify-center text-neutral-300 hover:text-orange-400 hover:bg-white/5 transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            onClick={() => navigate('/blog')}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-6 py-2.5 rounded-full transition-all shadow-lg shadow-orange-500/25"
          >
            ابدأ القراءة
          </button>
        </div>

        {/* زر القائمة للموبايل */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenSearch}
            className="p-2 text-neutral-300 hover:text-orange-400"
            aria-label="بحث"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-neutral-300 hover:text-white"
            aria-label="القائمة"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* قائمة الموبايل المنسدلة */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#161616] border-b border-white/10 px-4 pt-3 pb-5 space-y-3">
          <div className="flex flex-col gap-2">
            <NavLink to="/" end onClick={() => setMobileMenuOpen(false)} className={navLinkClass}>
              الرئيسية
            </NavLink>
            <NavLink to="/blog" onClick={() => setMobileMenuOpen(false)} className={navLinkClass}>
              المدونة
            </NavLink>
            <NavLink to="/about" onClick={() => setMobileMenuOpen(false)} className={navLinkClass}>
              من نحن
            </NavLink>
          </div>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              navigate('/blog');
            }}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm py-3 rounded-full transition-colors"
          >
            ابدأ القراءة
          </button>
        </div>
      )}
    </header>
  );
}
