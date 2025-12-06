'use client';

import { useState } from 'react';
import Link from 'next/link';
import PrimaryButton from '../structural/PrimaryButton';
import Container from '../structural/Container';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleHashLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  const handleBrandClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { href: '#value-props', label: 'Services' },
    { href: '#features', label: 'How It Works' },
    { href: '#use-cases', label: 'Gallery' },
    { href: '#testimonials', label: 'Reviews' },
    { href: '#pricing', label: 'Pricing' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-bg border-b border-surface shadow-sm">
      <Container>
        <div className="flex items-center justify-between py-6">
          <div className="flex items-center">
            <button
              type="button"
              onClick={handleBrandClick}
              className="text-xl font-bold text-heading font-heading cursor-pointer hover:opacity-80 transition-opacity"
            >
              Nailgyatsang
            </button>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-3 text-text hover:text-heading transition-colors font-body"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <PrimaryButton href="#pricing">
              Get Started
            </PrimaryButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden p-4 text-text hover:text-heading focus:outline-none focus:ring-2 focus:ring-primary rounded-md transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-surface bg-bg">
            <div className="flex flex-col py-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={handleHashLinkClick}
                  className="px-4 py-3 text-text hover:text-heading hover:bg-surface rounded-md transition-colors font-body"
                >
                  {link.label}
                </Link>
              ))}
              <div className="px-4 pt-2">
                <PrimaryButton href="#pricing" className="w-full text-center">
                  Get Started
                </PrimaryButton>
              </div>
            </div>
          </div>
        )}
      </Container>
    </nav>
  );
}
