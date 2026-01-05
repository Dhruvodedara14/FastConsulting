"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6">
        {/* Top Section */}
       <div className="lg:flex justify-between">
          {/* Brand */}
          <div className="flex justify-center text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="sm:col-span-2 lg:col-span-1"
          >
            <h3 className="text-2xl font-bold text-orange-500 text-center">
              FastConsulting
            </h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              Helping startups and businesses grow with expert consulting,
              compliance, and digital solutions.
            </p>
          </motion.div>
          </div>
 <div className="grid gap-8 grid-cols-2 w-full sm:grid-cols-2 lg:flex lg:justify-around items-center">
          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide">
              Company
            </h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><Link href="/about" className="hover:text-orange-500 transition">About Us</Link></li>
              <li><Link href="/services" className="hover:text-orange-500 transition">Services</Link></li>
              <li><Link href="/contact" className="hover:text-orange-500 transition">Contact</Link></li>
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>Business Registration</li>
              <li>Compliance & Legal</li>
              <li>Tax & GST Filing</li>
              <li>Digital Consulting</li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
           
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>info@FastConsulting.in</li>
              <li>+91 98765 43210</li>
              <li>India</li>
            </ul>
           
          </motion.div>
        </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-500">
          <span className="text-center sm:text-left text-orange-500">
            © {new Date().getFullYear()} FastConsulting Consulting. All rights reserved.
          </span>

          <span className="flex gap-4">
            <Link href="#" className="hover:text-orange-500 transition">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-orange-500 transition">
              Terms of Service
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
