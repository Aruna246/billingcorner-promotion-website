"use client";

import React from "react";
import { Check, Info } from "lucide-react";
import { motion } from "framer-motion";

export default function Pricing() {
  const plans = [
    {
      name: "Silver",
      description: "Perfect for getting started.",
      originalPrice: "₹1,799",
      discount: "Save 72.26%",
      price: "₹499",
      period: "/ year",
      taxInfo: "+ 18% GST",
      features: [
        "Manage up to 2 businesses",
        "Access for 1 admin",
        "Access for 3 team members",
        "No advertisements",
        "Customer invoice (Multiple format)",
        "Advanced filters & reports",
        "Rack management",
        "Warranty management (Brand & Seller)",
        "Shipping management",
        "POS billing (Android, Web, iOS)",
        "Barcode and Scan",
      ],
      recommended: false,
      ctaText: "Select Silver Plan",
    },
    {
      name: "Gold",
      description: "Best for growing businesses.",
      originalPrice: "₹6,999",
      discount: "Save 78.58%",
      price: "₹1,499",
      period: "/ year",
      taxInfo: "+ 18% GST",
      features: [
        "Manage up to 5 businesses",
        "Access for 1 admin",
        "Access for 5 team members",
        "No advertisements",
        "Customer invoice (Multiple format)",
        "Advanced filters & reports",
        "Rack management",
        "Warranty management (Brand & Seller)",
        "Shipping management",
        "POS billing (Android, Web, iOS, Desktop)",
        "Barcode generation & printing",
      ],
      recommended: true,
      ctaText: "Select Gold Plan",
    },
  ];

  const handleScrollToContact = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-primary mb-3 block">
            Pricing Plans
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
            Choose Your Plan
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Available Plans. No hidden fees, no long-term contracts.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-4xl mx-auto px-2">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex flex-col justify-between p-8 sm:p-10 rounded-3xl border transition-all duration-300 ${plan.recommended
                  ? "bg-slate-900 text-white border-slate-900 shadow-xl lg:scale-105 z-10 custom-shadow"
                  : "bg-white text-slate-800 border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-md"
                }`}
            >
              {/* Highlight Banner */}
              {plan.recommended && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 text-[10px] font-black uppercase tracking-widest px-4.5 py-1.5 rounded-full shadow-lg">
                  Premium Choice
                </span>
              )}

              <div>
                {/* Plan Name & Desc */}
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-2xl font-semibold tracking-tight">{plan.name}</h4>
                  <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full ${plan.recommended ? "bg-amber-400/20 text-amber-300" : "bg-emerald-100 text-emerald-800"
                    }`}>
                    {plan.discount}
                  </span>
                </div>
                <p className={`text-xs mb-8 leading-relaxed ${plan.recommended ? "text-slate-400" : "text-slate-500"}`}>
                  {plan.description}
                </p>

                {/* Plan Pricing */}
                <div className="mb-8 border-b pb-6 border-slate-100/10">
                  <div className="flex items-baseline gap-2">
                    <span className={`text-sm font-semibold line-through ${plan.recommended ? "text-slate-500" : "text-slate-400"}`}>
                      {plan.originalPrice}
                    </span>
                    <span className="text-4xl sm:text-3xl font-black tracking-tight text-gradient">
                      {plan.price}
                    </span>
                    <span className={`text-xs font-bold ${plan.recommended ? "text-slate-400" : "text-slate-500"}`}>
                      {plan.period}
                    </span>
                  </div>
                  <div className={`text-[10px] font-bold mt-1.5 ${plan.recommended ? "text-slate-400" : "text-slate-500"}`}>
                    {plan.taxInfo}
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-4">
                  <div className={`text-[10px] font-black uppercase tracking-wider ${plan.recommended ? "text-slate-400" : "text-slate-500"}`}>
                    Features included:
                  </div>
                  <ul className="space-y-3.5">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start text-xs sm:text-sm">
                        <Check className={`w-4 h-4 shrink-0 mr-2.5 mt-0.5 ${plan.recommended ? "text-amber-400" : "text-primary"}`} />
                        <span className={plan.recommended ? "text-slate-300" : "text-slate-600"}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-10">
                <button
                  onClick={handleScrollToContact}
                  className={`w-full py-4 px-6 rounded-2xl font-bold transition-all transform active:scale-98 cursor-pointer text-sm shadow-md ${plan.recommended
                      ? "bg-primary hover:bg-primary-hover text-white shadow-primary/20 hover:shadow-primary/30"
                      : "bg-slate-900 hover:bg-slate-800 text-white shadow-slate-900/10 hover:shadow-slate-900/20"
                    }`}
                >
                  {plan.ctaText}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
