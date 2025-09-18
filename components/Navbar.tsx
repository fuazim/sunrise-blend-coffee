'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  return (
    <nav className="absolute top-0 left-0 right-0 z-[60] bg-transparent font-literata">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-start py-[46px]">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-start">
              <Image
                src="/image/sunrise-blend-logo.svg"
                alt="Sunrise Blend Logo"
                width={70}
                height={58}
                className="h-10 w-auto"
              />
            </Link>
          </div>

          {/* Navigation Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-start space-x-8">
              <Link
                href="/"
                className="text-gray-700 hover:text-[#A1D8E9] px-3 pb-2 text-sm font-medium transition-colors duration-200"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-gray-700 hover:text-[#A1D8E9] px-3 pb-2 text-sm font-medium transition-colors duration-200"
              >
                About Us
              </Link>
              <Link
                href="/coffee"
                className="text-gray-700 hover:text-[#A1D8E9] px-3 pb-2 text-sm font-medium transition-colors duration-200"
              >
                Our Coffee
              </Link>
              <Link
                href="/shop"
                className="text-gray-700 hover:text-[#A1D8E9] px-3 pb-2 text-sm font-medium transition-colors duration-200"
              >
                Shop
              </Link>
              <Link
                href="/testimonials"
                className="text-gray-700 hover:text-[#A1D8E9] px-3 pb-2 text-sm font-medium transition-colors duration-200"
              >
                Testimonials
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-[#A1D8E9] px-3 pb-2 text-sm font-medium transition-colors duration-200"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden relative z-50">
            <button
              type="button"
              onClick={toggleMobileMenu}
              className="text-gray-700 hover:text-[#A1D8E9] focus:outline-none focus:text-[#A1D8E9] transition-colors duration-200"
              aria-controls="mobile-menu"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="sr-only">
                {isMobileMenuOpen ? 'Close main menu' : 'Open main menu'}
              </span>
              <svg
                className="h-6 w-6 transition-transform duration-200"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu - Full screen overlay */}
      <div 
        className={`md:hidden fixed inset-0 z-40 transition-all duration-500 ease-in-out ${
          isMobileMenuOpen 
            ? 'opacity-100' 
            : 'opacity-0 pointer-events-none'
        }`}
        id="mobile-menu"
      >
        {/* Background blur - Hero */}
        <div className="absolute top-0 left-0 w-[400px] h-[400px] md:w-[600px] md:h-[600px] lg:w-[900px] lg:h-[900px] bg-[#8BC5D6] rounded-full blur-[80px] md:blur-[100px] lg:blur-[120px] opacity-60 -translate-x-1/2 -translate-y-1/2"></div>
        
        {/* Background blur - About */}
        <div className="absolute top-[60%] right-0 w-[400px] h-[400px] md:w-[600px] md:h-[600px] lg:w-[800px] lg:h-[800px] bg-gradient-to-br from-[#F2BC7D] via-[#B07319] to-[#4E340C] rounded-full blur-[80px] md:blur-[100px] lg:blur-[120px] opacity-40 translate-x-1/4 -translate-y-1/2"></div>
        
        {/* Background overlay */}
        <div className="absolute inset-0 bg-white/90 backdrop-blur-sm"></div>
        
        {/* Logo in mobile menu */}
        <div className="absolute top-[46px] left-4 sm:left-6 lg:left-8 z-50">
          <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
            <Image
              src="/image/sunrise-blend-logo.svg"
              alt="Sunrise Blend Logo"
              width={70}
              height={58}
              className="h-10 w-auto"
            />
          </Link>
        </div>
        
        {/* Menu content */}
        <div className="relative h-full flex flex-col justify-center items-center space-y-8">
          <Link
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl font-livvic text-gray-700 hover:text-[#A1D8E9] px-3 pb-2 transition-colors duration-200"
          >
            Home
          </Link>
          <Link
            href="/about"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl font-livvic text-gray-700 hover:text-[#A1D8E9] px-3 pb-2 transition-colors duration-200"
          >
            About Us
          </Link>
          <Link
            href="/coffee"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl font-livvic text-gray-700 hover:text-[#A1D8E9] px-3 pb-2 transition-colors duration-200"
          >
            Our Coffee
          </Link>
          <Link
            href="/shop"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl font-livvic text-gray-700 hover:text-[#A1D8E9] px-3 pb-2 transition-colors duration-200"
          >
            Shop
          </Link>
          <Link
            href="/testimonials"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl font-livvic text-gray-700 hover:text-[#A1D8E9] px-3 pb-2 transition-colors duration-200"
          >
            Testimonials
          </Link>
          <Link
            href="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl font-livvic text-gray-700 hover:text-[#A1D8E9] px-3 pb-2 transition-colors duration-200"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
