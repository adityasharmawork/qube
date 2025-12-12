import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${isScrolled
          ? 'bg-[#050505]/80 backdrop-blur-md border-white/10 py-4'
          : 'bg-transparent border-transparent py-6'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white text-black flex items-center justify-center font-bold text-xl rounded-lg">
            Q
          </div>
          <span className="text-xl font-bold tracking-tight">Qube</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Features</a>
          <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Showcase</a>
          <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Developers</a>
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <span className="text-xs text-green-400 font-medium bg-green-400/10 px-3 py-1 rounded-full border border-green-400/20">
            100% Free
          </span>
          <SignedOut>
            <SignInButton mode="modal">
              <button className="text-sm font-medium hover:text-gray-300 transition-colors">Login</button>
            </SignInButton>
            <SignInButton mode="modal">
              <button className="bg-white text-black px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors">
                Get Started
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-gray-400 hover:text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#0a0a0a] border-b border-white/10 p-6 flex flex-col gap-4 md:hidden">
          <a href="#" className="text-gray-400 hover:text-white">Features</a>
          <a href="#" className="text-gray-400 hover:text-white">Showcase</a>
          <a href="#" className="text-gray-400 hover:text-white">Developers</a>
          <div className="h-px bg-white/10 my-2"></div>
          <SignedOut>
            <SignInButton mode="modal">
              <button className="text-left text-gray-400 hover:text-white">Login</button>
            </SignInButton>
            <SignInButton mode="modal">
              <button className="bg-white text-black px-5 py-3 rounded-lg text-center font-medium">
                Get Started
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <div className="flex justify-center">
              <UserButton afterSignOutUrl="/" />
            </div>
          </SignedIn>
        </div>
      )}
    </nav>
  );
};

export default Navbar;