import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import iconImage from '../assets/image/icon.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Set isScrolled to true when user scrolls down 1px
      setIsScrolled(window.scrollY > 1);
    };

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);
    
    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavClick = (section) => {
    // Close mobile menu if open
    setIsMenuOpen(false);
    
    // Scroll to the section
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleMenuClick = () => {
    // Close mobile menu
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-3' : 'py-4'}`}>
      {/* Liquid Glass Effect Container */}
      <div className={`relative mx-auto max-w-4xl transition-all duration-300 ${isScrolled ? 'rounded-xl mx-2 shadow-lg' : 'rounded-2xl mx-4 shadow-md'}`}>
        {/* Background layers for Liquid Glass effect */}
        <div className="absolute inset-0 rounded-[inherit] overflow-hidden">
          {/* Base glass layer */}
          <div className={`absolute inset-0 transition-all duration-300 ${isScrolled ? 'backdrop-blur-lg bg-white/70' : 'backdrop-blur-md bg-white/80'}`}></div>
          
          {/* Highlight layer for iOS-like effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent rounded-[inherit]"></div>
          
          {/* Bottom highlight for depth */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-white/50"></div>
          
          {/* Border effect for polished look */}
          <div className={`absolute inset-0 rounded-[inherit] transition-all duration-300 ${isScrolled ? 'border border-white/20' : 'border border-white/30'}`}></div>
        </div>
        
        {/* Content */}
        <div className="relative px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Left: Logo icon - Further increased size */}
            <div className="flex items-center">
              <div className={`flex items-center justify-center transition-all duration-300 ${isScrolled ? 'h-14 w-14' : 'h-16 w-16'}`}>
                <img 
                  src={iconImage} 
                  alt="Hydrant Logo" 
                  className="h-full w-full object-contain drop-shadow-sm"
                />
              </div>
            </div>
            
            {/* Center: Brand name - Now a link to home page */}
            <div className="flex items-center absolute left-1/2 transform -translate-x-1/2 whitespace-nowrap">
              <Link 
                to="/"
                className={`font-bold transition-all duration-300 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent ${isScrolled ? 'text-2xl' : 'text-3xl'}`} 
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
                onClick={handleMenuClick}
              >
                HYDRANT 2.O
              </Link>
            </div>
            
            {/* Right: 3 blue lines with white background */}
            <button 
              className="md:hidden focus:outline-none p-2 bg-white/20 rounded-full backdrop-blur-sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              <svg className={`transition-all duration-300 ${isScrolled ? 'w-9 h-9' : 'w-10 h-10'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  // Close icon (X) in blue
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" stroke="#3b82f6" />
                ) : (
                  // 3 blue lines (hamburger menu) 
                  <g stroke="#3b82f6" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 6h16" />
                    <path d="M4 12h16" />
                    <path d="M4 18h16" />
                  </g>
                )}
              </svg>
            </button>
          </div>
        </div>
        
        {/* Navigation for larger screens - centered below brand name */}
        <nav className="hidden md:flex justify-center py-3">
          <div className="flex space-x-8">
            <button 
              onClick={() => handleNavClick('features')} 
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group"
            >
              Features
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button 
              onClick={() => handleNavClick('about')} 
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group"
            >
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button 
              onClick={() => handleNavClick('process')} 
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group"
            >
              Process
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button 
              onClick={() => handleNavClick('loyalty')} 
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group"
            >
              Loyalty
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </button>
            <Link 
              to="/hydrant/career"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group"
              onClick={handleMenuClick}
            >
              Careers
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link 
              to="/hydrant/community"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group"
              onClick={handleMenuClick}
            >
              Community
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </div>
        </nav>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="relative md:hidden py-4 border-t border-white/20 mt-2 px-4">
            <nav className="flex flex-col space-y-4">
              <button 
                onClick={() => handleNavClick('features')} 
                className="text-gray-700 hover:text-blue-600 font-medium text-left py-2 px-4 rounded-lg hover:bg-white/10 transition-colors duration-200"
              >
                Features
              </button>
              <button 
                onClick={() => handleNavClick('about')} 
                className="text-gray-700 hover:text-blue-600 font-medium text-left py-2 px-4 rounded-lg hover:bg-white/10 transition-colors duration-200"
              >
                About
              </button>
              <button 
                onClick={() => handleNavClick('process')} 
                className="text-gray-700 hover:text-blue-600 font-medium text-left py-2 px-4 rounded-lg hover:bg-white/10 transition-colors duration-200"
              >
                Process
              </button>
              <button 
                onClick={() => handleNavClick('loyalty')} 
                className="text-gray-700 hover:text-blue-600 font-medium text-left py-2 px-4 rounded-lg hover:bg-white/10 transition-colors duration-200"
              >
                Loyalty
              </button>
              <Link 
                to="/hydrant/career"
                className="text-gray-700 hover:text-blue-600 font-medium text-left py-2 px-4 rounded-lg hover:bg-white/10 transition-colors duration-200"
                onClick={handleMenuClick}
              >
                Careers
              </Link>
              <Link 
                to="/hydrant/community"
                className="text-gray-700 hover:text-blue-600 font-medium text-left py-2 px-4 rounded-lg hover:bg-white/10 transition-colors duration-200"
                onClick={handleMenuClick}
              >
                Community
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;