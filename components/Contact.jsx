"use client"

import { useState } from "react";
import { personalInfo } from "@/data/portfolio";
import { FiMail, FiLinkedin, FiGithub, FiSend } from "react-icons/fi";
import { SectionHeader } from "./About";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-900 px-6 text-white">
      <div className="max-w-5xl mx-auto">

        <SectionHeader label="Get In Touch" title="Contact Me" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Left — Info */}
          <div>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              I'm currently open to new opportunities. Whether you have a
              project in mind, a question, or just want to say hello —
              my inbox is always open!
            </p>

            <div className="space-y-4">
              <ContactLink
                icon={<FiMail />}
                label={personalInfo.email}
                href={`mailto:${personalInfo.email}`}
              />
              <ContactLink
                icon={<FiLinkedin />}
                label="linkedin.com/in/alisha-banka"
                href={personalInfo.linkedin}
              />
              <ContactLink
                icon={<FiGithub />}
                label="github.com/alisha1502"
                href={personalInfo.github}
              />
            </div>
          </div>

          {/* Right — Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400 mb-1 block">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400 mb-1 block">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tell me about your project..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <FiSend />
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {/* Status Messages */}
            {status === "success" && (
              <p className="text-green-400 text-center text-sm">
                ✅ Message sent! I'll get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="text-red-400 text-center text-sm">
                ❌ Something went wrong. Please try again.
              </p>
            )}
          </form>

        </div>
      </div>
    </section>
  );
}

function ContactLink({ icon, label, href }) {
  return (
    <a
    
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 text-gray-400 hover:text-blue-400 transition-colors group"
    >
      <span className="text-blue-500 group-hover:scale-110 transition-transform">
        {icon}
      </span>
      <span className="text-sm">{label}</span>
    </a>
  );
}