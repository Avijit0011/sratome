import React, {useEffect, useState} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {Menu, X} from 'lucide-react';
import {SratoLogo} from './SratoLogo';
import {LinkButton} from './Button';

const NAV_LINKS = [
  {label: 'Home', to: '/'},
  {label: 'About', to: '/about'},
  {label: 'Services', to: '/services'},
  {label: 'Our Work', to: '/work'},
];

export function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full h-[68px] transition-all duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#FEF4E4]/95 backdrop-blur-md border-b border-[#EADBC3] shadow-[0_2px_16px_rgba(14,19,36,0.05)]'
          : 'bg-[#FEF4E4] border-b border-[#EADBC3]/80'
      }`}
    >
      <div className="max-w-[1280px] mx-auto h-full px-5 sm:px-6 md:px-10 flex items-center justify-between gap-6">
        {/* Zone 1: Pure hand-coded animated SRATO me logo */}
        <Link
          to="/"
          aria-label="SRATO me Home"
          className="srato-header-logo inline-flex items-center shrink-0 whitespace-nowrap focus-visible:rounded-sm"
        >
          <SratoLogo
            variant="full"
            tone="light"
            drawOnMount
            waveFlag
            className="h-[44px] sm:h-[48px] w-auto"
          />
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                data-active={active ? 'true' : 'false'}
                className={`nav-link-underline text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  active ? 'text-[#0E1324]' : 'text-[#555C6E] hover:text-[#0E1324]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + Mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:block">
            <LinkButton to="/contact" variant="primary" size="sm">
              Contact Us
            </LinkButton>
          </div>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[4px] border border-[#EADBC3] bg-white/80 text-[#0E1324] hover:bg-white transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-[#FEF4E4] border-b border-[#EADBC3] shadow-sm"
        >
          <nav aria-label="Mobile Navigation" className="px-6 py-5 flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center min-h-[46px] px-2 text-[16px] font-medium border-b border-[#EADBC3]/60 transition-colors ${
                    active ? 'text-[#D9232E]' : 'text-[#0E1324] hover:text-[#D9232E]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-4">
              <LinkButton to="/contact" variant="primary" size="md" className="w-full">
                Contact Us
              </LinkButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
