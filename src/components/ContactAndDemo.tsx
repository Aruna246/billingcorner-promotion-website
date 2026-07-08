"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Mail,
  User,
  Phone,
  Building
} from "lucide-react";
import confetti from "canvas-confetti";

export default function ContactAndDemo() {
  const [activeTab, setActiveTab] = useState<"demo" | "contact">("demo");

  // Form States
  const [demoForm, setDemoForm] = useState({ name: "", email: "", phone: "", business: "", date: "" });
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const { name, email, phone, business, date } = demoForm;
    if (!name || !email || !phone || !business || !date) {
      setStatus("error");
      setErrorMsg("All fields are required to book a demo.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    const phoneRegex = /^[0-9+() -]{10,15}$/;
    if (!phoneRegex.test(phone)) {
      setStatus("error");
      setErrorMsg("Please enter a valid phone number.");
      return;
    }

    setStatus("loading");

    // Simulated API call
    setTimeout(() => {
      setStatus("success");
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.7 }
      });
    }, 1500);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const { name, email, message } = contactForm;
    if (!name || !email || !message) {
      setStatus("error");
      setErrorMsg("All fields are required to send a message.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setStatus("loading");

    // Simulated API call
    setTimeout(() => {
      setStatus("success");
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 }
      });
    }, 1500);
  };

  const resetForm = () => {
    setStatus("idle");
    setErrorMsg("");
    setDemoForm({ name: "", email: "", phone: "", business: "", date: "" });
    setContactForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 bg-white relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Context Info */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary-light px-3 py-1.5 rounded-full">
              Get In Touch
            </span>
            <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight">
              Ready to Accelerate Your Business Growth?
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Book a live 1-on-1 walkthrough with our product specialists, or drop us a query regarding custom integrations. We are here to help your team transition smoothly.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-center space-x-3.5">
                <span className="h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center text-primary font-bold">✉</span>
                <div>
                  <div className="text-xs text-slate-400 font-bold uppercase">Email Support</div>
                  <div className="text-sm font-semibold text-slate-800">support@billingcorner.com</div>
                </div>
              </div>
              <div className="flex items-center space-x-3.5">
                <span className="h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center text-primary font-bold">📞</span>
                <div>
                  <div className="text-xs text-slate-400 font-bold uppercase">Call Sales</div>
                  <div className="text-sm font-semibold text-slate-800">+1 (800) 555-BILL</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Tabbed Lead Forms */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 border border-slate-100 p-6 sm:p-8 rounded-3xl shadow-lg relative overflow-hidden">
              {/* Tab Selector */}
              <div className="flex bg-white border border-slate-100 p-1.5 rounded-2xl mb-8">
                <button
                  onClick={() => { setActiveTab("demo"); resetForm(); }}
                  className={`flex items-center justify-center space-x-2 w-1/2 py-3.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${activeTab === "demo" ? "bg-primary text-white shadow-md shadow-primary/10" : "text-slate-500 hover:text-slate-800"
                    }`}
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Demo</span>
                </button>
                <button
                  onClick={() => { setActiveTab("contact"); resetForm(); }}
                  className={`flex items-center justify-center space-x-2 w-1/2 py-3.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${activeTab === "contact" ? "bg-primary text-white shadow-md shadow-primary/10" : "text-slate-500 hover:text-slate-800"
                    }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </div>

              {/* Form Screens */}
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-10 space-y-6"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mb-2">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-extrabold text-slate-900">Thank you!</h3>
                      <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-sm mx-auto">
                        {activeTab === "demo"
                          ? "Your demo booking is successful. A billing specialist will contact you shortly."
                          : "Your message has been sent successfully. We will reply within 24 hours."}
                      </p>
                    </div>
                    <button
                      onClick={resetForm}
                      className="inline-flex items-center justify-center bg-slate-900 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-slate-800 transition-colors"
                    >
                      Done
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {activeTab === "demo" ? (
                      <form onSubmit={handleDemoSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="relative">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Your Name</label>
                            <div className="relative flex items-center">
                              <User className="absolute left-3 w-4 h-4 text-slate-400" />
                              <input
                                type="text"
                                placeholder="John Doe"
                                value={demoForm.name}
                                onChange={(e) => setDemoForm({ ...demoForm, name: e.target.value })}
                                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                              />
                            </div>
                          </div>
                          <div className="relative">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Business Name</label>
                            <div className="relative flex items-center">
                              <Building className="absolute left-3 w-4 h-4 text-slate-400" />
                              <input
                                type="text"
                                placeholder="Acme Ltd"
                                value={demoForm.business}
                                onChange={(e) => setDemoForm({ ...demoForm, business: e.target.value })}
                                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="relative">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Business Email</label>
                            <div className="relative flex items-center">
                              <Mail className="absolute left-3 w-4 h-4 text-slate-400" />
                              <input
                                type="email"
                                placeholder="john@company.com"
                                value={demoForm.email}
                                onChange={(e) => setDemoForm({ ...demoForm, email: e.target.value })}
                                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                              />
                            </div>
                          </div>
                          <div className="relative">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Phone Number</label>
                            <div className="relative flex items-center">
                              <Phone className="absolute left-3 w-4 h-4 text-slate-400" />
                              <input
                                type="tel"
                                placeholder="+1 (555) 123-4567"
                                value={demoForm.phone}
                                onChange={(e) => setDemoForm({ ...demoForm, phone: e.target.value })}
                                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="relative">
                          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Preferred Date</label>
                          <input
                            type="date"
                            value={demoForm.date}
                            onChange={(e) => setDemoForm({ ...demoForm, date: e.target.value })}
                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                          />
                        </div>

                        {status === "error" && (
                          <div className="flex items-center space-x-1.5 text-rose-600 text-xs py-1">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            <span>{errorMsg}</span>
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={status === "loading"}
                          className="w-full py-3 px-6 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl shadow-md shadow-primary/10 transition-all cursor-pointer flex items-center justify-center disabled:opacity-50"
                        >
                          {status === "loading" ? "Scheduling Demo..." : "Book My Demo Slot"}
                        </button>
                      </form>
                    ) : (
                      <form onSubmit={handleContactSubmit} className="space-y-4">
                        <div className="relative">
                          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Your Name</label>
                          <div className="relative flex items-center">
                            <User className="absolute left-3 w-4 h-4 text-slate-400" />
                            <input
                              type="text"
                              placeholder="John Doe"
                              value={contactForm.name}
                              onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                            />
                          </div>
                        </div>

                        <div className="relative">
                          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Email Address</label>
                          <div className="relative flex items-center">
                            <Mail className="absolute left-3 w-4 h-4 text-slate-400" />
                            <input
                              type="email"
                              placeholder="john@example.com"
                              value={contactForm.email}
                              onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                            />
                          </div>
                        </div>

                        <div className="relative">
                          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Message</label>
                          <textarea
                            rows={4}
                            placeholder="Tell us about your business requirements..."
                            value={contactForm.message}
                            onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                          />
                        </div>

                        {status === "error" && (
                          <div className="flex items-center space-x-1.5 text-rose-600 text-xs py-1">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            <span>{errorMsg}</span>
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={status === "loading"}
                          className="w-full py-3 px-6 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl shadow-md shadow-primary/10 transition-all cursor-pointer flex items-center justify-center disabled:opacity-50"
                        >
                          {status === "loading" ? "Sending message..." : "Send Message"}
                        </button>
                      </form>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
