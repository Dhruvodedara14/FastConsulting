"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Rahul Patel",
    role: "Startup Founder, Ahmedabad",
    message:
      "FastConsulting made my company registration completely stress-free. Everything was handled professionally and on time.",
  },
  {
    name: "Dhruv odedara",
    role: "Freelancer",
    message:
      "Their team explained every step clearly and helped me with GST registration quickly. Highly recommended!",
  },
  {
    name: "Amit Shah",
    role: "Small Business Owner",
    message:
      "Transparent pricing and great support. I felt confident throughout the entire process.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            What Our <span className="text-orange-500">Clients Say</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Trusted by entrepreneurs and businesses across India
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6 shadow-sm"
            >
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                “{item.message}”
              </p>

              <div className="mt-4">
                <p className="font-semibold">{item.name}</p>
                <p className="text-xs text-slate-500">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
