"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-black" />

      <div className="mx-auto max-w-7xl px-6 py-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="inline-block mb-4 rounded-full bg-orange-100 dark:bg-orange-500/10 px-4 py-1 text-sm font-semibold text-orange-600 dark:text-orange-400">
            About Us
          </span>

          <h1 className="text-4xl md:text-5xl font-extrabold ">
            Trusted Business & <span className="text-orange-500"> Compliance Consulting</span>
          </h1>

          <p className="mt-6 text-lg text-slate-600 dark:text-slate-300">
            FastConsulting Consulting is a professional consulting firm helping
            startups, SMEs, and enterprises simplify business operations,
            ensure compliance, and accelerate sustainable growth.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="mt-16 grid gap-12 md:grid-cols-2 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold mb-4">Who We Are</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              We are a team of experienced professionals offering expert
              consulting services in business registration, compliance,
              taxation, and digital solutions. Our goal is to make complex
              processes simple and accessible.
            </p>

            <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
              With a client-first approach, we focus on transparency,
              efficiency, and long-term partnerships that help businesses
              thrive in a competitive environment.
            </p>
          </motion.div>

          {/* Right Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="grid gap-6 sm:grid-cols-2"
          >
            {[
              {
                title: "Our Mission",
                text: "Empowering businesses with reliable consulting and compliance solutions.",
              },
              {
                title: "Our Vision",
                text: "To become a trusted consulting partner for growing businesses globally.",
              },
              {
                title: "Our Values",
                text: "Integrity, transparency, professionalism, and customer success.",
              },
              {
                title: "Why Choose Us",
                text: "Expert guidance, timely delivery, and personalized solutions.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm"
              >
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                  {item.text}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
