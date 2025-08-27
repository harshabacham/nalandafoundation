import React, { useState } from 'react';

const NALANDA_LOGO_BASE64 = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjUwIiB2aWV3Qm94PSIwIDAgMjAwIDUwIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJncmFkMSIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMCUiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojQTk0NDJBO3N0b3Atb3BhY2l0eToxIiAvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNENEEyNzY7c3RvcC1b3BhY2l0eToxIiAvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICA8L2RlZnM+CiAgPHJlY3QgeD0iMTAiIHk9IjEwIiB3aWR0aD0iMzAiIGhlaWdodD0iMzAiIHJ4PSI1IiBmaWxsPSJ1cmwoI2dyYWQxKSIvPgogIDx0ZXh0IHg9IjUwIiB5PSIzNSIgZm9udC1mYW1pbHk9IkludGVyLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI0IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzVGMkMxQSI+CiAgICBOYWxhbmRhCiAgPC90ZXh0Pgo8L3N2Zz4=';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '#about', label: 'About Us' },
    { href: '#programs', label: 'Our Programs' },
    { href: '#impact', label: 'Our Impact' },
    { href: '#get-involved', label: 'Get Involved' },
  ];

  return (
    <>
      <header className="bg-nalanda-cream/80 backdrop-blur-sm fixed top-0 z-50 w-full">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="flex items-center">
            <img src="https://i.ibb.co/vCfFrNZ0/download-3.png" alt="Nalanda Foundation Logo" className="h-16 w-auto" />
          </a>
          <div>
  <h1 className="text-3xl md:text-4xl font-bold font-Merriweather text-nalanda-red">
    Nalanda Foundation
  </h1>
</div>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Open navigation menu" aria-expanded={isMenuOpen} className="z-50">
            <svg className="w-8 h-8 text-nalanda-brown" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </header>

      {/* Full-screen Mobile Navigation */}
      <div className={`fixed inset-0 bg-nalanda-cream z-40 transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out`}>
        <nav className="flex flex-col items-center justify-center h-full space-y-8 pt-20">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-nalanda-brown hover:text-nalanda-red text-3xl font-serif">
              {link.label}
            </a>
          ))}
          <a href="#donate" onClick={() => setIsMenuOpen(false)} className="bg-nalanda-red text-white font-bold py-3 px-10 rounded-full hover:bg-nalanda-brown transition-colors duration-300 mt-4 text-xl">
            Donate Now
          </a>
        </nav>
      </div>
    </>
  );
};

export default Header;