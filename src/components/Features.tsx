"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Package,
  Users,
  CreditCard,
  BarChart3,
  Share2,
  Cloud,
  Smartphone
} from "lucide-react";

export default function Features() {
  const features = [
    {
      title: "GST Billing",
      description: "Generate professional, GST-compliant invoices instantly. Support for CGST, SGST, IGST, and HSN/SAC codes.",
      icon: FileText,
      color: "text-blue-600 bg-blue-50 border-blue-100",
      glowColor: "group-hover:shadow-blue-500/10",
    },
    {
      title: "Inventory Management",
      description: "Track stock levels in real-time. Receive low stock alerts and easily manage product details and categories.",
      icon: Package,
      color: "text-cyan-600 bg-cyan-50 border-cyan-100",
      glowColor: "group-hover:shadow-cyan-500/10",
    },
    {
      title: "Customer Management",
      description: "Maintain comprehensive customer history, track balances, and send automated invoice reminders via SMS or Email.",
      icon: Users,
      color: "text-emerald-600 bg-emerald-50 border-emerald-100",
      glowColor: "group-hover:shadow-emerald-500/10",
    },
    {
      title: "Payment Tracking",
      description: "Monitor pending, partial, and completed payments. Generate dynamic payment links and QR codes for faster payouts.",
      icon: CreditCard,
      color: "text-purple-600 bg-purple-50 border-purple-100",
      glowColor: "group-hover:shadow-purple-500/10",
    },
    {
      title: "Reports & Analytics",
      description: "Get valuable business insights with real-time financial reporting, sales tax summaries, and P&L dashboards.",
      icon: BarChart3,
      color: "text-rose-600 bg-rose-50 border-rose-100",
      glowColor: "group-hover:shadow-rose-500/10",
    },
    {
      title: "Multi-user Access",
      description: "Securely collaborate with your team. Assign user-specific permissions for billers, accountants, and managers.",
      icon: Share2,
      color: "text-amber-600 bg-amber-50 border-amber-100",
      glowColor: "group-hover:shadow-amber-500/10",
    },
    {
      title: "Cloud Backup",
      description: "Access your billing data securely from any device. Automatic cloud syncing ensures your files are never lost.",
      icon: Cloud,
      color: "text-indigo-600 bg-indigo-50 border-indigo-100",
      glowColor: "group-hover:shadow-indigo-500/10",
    },
    {
      title: "Mobile Friendly",
      description: "Run your business on the go. Our fully responsive system lets you generate invoices directly from your smartphone.",
      icon: Smartphone,
      color: "text-teal-600 bg-teal-50 border-teal-100",
      glowColor: "group-hover:shadow-teal-500/10",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 70,
        damping: 15,
      },
    },
  };

  return (
    <section id="features" className="py-20 bg-white relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl opacity-50 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-wider text-primary mb-3">
            Powerful Platform Features
          </h2>
          <p className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
            Everything You Need to Run Your Business Billing Efficiently
          </p>
          <p className="mt-4 text-lg text-slate-600">
            Automate tedious billing tasks and focus on expanding your business. We offer tools built specifically to optimize operations.
          </p>
        </div>

        {/* Grid Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className={`group glassmorphism-card p-6 rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${feature.glowColor}`}
              >
                <div className={`inline-flex items-center justify-center p-3 rounded-2xl border ${feature.color} mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
