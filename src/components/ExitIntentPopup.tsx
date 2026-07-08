"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, CheckCircle2, AlertCircle } from "lucide-react";
import confetti from "canvas-confetti";

export default function ExitIntentPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    // Check if user has already dismissed or completed the popup
    const dismissed = localStorage.getItem("billingcorner-exit-popup-dismissed");
    if (dismissed === "true") return;

    const handleMouseLeave = (e: MouseEvent) => {
      // If the mouse cursor leaves the top boundary of the viewport
      if (e.clientY < 10) {
        setIsOpen(true);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem("billingcorner-exit-popup-dismissed", "true");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setStatus("error");
      setMessage("Please enter your email address.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");

    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setMessage("Awesome! Your discount coupon has been sent to your email.");
      localStorage.setItem("billingcorner-exit-popup-dismissed", "true");
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 }
      });
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          {/* Backdrop Click Dismiss */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-lg overflow-hidden bg-white rounded-3xl shadow-2xl z-10 border border-slate-100"
          >
            {/* Gradient accent bar */}
            <div className="h-2 bg-gradient-to-r from-primary to-secondary" />

            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all focus:outline-none"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8 sm:p-10 text-center">
              {/* Icon Decoration */}
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary-light text-primary mb-6 animate-pulse-slow">
                <Sparkles className="w-7 h-7" />
              </div>

              {/* Text contents */}
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
                Wait! Special Offer Just For You
              </h3>
              <p className="text-slate-600 text-sm sm:text-base mb-6 max-w-sm mx-auto">
                Sign up now and get <span className="font-bold text-primary">20% OFF</span> your BillingCorner annual subscription plus a 14-day free trial.
              </p>

              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 text-emerald-800 p-4 rounded-xl flex items-center justify-center space-x-2 border border-emerald-100"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span className="text-sm font-semibold">{message}</span>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your business email"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-slate-400"
                    />
                  </div>

                  {status === "error" && (
                    <div className="flex items-center space-x-1.5 text-rose-600 text-xs justify-start px-1">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{message}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full py-3 px-6 rounded-xl text-white font-semibold bg-primary hover:bg-primary-hover active:scale-[0.98] transition-all shadow-md shadow-primary/20 flex items-center justify-center disabled:opacity-50"
                  >
                    {status === "loading" ? "Activating discount..." : "Claim 20% Discount"}
                  </button>
                </form>
              )}

              {/* Secondary Close Option */}
              <button
                onClick={handleClose}
                className="mt-5 text-xs font-semibold text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-widest"
              >
                No thanks, I'll pay full price
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
