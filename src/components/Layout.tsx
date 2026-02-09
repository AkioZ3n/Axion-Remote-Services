import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { Menu, X, Globe, Phone, Mail, Facebook, Twitter, Linkedin, Copy, Ruler, Sun, Moon } from 'lucide-react';
import { StickyCTA } from './StickyCTA';
import { useTheme } from '../context/ThemeContext';
import { AxionLogo } from './AxionLogo';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-50 w-full border-b transition-all duration-500 ${
        isScrolled 
          ? 'border-gray-100 bg-white/95 backdrop-blur-md py-3 shadow-sm dark:bg-navy/95 dark:border-white/5' 
          : 'border-transparent bg-transparent py-5 dark:border-transparent dark:bg-navy'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link to="/" className="group flex items-center gap-3 transition-opacity hover:opacity-80">
          <div className="flex h-10 w-auto items-center justify-center transition-transform duration-300 group-hover:scale-110">
            <AxionLogo className="h-full w-auto" />
          </div>
          <span className="text-lg font-bold tracking-tight text-navy dark:text-white">Axion Remote Services</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <NavLink 
            to="/" 
            className={({ isActive }) => `text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5 ${isActive ? 'text-primary' : 'text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary'}`}
          >
            Home
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => `text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5 ${isActive ? 'text-primary' : 'text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary'}`}
          >
            About Us
          </NavLink>
          <NavLink 
            to="/services" 
            className={({ isActive }) => `text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5 ${isActive ? 'text-primary' : 'text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary'}`}
          >
            Services
          </NavLink>
          <NavLink 
            to="/industries" 
            className={({ isActive }) => `text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5 ${isActive ? 'text-primary' : 'text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary'}`}
          >
            Industries
          </NavLink>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => `text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5 ${isActive ? 'text-primary' : 'text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary'}`}
          >
            Contact
          </NavLink>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-slate-500 transition-all hover:border-primary hover:text-primary dark:border-white/10 dark:text-slate-300 dark:hover:text-primary"
            aria-label="Toggle Dark Mode"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <Link 
            to="/contact" 
            className="group relative flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-navy shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(250,198,56,0.6)] overflow-hidden"
          >
            <span className="relative z-10">Request a Free Demo</span>
            {/* Beam/Sheen Effect */}
            <div className="absolute inset-0 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 transition-transform duration-700 ease-in-out group-hover:translate-x-[120%]"></div>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-4 md:hidden">
          <button 
            onClick={toggleTheme}
            className="p-2 text-navy transition-colors hover:text-primary dark:text-white"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button 
            className="p-2 text-navy transition-colors hover:text-primary dark:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-6 py-4 shadow-lg animate-in slide-in-from-top-2 duration-200 dark:bg-navy dark:border-white/10">
          <nav className="flex flex-col space-y-4">
            <NavLink to="/" onClick={() => setIsMenuOpen(false)} className="text-sm font-bold uppercase text-navy hover:text-primary transition-colors dark:text-white">Home</NavLink>
            <NavLink to="/about" onClick={() => setIsMenuOpen(false)} className="text-sm font-bold uppercase text-navy hover:text-primary transition-colors dark:text-white">About Us</NavLink>
            <NavLink to="/services" onClick={() => setIsMenuOpen(false)} className="text-sm font-bold uppercase text-navy hover:text-primary transition-colors dark:text-white">Services</NavLink>
            <NavLink to="/industries" onClick={() => setIsMenuOpen(false)} className="text-sm font-bold uppercase text-navy hover:text-primary transition-colors dark:text-white">Industries</NavLink>
            <NavLink to="/contact" onClick={() => setIsMenuOpen(false)} className="text-sm font-bold uppercase text-navy hover:text-primary transition-colors dark:text-white">Contact</NavLink>
            <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="flex w-full items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-bold text-navy hover:bg-primary/90">
              Request a Free Demo
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-navy pt-16 pb-8 text-white border-t border-white/5">
      <div className="container mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 mb-16">
          <div className="col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6 group w-fit">
              <div className="flex h-10 w-auto items-center justify-center transition-transform duration-300 group-hover:scale-110">
                 <AxionLogo className="h-full w-auto" />
              </div>
              <span className="text-xl font-bold text-white transition-opacity group-hover:opacity-80">Axion Remote Services</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Excellence in financial outsourcing, delivering precision accounting and data solutions for the global market. Delivering unparalleled accuracy and operational efficiency.
            </p>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-widest text-white mb-6">Services</h5>
            <ul className="space-y-3">
              <li><Link to="/services" className="inline-block text-sm text-gray-400 transition-all duration-300 hover:text-primary hover:translate-x-1">Engineering CAD</Link></li>
              <li><Link to="/services" className="inline-block text-sm text-gray-400 transition-all duration-300 hover:text-primary hover:translate-x-1">Technical Drafting</Link></li>
              <li><Link to="/services" className="inline-block text-sm text-gray-400 transition-all duration-300 hover:text-primary hover:translate-x-1">Data Management</Link></li>
              <li><Link to="/services" className="inline-block text-sm text-gray-400 transition-all duration-300 hover:text-primary hover:translate-x-1">Audit Solutions</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-widest text-white mb-6">Industries</h5>
            <ul className="space-y-3">
              <li><Link to="/industries" className="inline-block text-sm text-gray-400 transition-all duration-300 hover:text-primary hover:translate-x-1">Corporate Finance</Link></li>
              <li><Link to="/industries" className="inline-block text-sm text-gray-400 transition-all duration-300 hover:text-primary hover:translate-x-1">Engineering Firms</Link></li>
              <li><Link to="/industries" className="inline-block text-sm text-gray-400 transition-all duration-300 hover:text-primary hover:translate-x-1">Professional Services</Link></li>
              <li><Link to="/about" className="inline-block text-sm text-gray-400 transition-all duration-300 hover:text-primary hover:translate-x-1">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-widest text-white mb-6">Contact</h5>
            <ul className="space-y-3 mb-8">
              <li><Link to="/contact" className="inline-block text-sm text-gray-400 transition-all duration-300 hover:text-primary hover:translate-x-1">Support Center</Link></li>
              <li><Link to="/contact" className="inline-block text-sm text-gray-400 transition-all duration-300 hover:text-primary hover:translate-x-1">Global Offices</Link></li>
            </ul>
            <div className="flex gap-4">
              <Link to="/contact" className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-gray-400 transition-all duration-300 hover:bg-primary hover:text-navy hover:border-primary hover:-translate-y-1 hover:shadow-lg">
                <Mail size={18} />
              </Link>
              <Link to="/contact" className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-gray-400 transition-all duration-300 hover:bg-primary hover:text-navy hover:border-primary hover:-translate-y-1 hover:shadow-lg">
                <Globe size={18} />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">© 2026 Axion Remote Services. All rights reserved.</p>
          <div className="flex items-center gap-8">
            <Link to="/privacy" className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors">Terms</Link>
            <Link to="/cookies" className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col bg-background-light text-navy transition-colors duration-500 dark:bg-navy dark:text-white">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
};