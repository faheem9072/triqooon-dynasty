import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Shield, ChevronRight } from 'lucide-react';
import { useDynasty } from '../../context/DynastyContext';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { settings, isAdminLoggedIn } = useDynasty();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Founders', path: '/founders' },
    { label: 'Vision', path: '/vision' },
    { label: 'Ventures', path: '/ventures' },
    { label: 'Approach', path: '/approach' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-dynasty-950/85 backdrop-blur-xl border-b border-dynasty-border-subtle shadow-2xl py-3.5'
            : 'bg-transparent border-b border-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <Link to="/" className="group flex items-center space-x-3.5 focus:outline-none">
              <div className="w-10 h-10 rounded-sm bg-dynasty-900 border border-dynasty-gold/30 flex items-center justify-center p-1.5 transition-all duration-300 group-hover:border-dynasty-gold group-hover:shadow-[0_0_20px_rgba(197,168,128,0.25)]">
                <img
                  src="/assets/favicon.svg"
                  alt="Triaqoon Crest"
                  className="w-full h-full object-contain filter group-hover:brightness-110 transition-all"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-base sm:text-lg tracking-[0.25em] text-[#F5F5F7] group-hover:text-gold-gradient transition-all">
                  TRIAQOON
                </span>
                <span className="text-[9px] uppercase tracking-[0.4em] text-dynasty-gold/80 font-medium -mt-0.5">
                  DYNASTY
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative px-3.5 py-2 text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 ${
                      isActive
                        ? 'text-dynasty-gold-light'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-gradient-to-r from-transparent via-dynasty-gold to-transparent" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Action Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              <Link
                to="/contact"
                className="px-4 py-2 text-xs uppercase tracking-[0.18em] font-semibold text-dynasty-950 bg-gradient-to-r from-dynasty-gold-light via-dynasty-gold to-dynasty-gold-dark rounded-sm hover:brightness-110 transition-all shadow-[0_0_15px_rgba(197,168,128,0.2)]"
              >
                Connect
              </Link>
              
              <Link
                to="/admin"
                title="Management Console"
                className={`p-2 rounded-sm border transition-all ${
                  isAdminLoggedIn
                    ? 'border-dynasty-gold/40 text-dynasty-gold bg-dynasty-gold/10'
                    : 'border-zinc-800 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="flex items-center space-x-2 lg:hidden">
              <Link
                to="/admin"
                className="p-2 text-zinc-400 hover:text-dynasty-gold"
                title="Console"
              >
                <Shield className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-zinc-300 hover:text-white rounded-md border border-zinc-800 focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-black/90 backdrop-blur-2xl transition-all duration-300 lg:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col h-full pt-28 px-6 pb-8 justify-between">
          <div className="flex flex-col space-y-4">
            <div className="text-[10px] tracking-[0.3em] uppercase text-dynasty-gold/70 pb-2 border-b border-zinc-800/80">
              Navigation
            </div>
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center justify-between text-lg uppercase tracking-[0.15em] font-display py-2 transition-colors ${
                    isActive ? 'text-dynasty-gold font-semibold' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-40" />
                </Link>
              );
            })}
          </div>

          <div className="pt-6 border-t border-zinc-800/80 flex flex-col space-y-4">
            <Link
              to="/contact"
              className="w-full text-center py-3.5 text-xs uppercase tracking-[0.2em] font-semibold text-dynasty-950 bg-gradient-to-r from-dynasty-gold-light via-dynasty-gold to-dynasty-gold-dark rounded-sm shadow-lg"
            >
              Get In Touch
            </Link>
            <div className="text-center text-[10px] uppercase tracking-[0.25em] text-zinc-500">
              {settings.primaryStatement}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
