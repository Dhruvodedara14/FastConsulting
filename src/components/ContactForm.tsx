"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";

export default function ContactForm() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const uploadToCloudinary = async () => {
    if (!file) return "";

    const formData = new FormData();
    formData.append("file", file);
    formData.append(
      "upload_preset",
      process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET!
    );

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/raw/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await res.json();
    return data.secure_url;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSubmitting(true);

    try {
      const cvUrl = await uploadToCloudinary();

      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          full_name: formRef.current.full_name.value,
          mobile: formRef.current.mobile.value,
          email: formRef.current.email.value,
          message: formRef.current.message.value,
          cv_url: cvUrl || "No CV uploaded",
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );

      setIsSubmitted(true);
      formRef.current.reset();
      setFile(null);
      setFileName("");
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="space-y-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8 shadow-sm"
          >
            {/* Name & Mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                name="full_name"
                placeholder="Full Name"
                required
                className="input"
              />
              <input
                name="mobile"
                placeholder="Mobile Number"
                required
                className="input"
              />
            </div>

            {/* Email */}
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              className="input"
            />

            {/* Message */}
            <textarea
              name="message"
              rows={4}
              placeholder="Tell us about your requirement..."
              required
              className="input"
            />

            {/* CV Upload */}
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={(e) => {
                  const selected = e.target.files?.[0];
                  if (selected) {
                    setFile(selected);
                    setFileName(selected.name);
                  }
                }}
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-xl border px-5 py-3 text-sm hover:border-orange-500 hover:text-orange-500 transition"
              >
                📄 Upload CV
              </button>

              {fileName && (
                <p className="mt-2 text-xs text-slate-500">
                  Selected: {fileName}
                </p>
              )}
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              className="w-full rounded-xl bg-orange-500 py-4 text-white font-semibold hover:bg-orange-600 disabled:opacity-60"
            >
              {isSubmitting ? "Submitting..." : "Submit Application"}
            </motion.button>
          </motion.form>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl border p-10 text-center bg-white dark:bg-slate-900"
          >
            <div className="mb-4 h-16 w-16 mx-auto flex items-center justify-center rounded-full bg-green-500 text-white text-2xl">
              ✓
            </div>
            <h3 className="text-xl font-semibold">
              Application Submitted
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              We’ll contact you shortly.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
