"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Clock,
  CheckCircle,
  Zap,
  Shield,
  Tag,
  Settings,
  LineChart,
  Headphones
} from "lucide-react";

export default function WhyChooseUs() {
  const benefits = [
    {
      title: "Save Time",
      description: "Automate invoice generation and sending, freeing up hours every week.",
      icon: Clock,
      color: "text-blue-600 bg-blue-50",
    },
    {
      title: "Reduce Errors",
      description: "Avoid manual calculation errors with our precise GST-calculating system.",
      icon: CheckCircle,
      color: "text-emerald-600 bg-emerald-50",
    },
    {
      title: "Increase Productivity",
      description: "Manage client details, stocks, and bills from one single workspace.",
      icon: Zap,
      color: "text-amber-600 bg-amber-50",
    },
    {
      title: "Secure Data",
      description: "Enterprise-grade encryption and cloud backup ensure your files are safe.",
      icon: Shield,
      color: "text-rose-600 bg-rose-50",
    },
    {
      title: "Affordable Pricing",
      description: "Competitive pricing options designed to grow along with your startup size.",
      icon: Tag,
      color: "text-purple-600 bg-purple-50",
    },
    {
      title: "Easy Setup",
      description: "Get started in less than 5 minutes. No complex training required.",
      icon: Settings,
      color: "text-cyan-600 bg-cyan-50",
    },
    {
      title: "Scalable Growth",
      description: "Supports multi-store features and high transaction quantities as you grow.",
      icon: LineChart,
      color: "text-teal-600 bg-teal-50",
    },
    {
      title: "Reliable Support",
      description: "Our dedicated support team is available 24/7 to solve your queries.",
      icon: Headphones,
      color: "text-indigo-600 bg-indigo-50",
    },
  ];

  return (
    <section id="benefits" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Visual Background Accent */}
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Heading and CTA context */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary-light px-3 py-1.5 rounded-full">
              Why Choose BillingCorner
            </span>
            <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight">
              Designed to Empower Small and Growing Businesses
            </h3>
            <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
              We understand the challenges of managing sales, GST compliance, and client dues. BillingCorner is built specifically to eliminate manual bottlenecks, improve cash flows, and scale operations seamlessly.
            </p>
            <div className="pt-4">
              <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm flex items-start space-x-4">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Affordable Plans Starting at ₹1</h4>
                  <p className="text-slate-500 text-sm mt-1">Get started with BillingCorner for just ₹1. Choose the Silver or Gold annual plan that best fits your business needs.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Benefits Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="bg-white p-5 rounded-2xl border border-slate-100 hover:border-slate-200 transition-all shadow-sm hover:shadow-md flex space-x-4 items-start group"
                >
                  <div className={`p-3 rounded-xl ${benefit.color} shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base mb-1 group-hover:text-primary transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
