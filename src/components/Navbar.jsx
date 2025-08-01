import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', to: '/' },
    { name: 'Portfolio', to: '/portfolio' },
    { name: 'Skills', to: '/skills' },
    { name: 'PixelStore', to: '/pixelstore' },
    { name: 'Contact', to: '/contact' },
  ];

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-black/90 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <Link to="/" className="group">
            <h1 className="text-3xl font-light tracking-widest text-white font-['Bebas_Neue']">
              <span className="text-red-500">RICH</span>PIXEL
            </h1>
          </Link>

          <nav className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                className={`relative text-white/80 hover:text-white transition-all duration-300 text-[15px] tracking-wider font-['Montserrat'] font-medium ${
                  location.pathname === link.to ? 'text-white' : ''
                }`}
              >
                {link.name}
                {location.pathname === link.to && (
                  <span className="absolute -bottom-2 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-500 to-transparent"></span>
                )}
              </Link>
            ))}
          </nav>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white/80 hover:text-white focus:outline-none transition duration-300"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="h-7 w-7" />
              ) : (
                <Menu className="h-7 w-7" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-lg px-5 pt-3 pb-8 border-t border-white/10">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                className={`px-5 py-3.5 rounded-lg transition-all duration-300 text-white/80 hover:text-white font-['Montserrat'] text-base ${
                  location.pathname === link.to ? 'text-white bg-white/5' : 'hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;