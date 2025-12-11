import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, BRAND_NAME } from '../constants';
import Button from './Button';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change (hash change)
  useEffect(() => {
    const closeMenu = () => setIsOpen(false);
    window.addEventListener('hashchange', closeMenu);
    return () => window.removeEventListener('hashchange', closeMenu);
  }, []);

  const isLight = scrolled || isOpen;

  // Safe navigation handler to prevent browser interference
  const handleNav = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setIsOpen(false);
    window.location.hash = path;
  };

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isLight ? 'bg-white/95 backdrop-blur-sm shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#/" onClick={handleNav('/')} className="flex items-baseline gap-2 group">
             <span className={`text-2xl font-bold tracking-tight transition-colors duration-300 ${isLight ? 'text-slate-900' : 'text-white'}`}>
               PETODA
             </span>
             <span className={`text-xs font-semibold tracking-widest uppercase transition-colors duration-300 ${isLight ? 'text-petoda-gold' : 'text-petoda-cream'}`}>
               Enterprise
             </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 items-center">
            {NAV_ITEMS.map((item) => (
              item.path !== '/booking' && (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  onClick={handleNav(item.path)}
                  className={`text-sm font-medium hover:text-petoda-gold transition-colors ${
                    isLight ? 'text-slate-700' : 'text-white'
                  }`}
                >
                  {item.label}
                </a>
              )
            ))}
            <Button to="/booking" variant={isLight ? 'primary' : 'white'} className="py-2 px-4 text-sm">
              Book Now
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
             <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md focus:outline-none ${
                isLight ? 'text-slate-800' : 'text-white'
              }`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-white shadow-lg transition-transform duration-300 ease-in-out origin-top ${
          isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'
        }`}
      >
        <div className="px-4 pt-2 pb-8 space-y-4 flex flex-col items-center">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.path}
              href={`#${item.path}`}
              onClick={handleNav(item.path)}
              className="text-slate-800 hover:text-petoda-gold font-medium text-lg py-2"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-4 w-full max-w-xs">
            <Button to="/booking" fullWidth onClick={() => setIsOpen(false)}>
              Book a Service
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;