"use client";

import React from "react";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Owner, Rajesh Electronics & Retail",
      content: "BillingCorner has completely transformed how we handle our retail store billing. Generating GST invoices used to take us 5 minutes; now it takes 15 seconds. The real-time inventory count checks have also saved us from running out of popular stocks.",
      rating: 5,
      industry: "Retailer",
    },
    {
      name: "Sneha Patel",
      role: "Founder, Patel Distributors",
      content: "We manage over 1,500 products across wholesale distribution. Before BillingCorner, bulk uploads and calculation errors were a massive headache. The platform's Excel import tools and automated calculations saved us hours of stress.",
      rating: 5,
      industry: "Wholesaler & Distributor",
    },
    {
      name: "Vikram Malhotra",
      role: "Managing Director, Malhotra & Sons Enterprises",
      content: "Excellent software! The multi-user access is secure, allowing our billing operators to log sales while keeping audit controls restricted to our accountants. Plus, the automated outstanding balance alerts improved collections by 30%.",
      rating: 5,
      industry: "Service Provider",
    },
    {
      name: "Ananya Sen",
      role: "Operations Manager, Global Tech Supplies",
      content: "I manage operations on the go, and the mobile responsiveness is fantastic. I can check net sales dashboards, update product prices, and share transaction invoices via WhatsApp right from my phone. Highly recommend it!",
      rating: 5,
      industry: "eCommerce & Wholesale",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-primary mb-3 block">
            Customer Testimonials
          </span>
          <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
            Loved by Thousands of Businesses
          </h3>
          <p className="mt-4 text-lg text-slate-600">
            Hear from small business owners, retailers, and service providers who have streamlined their billing operations with BillingCorner.
          </p>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-100/80 shadow-sm relative flex flex-col justify-between hover:shadow-md hover:border-slate-200 transition-all duration-300"
            >
              {/* Rating stars */}
              <div>
                <div className="flex items-center space-x-1 text-amber-400 mb-4">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current shrink-0" />
                  ))}
                </div>
                {/* Content */}
                <p className="text-slate-700 italic text-sm sm:text-base leading-relaxed mb-6">
                  "{test.content}"
                </p>
              </div>

              {/* Author footer */}
              <div className="flex items-center justify-between border-t border-slate-200/50 pt-4 mt-auto">
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    {test.name}
                  </h4>
                  <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                    {test.role}
                  </p>
                </div>
                <span className="text-[10px] sm:text-xs font-bold text-primary bg-primary-light border border-primary/10 px-2.5 py-1 rounded-full uppercase tracking-wider shrink-0 select-none">
                  Verified {test.industry}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
