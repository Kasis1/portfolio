

import React from 'react';
import { Menu, X, Terminal, Download } from 'lucide-react';
import { NavbarProps } from '../../types';

const Navbar: React.FC<NavbarProps> = ({ isMenuOpen, setIsMenuOpen, activeSection }) => {
  const navItems = ['home', 'about', 'experience', 'projects', 'contact'];

  return (
    <nav className="fixed w-full bg-white/80 backdrop-blur-lg z-50 shadow-sm">
      {/* ... (rest of the Navbar component logic) ... */}
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-2">
            <Terminal className="w-6 h-6 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">PORTFOLIO</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className={`px-4 py-2 rounded-lg transition ${
                  activeSection === item
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            ))}
            <button className="ml-4 px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Resume</span>
            </button>
          </div>

          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-6 py-4 space-y-2">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className="block px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;