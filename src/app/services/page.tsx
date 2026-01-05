"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const services = [
  {
    title: "Business Registration",
    description:
      "Company incorporation, LLP, partnership, and startup registration with end-to-end support.",
  },
  {
    title: "Compliance & Legal",
    description:
      "ROC compliance, annual filings, legal documentation, and regulatory support.",
  },
  {
    title: "Tax & GST Services",
    description:
      "GST registration, filing, income tax returns, and professional tax services.",
  },
  {
    title: "Digital Consulting",
    description:
      "Website, branding, and digital strategy consulting to grow your online presence.",
  },
  {
    title: "Startup Advisory",
    description:
      "Mentorship and strategic advisory services for early-stage startups.",
  },
  {
    title: "Licenses & Certifications",
    description:
      "FSSAI, MSME, ISO, and other mandatory business licenses.",
  },
];

export default function ServicesPage() {
  return (
    <section className="relative">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-slate-50 dark:bg-slate-950" />

      <div className="mx-auto max-w-7xl px-6 py-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="inline-block mb-4 rounded-full bg-orange-100 dark:bg-orange-500/10 px-4 py-1 text-sm font-semibold text-orange-600 dark:text-orange-400">
            Our Services
          </span>

          <h1 className="text-4xl md:text-5xl font-extrabold">
          <span className="text-orange-500">  Professional </span>Consulting Services
          </h1>

          <p className="mt-6 text-lg text-slate-600 dark:text-slate-300">
            We provide end-to-end consulting solutions designed to help your
            business stay compliant, efficient, and growth-ready.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true }}
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold group-hover:text-orange-500 transition">
                {service.title}
              </h3>

              <p className="mt-4 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                {service.description}
              </p>

              <Link
                href="/contact"
                className="inline-block mt-6 text-sm font-semibold text-orange-500 hover:underline"
              >
                Enquire Now →
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
