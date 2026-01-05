"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeToggle from "../ThemeToggle";
import Image from "next/image";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all ${
        scrolled
          ? "bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg shadow-sm"
          : "bg-transparent"
      }`}
    >
      {/* NAV BAR */}
      <nav className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        {/* LOGO */}
           {/* <Image
            src="/assets/image/logo.jpeg"
           alt="logo"
           width={25}
           height={25}
          /> */}
        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="font-medium text-slate-700 dark:text-slate-200 focus:text-orange-500 hover:text-orange-500 dark:hover:text-orange-500 transition dark:focus:text-orange-500"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-4">
          <ThemeToggle />

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* DESKTOP CTA */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/contact"
            className="hidden md:inline-block rounded-xl bg-orange-500 px-6 py-3 text-white font-semibold hover:bg-orange-600 transition"
          >
            Get Started
          </motion.a>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800"
          >
            <div className="px-6 py-6 space-y-6">
              {/* CLOSE */}
              <button
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400"
              >
                <X className="w-5 h-5" />
                Close
              </button>

              {/* LINKS */}
              <div className="flex flex-col gap-4 text-lg font-medium">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="hover:text-orange-500 transition"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* MOBILE CTA */}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center rounded-xl bg-orange-500 px-6 py-4 text-white font-semibold hover:bg-orange-600 transition"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
