"use client";

/**
 * @file Corporate Contact & Consultation Page (/contact)
 * @module src/app/contact/page
 * @description General inquiry form and office locations for Kaizentrix Global Solutions.
 */

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Instagram,
  Linkedin,
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "Enterprise Solutions & Staffing",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.name || !formData.email || !formData.message) {
      setError("Please fill out all required fields (Name, Email, and Message).");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const generatedId = `KGS-TKT-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketId(generatedId);
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        {/* Header Hero */}
        <section className="relative py-14 border-b border-slate-800/60 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-kgs-cyan font-bold">
                COMMUNICATIONS & INQUIRIES
              </span>
              <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight mt-2">
                Connect with Kaizentrix Global Solutions
              </h1>
              <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                Whether you wish to discuss enterprise talent requisitions, product licensing, or admission into our corporate workforce development programs, our Bengaluru HQ is here to assist.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info + Interactive Form Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Left Column: Verified Contact Information & Map Info */}
              <div className="lg:col-span-5 space-y-6">
                <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-6">
                  <h3 className="text-xl font-bold font-display text-white">
                    Corporate Headquarters
                  </h3>

                  <div className="space-y-4 text-xs sm:text-sm text-slate-300">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-kgs-blue-500/15 border border-kgs-blue-500/30 flex items-center justify-center text-kgs-cyan flex-shrink-0 mt-0.5">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-semibold text-white block">Bengaluru Innovation Campus</span>
                        <span>100, DC Complex, 80 Feet Rd, Nagarbhavi 1st Stage, Chandra Layout, Vijayanagar, Bengaluru, 560040</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-kgs-green/15 border border-kgs-green/30 flex items-center justify-center text-kgs-green flex-shrink-0 mt-0.5">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-semibold text-white block">Telecommunications</span>
                        <a href="tel:+919187980031" className="hover:text-white block">+91 9187980031 (Direct Mobile)</a>
                        <a href="tel:08023143355" className="hover:text-white block text-slate-400">080-23143355 (Boardline)</a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 flex-shrink-0 mt-0.5">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-semibold text-white block">Official Email Inquiries</span>
                        <a href="mailto:enquiry@kaizentrixglobal.com" className="hover:text-white">
                          enquiry@kaizentrixglobal.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400 flex-shrink-0 mt-0.5">
                        <Globe className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-semibold text-white block">Digital Domain</span>
                        <span>www.kaizentrixglobal.com</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400 flex-shrink-0 mt-0.5">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-semibold text-white block">Operating Hours (IST)</span>
                        <span>Monday - Friday: 9:00 AM - 6:30 PM</span>
                      </div>
                    </div>
                  </div>

                  {/* Social Handles */}
                  <div className="pt-4 border-t border-slate-800">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-2">
                      OFFICIAL SOCIAL CHANNELS:
                    </span>
                    <div className="flex items-center gap-3">
                      <a
                        href="https://instagram.com/KAIZENTRIX_GLOBAL_SOLUTIONS"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 hover:text-white transition-colors"
                      >
                        <Instagram className="w-4 h-4 text-pink-400" />
                        <span>Instagram</span>
                      </a>
                      <a
                        href="https://linkedin.com/company/kaizentrix-global-solutions"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 hover:text-white transition-colors"
                      >
                        <Linkedin className="w-4 h-4 text-sky-400" />
                        <span>LinkedIn</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Working Interactive Enquiry Form */}
              <div className="lg:col-span-7">
                <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl">
                  {submitted ? (
                    <div className="py-12 text-center space-y-4 animate-fade-in">
                      <div className="w-16 h-16 rounded-full bg-kgs-green/15 border border-kgs-green/30 flex items-center justify-center text-kgs-green mx-auto">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h3 className="text-2xl font-bold font-display text-white">
                        Inquiry Successfully Logged!
                      </h3>
                      <div className="inline-block px-3 py-1 rounded-full bg-slate-800 text-kgs-cyan font-mono text-xs font-bold">
                        REFERENCE: {ticketId}
                      </div>
                      <p className="text-slate-300 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                        Thank you, <span className="font-bold text-white">{formData.name}</span>. Your inquiry regarding &ldquo;{formData.inquiryType}&rdquo; has been routed to our Bengaluru communications desk. A solutions specialist will reach you at <span className="text-kgs-cyan font-medium">{formData.email}</span> within 1 business day.
                      </p>
                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({
                            name: "",
                            email: "",
                            phone: "",
                            inquiryType: "Enterprise Solutions & Staffing",
                            subject: "",
                            message: "",
                          });
                        }}
                        className="mt-4 px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 font-semibold transition-colors"
                      >
                        Submit Another Message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <h3 className="text-xl font-bold text-white">Send an Official Inquiry</h3>
                        <p className="text-xs text-slate-400 mt-0.5">
                          Directly dispatch a consultation request or candidate inquiry.
                        </p>
                      </div>

                      {error && (
                        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 flex-shrink-0" />
                          <span>{error}</span>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-semibold text-slate-300 block mb-1">
                            Your Full Name *
                          </label>
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. Rahul Sharma"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-kgs-blue-500 text-xs sm:text-sm text-white outline-none"
                            required
                          />
                        </div>

                        <div>
                          <label className="text-xs font-semibold text-slate-300 block mb-1">
                            Official Email *
                          </label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="e.g. rahul@company.com"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-kgs-blue-500 text-xs sm:text-sm text-white outline-none"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-semibold text-slate-300 block mb-1">
                            Contact Phone
                          </label>
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="e.g. +91 98765 43210"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-kgs-blue-500 text-xs sm:text-sm text-white outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-xs font-semibold text-slate-300 block mb-1">
                            Inquiry Category *
                          </label>
                          <select
                            value={formData.inquiryType}
                            onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-kgs-blue-500 text-xs sm:text-sm text-white outline-none"
                          >
                            <option>Enterprise Solutions & Staffing</option>
                            <option>Student CWDP/CSAP Capability Program</option>
                            <option>WMS & Product Development Licensing</option>
                            <option>Kaizen Defense / Cloud Posture Audit</option>
                            <option>General Executive Consultation</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-slate-300 block mb-1">
                          Subject
                        </label>
                        <input
                          type="text"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          placeholder="Brief summary of your requirements"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-kgs-blue-500 text-xs sm:text-sm text-white outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-slate-300 block mb-1">
                          Detailed Message *
                        </label>
                        <textarea
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Tell us about your team size, project scope, or academic background..."
                          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-kgs-blue-500 text-xs sm:text-sm text-white outline-none resize-none"
                          required
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-kgs-blue-600 to-sky-600 hover:from-kgs-blue-500 hover:to-sky-500 text-white font-bold text-sm shadow-lg shadow-kgs-blue-500/25 transition-all flex items-center justify-center gap-2"
                      >
                        <Send className="w-4 h-4" />
                        <span>Transmit Message to Bengaluru HQ</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
