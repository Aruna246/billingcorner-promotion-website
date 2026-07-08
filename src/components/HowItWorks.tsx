"use client";

import React from "react";
import { motion } from "framer-motion";
import { UserPlus, PlusCircle, FileSpreadsheet, HandCoins, BarChart3 } from "lucide-react";
import { HiH3 } from "react-icons/hi2";

export default function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Sign Up & Customize Profile",
      description: "Create your free account in 30 seconds. Enter your business details, upload your logo, and configure your GST rates.",
      icon: UserPlus,
      color: "from-blue-500 to-indigo-600",
    },
    {
      step: "02",
      title: "Add Products & Services",
      description: "Import your inventory list in seconds via Excel, or add items individually with HSN/SAC codes, tax rates, and prices.",
      icon: PlusCircle,
      color: "from-cyan-500 to-blue-600",
    },
    {
      step: "03",
      title: "Create & Share Invoices",
      description: "Generate beautiful, GST-compliant invoices. Email, text, or WhatsApp them directly to clients with print options.",
      icon: FileSpreadsheet,
      color: "from-teal-500 to-emerald-600",
    },
    {
      step: "04",
      title: "Receive Payments Seamlessly",
      description: "Accept payments via UPI, Credit/Debit cards, or Net Banking directly using the payments QR code generated on each invoice.",
      icon: HandCoins,
      color: "from-emerald-500 to-green-600",
    },
    {
      step: "05",
      title: "Track Business Growth",
      description: "View real-time reports on outstanding balances, sales statistics, taxes collected, and overall financial health.",
      icon: BarChart3,
      color: "from-indigo-500 to-purple-600",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-secondary/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold uppercase tracking-wider text-primary mb-3 block">
            Simplifying Your Operations
          </span>
          <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
            Get Started in 5 Simple Steps
          </h3>
          <p className="mt-4 text-lg text-slate-600">
            See how easy it is to manage your billing, invoicing, payments, and inventory with BillingCorner. No learning curve required.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative">
          {/* Vertical line - hidden on mobile, centered on desktop */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-slate-200 transform -translate-x-1/2 -z-10 hidden md:block" />

          <div className="space-y-12 md:space-y-24">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row items-stretch md:justify-between relative ${isEven ? "md:flex-row-reverse" : ""
                    }`}
                >
                  {/* Step icon node in center line */}
                  <div className="absolute left-4 md:left-1/2 top-0 transform -translate-x-1/2 z-10 flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-slate-100 text-slate-500 shadow-md">
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${step.color}`} />
                  </div>

                  {/* Left Side (Content Card) */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="w-full md:w-[45%] pl-12 md:pl-0"
                  >
                    <div className="bg-slate-50 hover:bg-slate-100/70 p-6 sm:p-8 rounded-3xl border border-slate-100 hover:border-slate-200 shadow-sm transition-all duration-300 hover:-translate-y-1">
                      {/* Step index & icon */}
                      <div className="flex items-center justify-between mb-4">
                        <span className={`text-4xl font-black bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}>
                          {step.step}
                        </span>
                        <div className={`p-2.5 rounded-xl bg-gradient-to-r ${step.color} text-white`}>
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-slate-900 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>

                  {/* Right Side (Visual Mockup representing the step) */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="w-full md:w-[45%] mt-4 md:mt-0 pl-12 md:pl-0 flex items-center justify-center"
                  >
                    {/* Small preview mockup cards */}
                    {index === 0 && (
                      <div className="w-full max-w-sm p-4 bg-white border border-slate-100 rounded-2xl shadow-sm text-xs space-y-2">
                        <div className="font-bold text-slate-800 text-sm pb-1 border-b">Configure Business Profile</div>
                        <div className="grid grid-cols-2 gap-2">
                          <div><span className="text-slate-400">Business Name</span> <div className="border p-1.5 rounded mt-0.5">BillingCorner Store</div></div>
                          <div><span className="text-slate-400">GSTIN</span> <div className="border p-1.5 rounded mt-0.5">27AAAAA1111A1Z1</div></div>
                        </div>
                        <div className="w-full h-8 bg-primary rounded text-white flex items-center justify-center font-bold">Save & Continue</div>
                      </div>
                    )}
                    {index === 1 && (
                      <div className="w-full max-w-sm p-4 bg-white border border-slate-100 rounded-2xl shadow-sm text-xs space-y-2">
                        <div className="font-bold text-slate-800 text-sm pb-1 border-b">Add New Stock Item</div>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="col-span-2"><span className="text-slate-400">Item Name</span> <div className="border p-1.5 rounded mt-0.5">Premium Billing System</div></div>
                          <div><span className="text-slate-400">GST Rate</span> <div className="border p-1.5 rounded mt-0.5">18%</div></div>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div><span className="text-slate-400">Stock Qty</span> <div className="border p-1.5 rounded mt-0.5">120 units</div></div>
                          <div><span className="text-slate-400">Selling Price</span> <div className="border p-1.5 rounded mt-0.5">$2,499.00</div></div>
                        </div>
                      </div>
                    )}
                    {index === 2 && (
                      <div className="w-full max-w-sm p-4 bg-white border border-slate-100 rounded-2xl shadow-sm text-xs space-y-2">
                        <div className="flex justify-between border-b pb-1 font-bold text-slate-800">
                          <span>TAX INVOICE</span>
                          <span className="text-primary font-black">#BC-2026-004</span>
                        </div>
                        <div className="flex justify-between text-slate-500">
                          <span>Billed To: Acme Corp</span>
                          <span>Date: 16-Jun-2026</span>
                        </div>
                        <div className="space-y-1.5 pt-1">
                          <div className="flex justify-between font-medium"><span>1x Billing Terminal</span> <span>$2,499.00</span></div>
                          <div className="flex justify-between text-[10px] text-slate-400"><span>CGST 9% / SGST 9%</span> <span>$449.82</span></div>
                        </div>
                        <div className="flex justify-between font-bold text-slate-800 pt-1 border-t">
                          <span>Total Amount</span>
                          <span className="text-emerald-600">$2,948.82</span>
                        </div>
                      </div>
                    )}
                    {index === 3 && (
                      <div className="w-full max-w-sm p-4 bg-white border border-slate-100 rounded-2xl shadow-sm text-xs text-center space-y-3">
                        <div className="font-bold text-slate-800">Scan QR Code to Pay</div>
                        <div className="w-24 h-24 bg-slate-100 mx-auto border rounded flex items-center justify-center">
                          {/* Simulated QR Code */}
                          <div className="w-20 h-20 border-2 border-slate-800 p-1 flex flex-wrap gap-0.5">
                            {Array.from({ length: 16 }).map((_, i) => (
                              <div key={i} className={`w-4 h-4 ${i % 3 === 0 || i % 5 === 0 ? "bg-slate-800" : "bg-transparent"}`} />
                            ))}
                          </div>
                        </div>
                        <div className="text-[10px] text-slate-400">Supported: GPay, PhonePe, Paytm, BHIM UPI</div>
                      </div>
                    )}
                    {index === 4 && (
                      <div className="w-full max-w-sm p-4 bg-white border border-slate-100 rounded-2xl shadow-sm text-xs space-y-2">
                        <div className="font-bold text-slate-800 text-sm pb-1 border-b">Sales Analytics Summary</div>
                        <div className="flex space-x-2">
                          <div className="flex-1 border p-2 rounded bg-slate-50">
                            <div className="text-slate-400 text-[10px]">Monthly Sales</div>
                            <div className="text-slate-800 font-bold text-sm">$45,290.00</div>
                          </div>
                          <div className="flex-1 border p-2 rounded bg-slate-50">
                            <div className="text-slate-400 text-[10px]">Pending Dues</div>
                            <div className="text-slate-800 font-bold text-sm text-rose-600">$4,850.00</div>
                          </div>
                        </div>
                        <div className="w-full h-10 flex items-end justify-between px-2 pt-2 border-t">
                          <div className="w-4 h-4 bg-blue-500 rounded-t" />
                          <div className="w-4 h-6 bg-blue-500 rounded-t" />
                          <div className="w-4 h-5 bg-blue-500 rounded-t" />
                          <div className="w-4 h-8 bg-blue-600 rounded-t" />
                        </div>
                      </div>
                    )}
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
