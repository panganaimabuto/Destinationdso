import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Destinations', href: '/destinations' },
    { label: 'Testimonials', href: '/testimonials' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' },
  ];

  const isActive = (href) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.toLowerCase().startsWith(href.toLowerCase());
  };

  const activeLinkStyle = {
    color: '#e63946',
    fontWeight: '600',
  };

  const defaultLinkStyle = {
    color: '#111111',
    fontWeight: 'normal',
  };

  const mobileActiveLinkStyle = {
    color: '#e63946',
    fontWeight: '600',
    display: 'block',
    padding: '15px 20px',
    borderBottom: '1px solid #eee',
  };

  const mobileLinkStyle = {
    display: 'block',
    padding: '15px 20px',
    borderBottom: '1px solid #eee',
    color: '#111111',
  };

  return (
    <div>
      {/* Mobile Overlay */}
      <div className={`vs-menu-wrapper ${isMenuOpen ? 'active' : ''}`}>
        <div className="vs-menu-area text-center">
          <button className="vs-menu-toggle" onClick={closeMenu}>
            <i className="fal fa-times" />
          </button>
          <div className="mobile-logo">
            <a href="/">
              <img
                src="/assets/img/logo.png"
                alt="DestinationDso"
                style={{ transform: 'scale(1.7)', transformOrigin: 'center center' }}
              />
            </a>
          </div>
          <div className="vs-mobile-menu">
            <ul>
              {navLinks.map(({ label, href }) => (
                <li key={href} onClick={closeMenu}>
                  <a href={href} style={isActive(href) ? { color: '#e63946', fontWeight: '600' } : {}}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <header className="ul-header ul-header-2" id="ul-header">
        <div className="ul-header-bottom">
          <div className="ul-header-container">
            <div className="logo-container">
              <a href="/">
                <img
                  src="/assets/img/logo.png"
                  alt="Destination DSO"
                  style={{ transform: 'scale(1.7)', transformOrigin: 'left center' }}
                />
              </a>
            </div>

            <div className="ul-header-nav-wrapper">
              <nav className="ul-header-nav">
                {navLinks.map(({ label, href }) => (
                  <li key={href}>
                    <a href={href} style={isActive(href) ? activeLinkStyle : defaultLinkStyle}>
                      {label}
                    </a>
                  </li>
                ))}
              </nav>
            </div>

            <div className="ul-header-actions">
              <a href="/contact" className="ul-nav-btn">More Info</a>
              <button
                className="ul-hamburger"
                id="ul-hamburger"
                aria-label="Toggle menu"
                onClick={toggleMenu}
              >
                <span /><span /><span />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile nav */}
        <nav
          className="ul-mobile-nav"
          id="ul-mobile-nav"
          style={{
            display: isMenuOpen ? 'block' : 'none',
            position: 'absolute',
            top: '100%',
            left: '0',
            width: '100%',
            background: '#fff',
            zIndex: 999,
          }}
        >
          {navLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={closeMenu}
              style={isActive(href) ? mobileActiveLinkStyle : mobileLinkStyle}
            >
              {label}
            </a>
          ))}
          <a
            href="/contact"
            onClick={closeMenu}
            className="ul-nav-btn-mobile"
            style={{ display: 'block', margin: '15px 20px' }}
          >
            Join Us
          </a>
        </nav>
      </header>
    </div>
  );
}

export default Navbar;
