"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
} from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setErrorMessage("EmailJS is not configured. Please check the .env.local file.");
      setStatus("error");
      return;
    }

    try {
      setStatus("sending");
      setErrorMessage("");

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: form.name,
          email: form.email,
          from_name: form.name,
          from_email: form.email,
          reply_to: form.email,
          to_name: "Victor Ozoike",
          message: form.message,
        },
        publicKey
      );

      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS Error:", error);
      const message =
        error && typeof error === "object" && "text" in error
          ? String(error.text)
          : "EmailJS rejected the message. Check your Service ID, Template ID, Public Key, and template variables.";
      setErrorMessage(message);
      setStatus("error");
    }
  };

  const contactInfo = [
    { icon: FaEnvelope, label: "Email", value: "ozoikevictor@gmail.com" },
    { icon: FaPhone, label: "Phone", value: "+234 7057586651" },
    { icon: FaMapMarkerAlt, label: "Location", value: "Nigeria" },
  ];

  return (
    <section
      id="contact"
      className="relative min-h-screen bg-slate-50 text-slate-950 dark:bg-gray-950 dark:text-white py-24 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#22d3ee_1px,transparent_1px)] [background-size:30px_30px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-cyan-500 dark:text-cyan-400 uppercase tracking-[6px] text-center font-semibold">
            Contact
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-center mt-4">
            Let&apos;s Work Together
          </h2>

          <p className="text-slate-600 dark:text-gray-400 text-center mt-6 max-w-2xl mx-auto">
            Have a project in mind? Send me a message and I will get back to you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 mt-20">
          <div>
            <h3 className="text-3xl font-bold mb-8">Contact Information</h3>

            <div className="space-y-6">
              {contactInfo.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-center gap-5 bg-white dark:bg-gray-900 border border-cyan-500/20 rounded-2xl p-5 shadow-sm"
                >
                  <div className="bg-cyan-500 text-black p-4 rounded-full">
                    <Icon size={22} />
                  </div>

                  <div>
                    <p className="text-slate-500 dark:text-gray-400 text-sm">
                      {label}
                    </p>
                    <p className="font-semibold">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-5 mt-10">
              <a
                href="https://github.com/ozoikevictor"
                target="_blank"
                rel="noreferrer"
                className="bg-white dark:bg-gray-800 p-4 rounded-full hover:bg-cyan-500 hover:text-black transition border border-slate-200 dark:border-transparent"
              >
                <FaGithub size={22} />
              </a>

              <a
                href="https://www.linkedin.com/in/victor-ozoike-65394b390/"
                target="_blank"
                rel="noreferrer"
                className="bg-white dark:bg-gray-800 p-4 rounded-full hover:bg-cyan-500 hover:text-black transition border border-slate-200 dark:border-transparent"
              >
                <FaLinkedin size={22} />
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-900 border border-cyan-500/20 p-8 rounded-2xl shadow-sm"
          >
            <h3 className="text-3xl font-bold mb-8">Send Message</h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Your Name"
                className="w-full bg-slate-100 dark:bg-black border border-slate-300 dark:border-gray-700 rounded-xl p-4 outline-none focus:border-cyan-400"
              />

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="Your Email"
                className="w-full bg-slate-100 dark:bg-black border border-slate-300 dark:border-gray-700 rounded-xl p-4 outline-none focus:border-cyan-400"
              />

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Your Message"
                className="w-full bg-slate-100 dark:bg-black border border-slate-300 dark:border-gray-700 rounded-xl p-4 outline-none focus:border-cyan-400"
              />

              <button
                type="submit"
                disabled={status === "sending"}
                className="bg-cyan-500 text-black px-8 py-4 rounded-xl font-bold hover:bg-cyan-400 transition disabled:opacity-50"
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>

              {status === "sent" && (
                <p className="text-cyan-600 dark:text-cyan-400 mt-4">
                  Message sent successfully. I will reply soon.
                </p>
              )}

              {status === "error" && (
                <p className="text-red-600 dark:text-red-300 mt-4">
                  {errorMessage} You can also email me directly at
                  ozoikevictor@gmail.com.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
