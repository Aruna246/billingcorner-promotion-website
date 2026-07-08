"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";
import confetti from "canvas-confetti";

export default function CTASection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleScrollToContact = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email) {
      setStatus("error");
      setErrorMsg("Please enter your email address.");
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
        particleCount: 100,
        spread: 60,
        origin: { y: 0.8 }
      });
    }, 1200);
  };

  return (
    <section className="py-20 bg-slate-950 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-3xl opacity-60 -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-tr from-slate-900/90 to-slate-900/50 border border-slate-800 p-8 sm:p-14 rounded-3xl"
        >
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-tight leading-tight">
            Ready to Simplify Your <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Business Billing?
            </span>
          </h3>
          <p className="mt-4 text-sm sm:text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
            Join thousands of smart retailers, wholesalers, and distributors who trust BillingCorner to automate invoices, track payments, and manage inventory.
          </p>

          {/* Action buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <button
              onClick={handleScrollToContact}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-sm font-bold bg-primary hover:bg-primary-hover text-white transition-all shadow-md shadow-primary/20 cursor-pointer"
            >
              Start with just ₹1
            </button>
            <button
              onClick={handleScrollToContact}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-sm font-bold bg-slate-850 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 transition-all cursor-pointer"
            >
              Schedule Demo
            </button>
          </div>

          {/* Newsletter / Email capturing */}
          <div className="mt-12 pt-10 border-t border-slate-800/80 max-w-md mx-auto">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
              Get Billing Tips & Product Updates
            </h4>

            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-950/40 border border-emerald-900 text-emerald-300 p-4 rounded-xl flex items-center justify-center space-x-2 text-xs"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Subscribed successfully! Thank you for joining our newsletter.</span>
                </motion.div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2.5">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="email"
                      placeholder="Enter your business email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-primary focus:border-transparent transition-all"
                    />
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full sm:w-auto shrink-0 bg-primary hover:bg-primary-hover text-white px-5 py-3 rounded-xl font-semibold text-xs transition-colors flex items-center justify-center disabled:opacity-50 cursor-pointer"
                    >
                      {status === "loading" ? "Subscribing..." : "Subscribe"}
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </button>
                  </div>
                  {status === "error" && (
                    <div className="flex items-center space-x-1.5 text-rose-500 text-[10px] text-left px-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}
                </form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
