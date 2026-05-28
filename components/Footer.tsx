"use client";

import Link from "next/link";
import { Twitter, Facebook, Instagram, Linkedin } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { motion } from "framer-motion";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Docs", href: "/docs" },
  { label: "FAQs", href: "/faqs" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex flex-col gap-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight"
          >
            Savice
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base md:text-lg text-dark font-medium leading-snug"
          >
            Serve, Dominate,<br />Repeat
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-4 mt-1"
          >
            {[
              { icon: Twitter, href: "https://twitter.com/letskrafft" },
              { icon: Instagram, href: "https://instagram.com/letskrafft" },
              { icon: Facebook, href: "https://facebook.com" },
              { icon: Linkedin, href: "https://linkedin.com" },
            ].map((social, i) => (
              <motion.div key={i} whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.9 }}>
                <Link href={social.href} className="text-dark hover:text-accent transition-colors">
                  <HugeiconsIcon icon={social.icon} size={24} />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {[0, 1, 2].map((col) => (
          <motion.nav
            key={col}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 + col * 0.1 }}
            className="flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-dark/50 hover:text-dark transition-colors w-fit"
              >
                {link.label}
              </Link>
            ))}
          </motion.nav>
        ))}
      </div>

      <div className="border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
          <span className="text-xs text-dark/50">© Savice</span>
          <div className="flex items-center gap-2 text-xs text-dark/50">
            <Link href="/terms" className="hover:text-dark transition-colors">Terms</Link>
            <span>·</span>
            <Link href="/privacy" className="hover:text-dark transition-colors">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
