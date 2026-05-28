"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
  {
    label: "Features",
    links: [
      { label: "Court Booking", href: "/features/court-booking" },
      { label: "Live Scheduling", href: "/features/live-scheduling" },
      { label: "Performance Tracker", href: "/features/performance-tracker" },
      { label: "Match History", href: "/features/match-history" },
      { label: "Coaching Sessions", href: "/features/coaching-sessions" },
      { label: "Video Analysis", href: "/features/video-analysis" },
      { label: "Leaderboards", href: "/features/leaderboards" },
      { label: "Team Management", href: "/features/team-management" },
      { label: "Notifications", href: "/features/notifications" },
      { label: "Mobile App", href: "/features/mobile-app" },
    ],
  },
  {
    label: "Products",
    links: [
      { label: "Savice Pro", href: "/products/pro" },
      { label: "Savice Club", href: "/products/club" },
      { label: "Savice Academy", href: "/products/academy" },
      { label: "Savice Coach", href: "/products/coach" },
      { label: "Savice Teams", href: "/products/teams" },
      { label: "Savice Analytics", href: "/products/analytics" },
      { label: "Savice Lite", href: "/products/lite" },
      { label: "Savice Enterprise", href: "/products/enterprise" },
      { label: "Savice API", href: "/products/api" },
      { label: "Savice Widgets", href: "/products/widgets" },
    ],
  },
];

const PLAIN_LINKS = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseEnter = (index: number) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenIndex(index);
  };

  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setOpenIndex(null), 120);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 w-full z-50 px-4 md:px-8 lg:px-32 py-4 flex items-center justify-between transition-all duration-500"
      style={{
        backdropFilter: scrolled ? "blur(56px)" : "blur(0px)",
        WebkitBackdropFilter: scrolled ? "blur(56px)" : "blur(0px)",
        backgroundColor: scrolled ? "black" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "1px solid transparent",
      }}
    >
      <Link href="/">
        <Image
          src="/logo.svg"
          alt="Logo"
          width={1000}
          height={1000}
          className="w-16 md:w-20 lg:w-22 h-auto"
        />
      </Link>

      {/* Desktop Menu */}
      <div className="hidden lg:flex items-center gap-8">
        {NAV_ITEMS.map((item, index) => (
          <div
            key={item.label}
            className="relative"
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
          >
            <button className="flex items-center gap-1.5 text-white text-sm font-medium cursor-pointer select-none">
              {item.label}
              <motion.svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
              >
                <polyline points="6 9 12 15 18 9" />
              </motion.svg>
            </button>

            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 pt-3"
                >
                  <div className="bg-white rounded-3xl grid grid-cols-2 shadow-xl p-5 w-100 overflow-hidden">
                    {item.links.map((link, i) => (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.03 }}
                      >
                        <Link
                          href={link.href}
                          className="block px-4 py-2.5 text-sm text-neutral-700 font-medium transition-colors duration-150 hover:text-accent"
                        >
                          {link.label}
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}

        {PLAIN_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-white text-sm font-medium hover:text-accent transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </div>

      <Link
        href="/book"
        className="hidden lg:block bg-accent text-black text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#d9ff6e] hover:scale-105 transition-all duration-200"
      >
        Book a Court
      </Link>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="lg:hidden text-white p-2"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {mobileMenuOpen ? (
            <path d="M18 6L6 18M6 6l12 12" />
          ) : (
            <path d="M3 12h18M3 6h18M3 18h18" />
          )}
        </svg>
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3 }}
            className="fixed top-16 right-0 w-full h-screen bg-dark/95 backdrop-blur-xl p-8 lg:hidden"
          >
            <div className="flex flex-col gap-6">
              {NAV_ITEMS.map((item) => (
                <div key={item.label} className="flex flex-col gap-3">
                  <h3 className="text-accent font-semibold">{item.label}</h3>
                  <div className="flex flex-col gap-2 pl-4">
                    {item.links.slice(0, 5).map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="text-white text-sm"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              {PLAIN_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/book"
                className="bg-accent text-black text-center font-semibold px-5 py-3 rounded-full mt-4"
                onClick={() => setMobileMenuOpen(false)}
              >
                Book a Court
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
