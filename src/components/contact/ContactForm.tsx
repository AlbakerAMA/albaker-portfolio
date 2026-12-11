"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { personalData } from "@/data/personal";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Full-Stack Project",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus("error");
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          subject: "Full-Stack Project",
          message: "",
        });
      } else {
        // Fallback to mailto link
        window.location.href = `mailto:${personalData.email}?subject=${encodeURIComponent(
          formData.subject + " from " + formData.name
        )}&body=${encodeURIComponent(formData.message + "\n\nFrom: " + formData.name + " (" + formData.email + ")")}`;
        setStatus("success");
      }
    } catch {
      // Fallback to mailto link if offline or route not reached
      window.location.href = `mailto:${personalData.email}?subject=${encodeURIComponent(
        formData.subject + " from " + formData.name
      )}&body=${encodeURIComponent(formData.message + "\n\nFrom: " + formData.name + " (" + formData.email + ")")}`;
      setStatus("success");
    }
  };

  return (
    <div className="w-full max-w-2xl bg-white/[0.03] border border-white/10 rounded-3xl p-6 sm:p-10 backdrop-blur-md shadow-2xl">
      <div className="mb-8">
        <span className="text-xs uppercase tracking-widest text-thr font-medium">
          Direct Transmission
        </span>
        <h3 className="text-2xl sm:text-3xl font-righteous text-white mt-1">
          Have an idea or opportunity?
        </h3>
        <p className="text-xs sm:text-sm text-white/60 font-light mt-1">
          Fill out the blueprint below or reach out directly. I respond within 24 hours.
        </p>
      </div>

      {status === "success" ? (
        <div className="py-10 flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-300">
          <CheckCircle2 className="w-12 h-12 text-thr mb-4" />
          <h4 className="text-xl font-righteous text-white mb-2">Message Dispatched!</h4>
          <p className="text-sm text-white/70 max-w-md font-light">
            Thank you for reaching out. I'll review your project requirements and connect with you shortly.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-6 text-xs uppercase tracking-wider text-thr hover:text-white transition-colors cursor-pointer underline underline-offset-4"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {status === "error" && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-name" className="text-xs uppercase tracking-wider text-white/50">
                Your Name *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Sarah Connor"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-thr focus:ring-1 focus:ring-thr transition-all"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-email" className="text-xs uppercase tracking-wider text-white/50">
                Your Email *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. sarah@company.com"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-thr focus:ring-1 focus:ring-thr transition-all"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-subject" className="text-xs uppercase tracking-wider text-white/50">
              Inquiry Scope
            </label>
            <select
              id="contact-subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-[#151B18] border border-white/10 text-white text-sm focus:outline-none focus:border-thr transition-all"
            >
              <option value="Full-Stack Web/App Project">Full-Stack Web/App Project</option>
              <option value="AI & Machine Learning Systems">AI & Machine Learning Systems</option>
              <option value="SaaS Architecture & Consulting">SaaS Architecture & Consulting</option>
              <option value="Full-Time / Contract Role">Full-Time / Contract Role</option>
              <option value="General Collaboration">General Collaboration</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-message" className="text-xs uppercase tracking-wider text-white/50">
              Message Details *
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your vision, timeline, and goals..."
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-thr focus:ring-1 focus:ring-thr transition-all resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-2 w-full sm:w-auto self-start inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-thr text-black font-semibold text-sm hover:bg-white transition-colors duration-300 shadow-lg shadow-thr/20 cursor-pointer disabled:opacity-50"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Transmitting...</span>
              </>
            ) : (
              <>
                <span>Send Message</span>
                <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
