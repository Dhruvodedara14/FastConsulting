"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-orange-100 via-white to-white dark:from-slate-900 dark:via-slate-950 dark:to-black" />

      <div className="mx-auto max-w-7xl px-6 py-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-block mb-6 rounded-full bg-orange-100 dark:bg-orange-500/10 px-4 py-1 text-sm font-semibold text-orange-600 dark:text-orange-400"
          >
            Trusted Consulting Partner
          </motion.span>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-4xl md:text-6xl font-extrabold leading-tight"
          >
            Grow Your Business with
            <span className="text-orange-500"> Smart Consulting</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-lg text-slate-600 dark:text-slate-300"
          >
            We help startups and enterprises scale faster with strategic
            consulting, compliance support, and digital solutions tailored to
            your business goals.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              href="/contact"
              className="rounded-xl bg-orange-500 px-8 py-4 text-white font-semibold hover:bg-orange-600 transition"
            >
              Get Free Consultation
            </Link>

            <Link
              href="/services"
              className="rounded-xl border border-slate-300 dark:border-slate-700 px-8 py-4 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              Our Services
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
