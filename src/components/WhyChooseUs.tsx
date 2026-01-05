"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const reasons = [
  {
    title: "500+ Successful Registrations",
    description:
      "We’ve helped startups and businesses register and grow across India.",
  },
  {
    title: "100% Government-Compliant Process",
    description:
      "Every service follows the latest legal and regulatory guidelines.",
  },
  {
    title: "Transparent Pricing",
    description:
      "No hidden costs. What you see is what you pay.",
  },
  {
    title: "Dedicated Expert Support",
    description:
      "Get personalized guidance from experienced professionals.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            Why Choose <span className="text-orange-500">FastConsulting</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            We simplify business registration and compliance so you can focus on growing your business.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 shadow-sm hover:shadow-md transition"
            >
              <CheckCircle className="text-orange-500 mb-4" size={28} />
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
