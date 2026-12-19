import React, { useState, useEffect } from 'react';
import { Menu, X, CarFront, CalendarCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import './Navbar.css';

interface NavbarProps {
  onOpenBooking: () => void;
}

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Our Fleet', href: '#fleet' },
  { label: 'Services', href: '#services' },
  { label: 'About Us', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#home" className="navbar-brand" aria-label={siteConfig.brandName}>
          <span className="brand-icon-wrap">
            <CarFront size={22} />
          </span>
          <span className="brand-text">
            <strong>{siteConfig.brandName}</strong>
            <small>Rent &amp; Drive</small>
          </span>
        </a>

        <nav className="navbar-links" aria-label="Navigasi Utama">
          {navLinks.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <button type="button" className="btn btn-accent btn-sm" onClick={onOpenBooking}>
            <CalendarCheck size={16} />
            Book a Car
          </button>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mobile-nav-drawer">
          <nav className="container mobile-nav-list" aria-label="Navigasi Mobile">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-nav-link"
                onClick={handleNavClick}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              className="btn btn-accent mobile-nav-cta"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
            >
              <CalendarCheck size={18} />
              Book a Car
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
