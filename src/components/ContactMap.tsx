"use client";

import { motion } from "framer-motion";

export default function ContactMap() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="w-full h-[400px] mt-20  rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800"
    >
      <iframe
        title="Office Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d712.4080452587782!2d72.49131523436007!3d23.028378995289927!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9ba22576386b%3A0x4928fb4f38f2fef2!2sIram%20Art%20Gallery!5e0!3m2!1sen!2sin!4v1766745596881!5m2!1sen!2sin" 
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </motion.div>
  );
}
