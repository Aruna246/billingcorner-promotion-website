"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, FileText, CheckCircle, Headphones } from "lucide-react";

interface CounterProps {
  value: number;
  suffix?: string;
  decimals?: number;
}

const AnimatedCounter = ({ value, suffix = "", decimals = 0 }: CounterProps) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000; // 2 seconds
    const end = value;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      
      // Easing function (easeOutQuad)
      const easeProgress = progress * (2 - progress);
      const currentValue = start + easeProgress * (end - start);

      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-semibold tabular-nums">
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
};

export default function Stats() {
  const stats = [
    {
      label: "Businesses Served",
      icon: Users,
      value: 5000,
      suffix: "+",
      color: "bg-blue-500",
      textColor: "text-blue-600",
    },
    {
      label: "Invoices Generated",
      icon: FileText,
      value: 100000,
      suffix: "+",
      color: "bg-cyan-500",
      textColor: "text-cyan-600",
    },
    {
      label: "System Uptime",
      icon: CheckCircle,
      value: 99.9,
      suffix: "%",
      decimals: 1,
      color: "bg-emerald-500",
      textColor: "text-emerald-600",
    },
    {
      label: "Customer Support",
      icon: Headphones,
      value: 24,
      suffix: "/7",
      color: "bg-purple-500",
      textColor: "text-purple-600",
    },
  ];

  return (
    <section className="py-12 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center justify-center text-center p-6 bg-white rounded-2xl shadow-sm border border-slate-100 transition-all hover:shadow-md"
              >
                <div className={`p-3 rounded-xl ${stat.textColor} bg-slate-50 mb-4`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="text-2xl sm:text-3xl font-semibold text-slate-800 tracking-tight mb-1">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                </div>
                <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
