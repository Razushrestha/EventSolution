"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/events", label: "Events" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav aria-label="Main navigation" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 relative">
        {/* Clean navigation bar */}
        <div className="rounded-full border border-white/30 bg-white/80 backdrop-blur-md shadow-lg">
          <div className="flex items-center justify-between px-6 py-4">
            {/* Logo */}
            <div className="flex items-center">
              <Logo />
            </div>

            {/* Desktop navigation */}
            <ul className="hidden md:flex items-center gap-8">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`text-base font-medium transition-all duration-300 ${
                        active 
                          ? "text-purple-600 font-semibold" 
                          : "text-gray-700 hover:text-purple-600"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* CTA and Mobile button */}
            <div className="flex items-center gap-4">
              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center px-6 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-base font-medium hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg shadow-purple-500/25"
              >
                Book Event
              </Link>

              <button
                className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/60 text-purple-600 hover:bg-white/80 hover:text-purple-700 transition-all duration-300"
                aria-label="Toggle menu"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  {open ? (
                    <path d="M6 6l12 12M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  ) : (
                    <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {open && (
            <div className="md:hidden border-t border-white/20 bg-white/90 backdrop-blur-md rounded-b-2xl">
              <div className="px-6 py-4">
                <ul className="space-y-2">
                  {navItems.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className={`block px-3 py-2 rounded-lg text-base font-medium transition-all duration-300 ${
                            active
                              ? "bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 font-semibold"
                              : "text-gray-700 hover:bg-purple-50 hover:text-purple-600"
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <Link
                    href="/contact"
                    onClick={() => setOpen(false)}
                    className="block w-full text-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-base font-medium hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg shadow-purple-500/25"
                  >
                    Book Event
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
