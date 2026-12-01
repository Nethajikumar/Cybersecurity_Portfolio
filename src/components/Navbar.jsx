import { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Download, Menu, X, Shield } from 'lucide-react';
import { profile } from '../data/profile';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/labs', label: 'Labs & Learning' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const toggleBtnRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#263449] bg-[#0B1120]/90 backdrop-blur-md">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-[#22D3EE] focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B1120]"
        >
          Skip to main content
        </a>

        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex items-center gap-3 group"
            aria-label="Nethaji K. Home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#263449] bg-[#151F30] font-mono text-sm font-semibold text-[#22D3EE] transition-colors group-hover:border-[#22D3EE]/60">
              {profile.initials}
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight text-[#F8FAFC] leading-none">
                {profile.name}
              </span>
              <span className="mt-1 hidden sm:inline-flex items-center gap-1 font-mono text-[11px] text-[#94A3B8] leading-none">
                <Shield className="h-3 w-3 text-[#22D3EE]" aria-hidden="true" />
                SOC &amp; Dev
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#151F30] text-[#22D3EE]'
                      : 'text-[#94A3B8] hover:bg-[#151F30]/60 hover:text-[#F8FAFC]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 inline-flex items-center gap-1.5 rounded-lg border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-3.5 py-2 text-sm font-medium text-[#22D3EE] transition-colors hover:bg-[#22D3EE] hover:text-[#0B1120]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Resume
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-[#263449] bg-[#151F30] p-2 text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/60"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Play Store-Style Right-to-Left Slide-In Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            {/* Dark Blurred Backdrop Overlay */}
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#0B1120]/75 backdrop-blur-sm"
            />

            {/* Side Drawer Panel (78% width, max 320px) */}
            <motion.aside
              id="mobile-nav-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation drawer"
              initial={prefersReducedMotion ? { x: 0 } : { x: '100%' }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? { x: 0 } : { x: '100%' }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 flex w-[78%] max-w-[320px] flex-col border-l border-[#263449] bg-[#111827] shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex h-16 items-center justify-between border-b border-[#263449] px-4">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#263449] bg-[#151F30] font-mono text-xs font-semibold text-[#22D3EE]">
                    {profile.initials}
                  </span>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-[#F8FAFC] leading-none">
                      {profile.name}
                    </span>
                    <span className="mt-1 font-mono text-[10px] text-[#94A3B8] leading-none">
                      Navigation
                    </span>
                  </div>
                </Link>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center rounded-lg border border-[#263449] bg-[#151F30] p-2 text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/60 hover:text-[#22D3EE]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Drawer Navigation Links */}
              <nav
                aria-label="Mobile navigation"
                className="flex-1 overflow-y-auto px-3 py-4"
              >
                <div className="flex flex-col space-y-1.5">
                  {navLinks.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center rounded-lg px-3.5 py-3 text-sm font-medium transition-colors ${
                          isActive
                            ? 'border border-[#22D3EE]/30 bg-[#151F30] text-[#22D3EE]'
                            : 'border border-transparent text-[#94A3B8] hover:bg-[#151F30]/60 hover:text-[#F8FAFC]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>

                <div className="mt-5 border-t border-[#263449] pt-5">
                  <a
                    href={profile.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-4 py-3 text-sm font-medium text-[#22D3EE] transition-colors hover:bg-[#22D3EE] hover:text-[#0B1120]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    View / Download Resume (PDF)
                  </a>
                </div>
              </nav>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
