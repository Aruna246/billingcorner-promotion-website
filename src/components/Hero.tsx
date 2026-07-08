"use client";

import React from "react";
import { CheckCircle2, Shield, Zap, HeartHandshake } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const handleScrollToSection = (e: React.MouseEvent<HTMLButtonElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const badges = [
    { text: "GST Ready", icon: CheckCircle2, color: "text-emerald-500 bg-emerald-50 border-emerald-100" },
    { text: "Secure Cloud Storage", icon: Shield, color: "text-blue-500 bg-blue-50 border-blue-100" },
    { text: "Easy to Use", icon: Zap, color: "text-amber-500 bg-amber-50 border-amber-100" },
    { text: "24/7 Support", icon: HeartHandshake, color: "text-cyan-500 bg-cyan-50 border-cyan-100" },
  ];

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-premium">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-0 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-60 -z-10" />
      <div className="absolute top-1/3 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-secondary/15 rounded-full blur-3xl opacity-60 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          {/* Tagline */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center space-x-2 bg-primary-light border border-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 shadow-sm"
          >
            <span>The All-In-One Billing Suite</span>
          </motion.div>

          {/* Headline */}
          <motion.h3
            variants={itemVariants}
            className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight leading-tight sm:leading-none"
          >
            Smart Billing & Invoicing <br />
            <span className="text-gradient">Software for Growing Businesses</span>
          </motion.h3>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed"
          >
            Simplify billing, manage inventory, track payments, generate GST invoices, and grow your business with BillingCorner.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 px-4"
          >
            <button
              onClick={(e) => handleScrollToSection(e, "#contact")}
              className="w-full sm:w-auto inline-flex items-center justify-center py-4 px-8 rounded-2xl font-bold bg-primary hover:bg-primary-hover text-white text-base transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transform hover:-translate-y-0.5 cursor-pointer"
            >
              Start with just ₹1
            </button>
            <button
              onClick={(e) => handleScrollToSection(e, "#contact")}
              className="w-full sm:w-auto inline-flex items-center justify-center py-4 px-8 rounded-2xl font-bold border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-base transition-all duration-300 shadow-sm cursor-pointer"
            >
              Book Demo
            </button>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            variants={itemVariants}
            className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto px-2"
          >
            {badges.map((badge, index) => (
              <div
                key={index}
                className={`flex items-center space-x-2 px-4 py-3 border rounded-2xl ${badge.color} shadow-sm backdrop-blur-md transition-transform duration-300 hover:scale-[1.03]`}
              >
                <badge.icon className="h-5 w-5 shrink-0" />
                <span className="text-xs sm:text-sm font-bold tracking-tight text-slate-700">
                  {badge.text}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
