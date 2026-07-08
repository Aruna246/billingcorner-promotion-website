"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What is BillingCorner?",
      answer: "BillingCorner is an all-in-one cloud-based billing and invoicing platform designed specifically for small businesses, retailers, wholesalers, and service providers. It simplifies invoice generation, customer accounts tracking, payment alerts, and inventory management.",
    },
    {
      question: "Is it GST compliant?",
      answer: "Yes, completely! BillingCorner generates fully GST-compliant tax invoices, automatically handles CGST, SGST, IGST calculations, records HSN/SAC codes, and lets you export detailed summaries to make GST filing fast and error-free.",
    },
    {
      question: "Can I manage inventory?",
      answer: "Absolutely. You can track stocks in real-time, get automatic alerts when items drop below reorder thresholds, upload inventory lists in bulk via Excel, and group products by department or tax rates.",
    },
    {
      question: "Is my data secure?",
      answer: "Data security is our top priority. We use bank-level SSL encryption for data transfer and secure cloud servers with automatic backups, ensuring your business records are always safe and accessible only to authorized accounts.",
    },
    {
      question: "Can multiple users access it?",
      answer: "Yes. Our multi-user plans let you invite employees, accountants, or store managers with distinct levels of access. For example, operators can record bills, while managers retain exclusive access to profits, sales reports, and settings.",
    },
    {
      question: "Is there customer support?",
      answer: "Yes, we offer premium 24/7 customer support via email, phone call, and WhatsApp. Our dedicated support specialists are always ready to assist you with setup, invoice customizing, or bookkeeping inquiries.",
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-slate-50 relative border-y border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-primary mb-3 block">
            Questions & Answers
          </span>
          <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h3>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Have questions about BillingCorner? Check our answers to common questions below. If you need more details, reach out to our team.
          </p>
        </div>

        {/* Accordion container */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden transition-all hover:border-slate-200"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-5 text-left font-bold text-slate-800 hover:text-primary transition-colors focus:outline-none select-none cursor-pointer"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-btn-${index}`}
                >
                  <div className="flex items-center space-x-3 pr-4">
                    <HelpCircle className="h-5 w-5 text-primary/70 shrink-0" />
                    <span className="text-sm sm:text-base">{faq.question}</span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-slate-400 shrink-0 transition-transform duration-300 ${isOpen ? "transform rotate-180 text-primary" : ""
                      }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      aria-labelledby={`faq-btn-${index}`}
                      className="border-t border-slate-50"
                    >
                      <div className="p-5 text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50/50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
