"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { navigationAPI, siteAPI } from "@/lib/api/content";

// Dharma Wheel Icon Component
const DharmaWheelIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="2" />
    <circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="32" cy="32" r="10" fill="currentColor" />
    <path
      d="M32 2 L32 12 M32 52 L32 62 M2 32 L12 32 M52 32 L62 32"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M16.97 16.97 L23.51 23.51 M40.49 40.49 L47.03 47.03 M47.03 16.97 L40.49 23.51 M23.51 40.49 L16.97 47.03"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

// Social Icons
const FacebookIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-5 h-5"
    aria-hidden="true"
  >
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const InstagramIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-5 h-5"
    aria-hidden="true"
  >
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const YouTubeIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-5 h-5"
    aria-hidden="true"
  >
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const SearchIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-5 h-5"
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);

const MenuIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-6 h-6"
    aria-hidden="true"
  >
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const CloseIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-6 h-6"
    aria-hidden="true"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ChevronDownIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`w-4 h-4 transition-transform duration-200 ${className || ""}`}
    aria-hidden="true"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  isActive?: boolean;
  className?: string;
}

const NavLink = ({ href, children, isActive, className = "" }: NavLinkProps) => {
  return (
    <Link
      href={href}
      className={`
        relative px-4 py-2 text-sm font-medium transition-all duration-300
        ${className}
      `}
      style={{ color: '#823C3C' }}
    >
      <span className="relative z-10">{children}</span>
      {isActive && (
        <span 
          className="absolute bottom-0 left-0 right-0 h-0.5 transition-all duration-300"
          style={{ backgroundColor: '#823C3C' }}
          aria-hidden="true"
        />
      )}
      <span 
        className="absolute inset-0 bg-primary/5 rounded-lg opacity-0 hover:opacity-100 transition-opacity duration-300 -z-0"
        aria-hidden="true"
      />
    </Link>
  );
};

interface DropdownProps {
  label: string;
  items: { href: string; label: string }[];
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

const Dropdown = ({ label, items, isOpen, onToggle, onClose }: DropdownProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen, onClose]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        onClose();
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        onClick={onToggle}
        onMouseEnter={() => onToggle()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggle();
          }
        }}
        className="flex items-center gap-1 px-4 py-2 text-sm font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        style={{ color: '#823C3C' }}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <span>{label}</span>
        <ChevronDownIcon 
          className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <div
        ref={dropdownRef}
        className={`
          absolute top-full left-0 mt-2 bg-white rounded-xl shadow-gentle border border-neutral-200
          min-w-[200px] overflow-hidden transition-all duration-300 origin-top
          ${isOpen 
            ? "opacity-100 scale-y-100 pointer-events-auto" 
            : "opacity-0 scale-y-95 pointer-events-none"
          }
        `}
        role="menu"
      >
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`
              block px-4 py-3 text-sm text-neutral-700 hover:text-primary hover:bg-primary/5
              transition-all duration-200 border-b border-neutral-100 last:border-b-0
              focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-primary
            `}
            role="menuitem"
            tabIndex={isOpen ? 0 : -1}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                onClose();
                buttonRef.current?.focus();
              }
            }}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const pathname = usePathname();
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Throttle scroll handler using requestAnimationFrame for better performance
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    // Use passive listener for better scroll performance
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isMobileMenuOpen]);

  // Get navigation items from data API
  const navItems = navigationAPI.getItems();
  
  // Get social links from site config
  const siteConfig = siteAPI.getConfig();
  const socialLinks = [
    { href: siteConfig.socialLinks.facebook || "#", label: "Facebook", icon: <FacebookIcon /> },
    { href: siteConfig.socialLinks.instagram || "#", label: "Instagram", icon: <InstagramIcon /> },
    { href: siteConfig.socialLinks.youtube || "#", label: "YouTube", icon: <YouTubeIcon /> },
  ];

  return (
    <>
      <header
        className={`
          fixed top-0 left-0 right-0 z-50 w-full m-0 transition-all duration-300
          ${isScrolled 
            ? "shadow-lg" 
            : ""
          }
        `}
        style={{ backgroundColor: '#793939', margin: 0, padding: 0 }}
      >
        <nav className="w-full px-8 m-0" aria-label="Main navigation">
          <div className="flex items-center h-16 m-0">
            {/* Logo / Brand */}
            <Link
              href="/"
              className="flex items-center gap-3 mr-12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label="Home"
            >
              <div className="text-white">
                <DharmaWheelIcon className="w-8 h-8" />
              </div>
              <span className="text-lg font-semibold text-white whitespace-nowrap">
                Buddhist Temple
              </span>
            </Link>

            {/* Desktop Navigation - Centered/Right */}
            <div className="hidden lg:flex items-center flex-1 justify-center gap-8">
              <Link
                href="/"
                className={`
                  text-sm font-sans text-white no-underline transition-all duration-300 hover:opacity-80
                  ${pathname === "/" ? "border-b-2 border-white pb-1" : ""}
                `}
              >
                Home
              </Link>
              <Link
                href="/learn-buddhism"
                className={`
                  text-sm font-sans text-white no-underline transition-all duration-300 hover:opacity-80
                  ${pathname === "/learn-buddhism" ? "border-b-2 border-white pb-1" : ""}
                `}
              >
                Learn Buddhism
              </Link>
              <Link
                href="/venerable-introduction"
                className={`
                  text-sm font-sans text-white no-underline transition-all duration-300 hover:opacity-80
                  ${pathname === "/venerable-introduction" ? "border-b-2 border-white pb-1" : ""}
                `}
              >
                Venerable Introduction
              </Link>
              <Link
                href="/blog"
                className={`
                  text-sm font-sans text-white no-underline transition-all duration-300 hover:opacity-80
                  ${pathname === "/blog" ? "border-b-2 border-white pb-1" : ""}
                `}
              >
                Blog
              </Link>
              <Link
                href="/book"
                className={`
                  text-sm font-sans text-white no-underline transition-all duration-300 hover:opacity-80
                  ${pathname === "/book" ? "border-b-2 border-white pb-1" : ""}
                `}
              >
                Book
              </Link>
              <Link
                href="/resources"
                className={`
                  text-sm font-sans text-white no-underline transition-all duration-300 hover:opacity-80
                  ${pathname === "/resources" ? "border-b-2 border-white pb-1" : ""}
                `}
              >
                Resources
              </Link>
              <Link
                href="/about"
                className={`
                  text-sm font-sans text-white no-underline transition-all duration-300 hover:opacity-80
                  ${pathname === "/about" ? "border-b-2 border-white pb-1" : ""}
                `}
              >
                About
              </Link>
              <Link
                href="/practices/dhamma-school"
                className={`
                  text-sm font-sans text-white no-underline transition-all duration-300 hover:opacity-80
                  ${pathname === "/practices/dhamma-school" ? "border-b-2 border-white pb-1" : ""}
                `}
              >
                Dhamma School
              </Link>
              <Link
                href="/practices/meditation"
                className={`
                  text-sm font-sans text-white no-underline transition-all duration-300 hover:opacity-80
                  ${pathname === "/practices/meditation" ? "border-b-2 border-white pb-1" : ""}
                `}
              >
                Meditation
              </Link>
            </div>

            {/* Right Side: Search Icon */}
            <div className="flex items-center gap-4 ml-auto">
              <button
                className="text-white transition-opacity duration-300 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-lg p-1"
                aria-label="Search"
              >
                <SearchIcon />
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden text-white transition-opacity duration-300 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-lg p-2"
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-hidden="true"
            />

            {/* Mobile Menu Slide-in Panel */}
            <motion.div
              ref={mobileMenuRef}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-white z-50 shadow-2xl lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
            >
              <div className="flex flex-col h-full">
                {/* Mobile Menu Header */}
                <div className="flex items-center justify-between p-6 border-b border-neutral-200">
            <Link
              href="/"
              className="flex items-center gap-3"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <DharmaWheelIcon className="w-8 h-8 text-primary" />
              <span className="text-lg font-semibold text-primary-dark">
                Buddhist Temple
              </span>
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-neutral-700 hover:text-primary transition-colors duration-300 p-2"
              aria-label="Close menu"
            >
              <CloseIcon />
            </button>
                </div>

                {/* Mobile Menu Content */}
                <nav className="flex-1 overflow-y-auto p-6" aria-label="Mobile navigation">
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`
                    block px-4 py-3 rounded-lg transition-all duration-200
                    ${
                      pathname === "/"
                        ? "text-primary-dark bg-primary/10 font-medium"
                        : "text-neutral-700 hover:text-primary hover:bg-primary/5"
                    }
                  `}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/learn-buddhism"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`
                    block px-4 py-3 rounded-lg transition-all duration-200
                    ${
                      pathname === "/learn-buddhism"
                        ? "text-primary-dark bg-primary/10 font-medium"
                        : "text-neutral-700 hover:text-primary hover:bg-primary/5"
                    }
                  `}
                >
                  Learn Buddhism
                </Link>
              </li>
              <li>
                <Link
                  href="/venerable-introduction"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`
                    block px-4 py-3 rounded-lg transition-all duration-200
                    ${
                      pathname === "/venerable-introduction"
                        ? "text-primary-dark bg-primary/10 font-medium"
                        : "text-neutral-700 hover:text-primary hover:bg-primary/5"
                    }
                  `}
                >
                  Venerable Introduction
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`
                    block px-4 py-3 rounded-lg transition-all duration-200
                    ${
                      pathname === "/blog"
                        ? "text-primary-dark bg-primary/10 font-medium"
                        : "text-neutral-700 hover:text-primary hover:bg-primary/5"
                    }
                  `}
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/book"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`
                    block px-4 py-3 rounded-lg transition-all duration-200
                    ${
                      pathname === "/book"
                        ? "text-primary-dark bg-primary/10 font-medium"
                        : "text-neutral-700 hover:text-primary hover:bg-primary/5"
                    }
                  `}
                >
                  Book
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`
                    block px-4 py-3 rounded-lg transition-all duration-200
                    ${
                      pathname === "/resources"
                        ? "text-primary-dark bg-primary/10 font-medium"
                        : "text-neutral-700 hover:text-primary hover:bg-primary/5"
                    }
                  `}
                >
                  Resources
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`
                    block px-4 py-3 rounded-lg transition-all duration-200
                    ${
                      pathname === "/about"
                        ? "text-primary-dark bg-primary/10 font-medium"
                        : "text-neutral-700 hover:text-primary hover:bg-primary/5"
                    }
                  `}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/practices/dhamma-school"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`
                    block px-4 py-3 rounded-lg transition-all duration-200
                    ${
                      pathname === "/practices/dhamma-school"
                        ? "text-primary-dark bg-primary/10 font-medium"
                        : "text-neutral-700 hover:text-primary hover:bg-primary/5"
                    }
                  `}
                >
                  Dhamma School
                </Link>
              </li>
              <li>
                <Link
                  href="/practices/meditation"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`
                    block px-4 py-3 rounded-lg transition-all duration-200
                    ${
                      pathname === "/practices/meditation"
                        ? "text-primary-dark bg-primary/10 font-medium"
                        : "text-neutral-700 hover:text-primary hover:bg-primary/5"
                    }
                  `}
                >
                  Meditation
                </Link>
              </li>
            </ul>
              </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer to prevent content from going under fixed header */}
      <div className="h-16" aria-hidden="true" />
    </>
  );
}

