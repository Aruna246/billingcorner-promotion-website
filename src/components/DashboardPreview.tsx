"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  FileText,
  Package,
  Layers,
  ArrowRight,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Search,
  Check
} from "lucide-react";
import confetti from "canvas-confetti";
import { HiH3 } from "react-icons/hi2";

export default function DashboardPreview() {
  const [activeTab, setActiveTab] = useState<"sales" | "invoices" | "inventory" | "payments">("sales");
  const [timeRange, setTimeRange] = useState<"weekly" | "monthly">("monthly");
  const [invoiceSearch, setInvoiceSearch] = useState("");
  const [invoices, setInvoices] = useState([
    { id: "INV-0891", customer: "Acme Distributors", amount: 12490, date: "16 Jun 2026", status: "Pending", type: "Tax Invoice" },
    { id: "INV-0890", customer: "Globex Corporation", amount: 8900, date: "15 Jun 2026", status: "Paid", type: "Retail Invoice" },
    { id: "INV-0889", customer: "Umbrella Corp Ltd", amount: 24500, date: "14 Jun 2026", status: "Overdue", type: "Tax Invoice" },
    { id: "INV-0888", customer: "Stark Enterprises", amount: 62000, date: "12 Jun 2026", status: "Paid", type: "Tax Invoice" },
    { id: "INV-0887", customer: "Wayne Enterprises", amount: 15400, date: "11 Jun 2026", status: "Paid", type: "Retail Invoice" },
  ]);

  const toggleInvoiceStatus = (id: string) => {
    setInvoices(prev =>
      prev.map(inv => {
        if (inv.id === id && inv.status !== "Paid") {
          confetti({
            particleCount: 40,
            spread: 40,
            origin: { y: 0.6 }
          });
          return { ...inv, status: "Paid" };
        }
        return inv;
      })
    );
  };

  const filteredInvoices = invoices.filter(inv =>
    inv.customer.toLowerCase().includes(invoiceSearch.toLowerCase()) ||
    inv.id.toLowerCase().includes(invoiceSearch.toLowerCase())
  );

  // Chart coordinate mock values
  const salesData = {
    weekly: {
      points: "10,130 80,110 150,150 220,80 290,120 360,60 430,70 500,40",
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      values: ["₹12k", "₹15k", "₹900", "₹21k", "₹16k", "₹28k", "₹34k"]
    },
    monthly: {
      points: "10,140 80,120 150,130 220,90 290,70 360,50 430,60 500,30",
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
      values: ["₹12k", "₹15k", "14k", "₹22k", "₹28k", "₹34k", "₹31k", "₹42k"]
    }
  };

  const currentChart = timeRange === "weekly" ? salesData.weekly : salesData.monthly;

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-primary mb-3 block">
            Product Walkthrough
          </span>
          <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
            Take Control of Your Billing Experience
          </h3>
          <p className="mt-4 text-lg text-slate-600">
            Interactive dashboard preview. Experience how BillingCorner simplifies analytics, inventory control, and invoice processing.
          </p>
        </div>

        {/* Dashboard Mockup Container */}
        <div className="relative glassmorphism rounded-3xl p-3 sm:p-5 shadow-2xl border border-slate-200/80 max-w-5xl mx-auto">
          {/* Top Window Bar decorations */}
          <div className="flex items-center space-x-2 px-3 pb-4 border-b border-slate-200">
            <div className="w-3 h-3 rounded-full bg-rose-400" />
            <div className="w-3 h-3 rounded-full bg-amber-400" />
            <div className="w-3 h-3 rounded-full bg-emerald-400" />
            <span className="text-xs text-slate-400 ml-4 font-semibold select-none">billingcorner.com/dashboard</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5">
            {/* Sidebar Controls */}
            <div className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-3 lg:pb-0 border-b lg:border-b-0 lg:border-r border-slate-200/80 pr-0 lg:pr-6 whitespace-nowrap">
              <button
                onClick={() => setActiveTab("sales")}
                className={`flex items-center space-x-2.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all w-full text-left cursor-pointer ${activeTab === "sales"
                  ? "bg-primary text-white shadow-md shadow-primary/15"
                  : "text-slate-600 hover:bg-slate-100"
                  }`}
              >
                <TrendingUp className="w-4 h-4 shrink-0" />
                <span>Sales Overview</span>
              </button>
              <button
                onClick={() => setActiveTab("invoices")}
                className={`flex items-center space-x-2.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all w-full text-left cursor-pointer ${activeTab === "invoices"
                  ? "bg-primary text-white shadow-md shadow-primary/15"
                  : "text-slate-600 hover:bg-slate-100"
                  }`}
              >
                <FileText className="w-4 h-4 shrink-0" />
                <span>Recent Invoices</span>
              </button>
              <button
                onClick={() => setActiveTab("inventory")}
                className={`flex items-center space-x-2.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all w-full text-left cursor-pointer ${activeTab === "inventory"
                  ? "bg-primary text-white shadow-md shadow-primary/15"
                  : "text-slate-600 hover:bg-slate-100"
                  }`}
              >
                <Package className="w-4 h-4 shrink-0" />
                <span>Inventory Alerts</span>
              </button>
              <button
                onClick={() => setActiveTab("payments")}
                className={`flex items-center space-x-2.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all w-full text-left cursor-pointer ${activeTab === "payments"
                  ? "bg-primary text-white shadow-md shadow-primary/15"
                  : "text-slate-600 hover:bg-slate-100"
                  }`}
              >
                <Layers className="w-4 h-4 shrink-0" />
                <span>Payment Channels</span>
              </button>
            </div>

            {/* Dashboard Content Screen */}
            <div className="lg:col-span-9 min-h-[360px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {activeTab === "sales" && (
                  <motion.div
                    key="sales"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6 flex-grow"
                  >
                    {/* Top Sales Stats Mini-grid */}
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-white p-4 border rounded-2xl shadow-sm">
                        <div className="text-[10px] sm:text-xs text-slate-400 font-semibold uppercase tracking-wider">Net Sales</div>
                        <div className="text-lg sm:text-2xl font-bold text-slate-800 mt-1">₹45,290.00</div>
                        <div className="text-[10px] text-emerald-600 flex items-center mt-1">
                          <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> +14.2% this mo
                        </div>
                      </div>
                      <div className="bg-white p-4 border rounded-2xl shadow-sm">
                        <div className="text-[10px] sm:text-xs text-slate-400 font-semibold uppercase tracking-wider">Taxes Collected</div>
                        <div className="text-lg sm:text-2xl font-bold text-slate-800 mt-1">₹8,152.20</div>
                        <div className="text-[10px] text-emerald-600 flex items-center mt-1">
                          <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> GST Summary Ready
                        </div>
                      </div>
                      <div className="bg-white p-4 border rounded-2xl shadow-sm">
                        <div className="text-[10px] sm:text-xs text-slate-400 font-semibold uppercase tracking-wider">Unpaid Dues</div>
                        <div className="text-lg sm:text-2xl font-bold text-rose-600 mt-1">₹3,450.00</div>
                        <div className="text-[10px] text-rose-500 flex items-center mt-1">
                          <TrendingDown className="w-3.5 h-3.5 mr-0.5" /> -4.5% decrease
                        </div>
                      </div>
                    </div>

                    {/* Chart panel */}
                    <div className="bg-white p-5 border rounded-2xl shadow-sm flex-grow">
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-bold text-slate-800 text-sm">Revenue Distribution</span>
                        <div className="flex border rounded-lg overflow-hidden text-xs">
                          <button
                            onClick={() => setTimeRange("weekly")}
                            className={`px-3 py-1 cursor-pointer font-medium ${timeRange === "weekly" ? "bg-primary text-white" : "text-slate-600 bg-slate-50"}`}
                          >
                            Weekly
                          </button>
                          <button
                            onClick={() => setTimeRange("monthly")}
                            className={`px-3 py-1 cursor-pointer font-medium ${timeRange === "monthly" ? "bg-primary text-white" : "text-slate-600 bg-slate-50"}`}
                          >
                            Monthly
                          </button>
                        </div>
                      </div>

                      {/* SVG Line Graph */}
                      <div className="relative h-44 w-full">
                        <svg className="w-full h-full" viewBox="0 0 500 160" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
                              <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          {/* Grid lines */}
                          <line x1="0" y1="40" x2="500" y2="40" stroke="#f1f5f9" strokeWidth="1" />
                          <line x1="0" y1="80" x2="500" y2="80" stroke="#f1f5f9" strokeWidth="1" />
                          <line x1="0" y1="120" x2="500" y2="120" stroke="#f1f5f9" strokeWidth="1" />

                          {/* Gradient area */}
                          <path
                            d={`M 10,160 L 10,${currentChart.points.split(" ")[0].split(",")[1]} L ${currentChart.points} L 500,160 Z`}
                            fill="url(#chartGradient)"
                          />
                          {/* Line */}
                          <motion.path
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.8 }}
                            d={`M ${currentChart.points}`}
                            fill="none"
                            stroke="#2563eb"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                          />
                        </svg>

                        {/* Labels row */}
                        <div className="flex justify-between items-center pt-2 text-[10px] text-slate-400 font-bold px-1 select-none">
                          {currentChart.labels.map((lbl, idx) => (
                            <div key={idx} className="text-center w-full">{lbl}</div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "invoices" && (
                  <motion.div
                    key="invoices"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4 flex-grow"
                  >
                    {/* Search and Action Row */}
                    <div className="flex items-center space-x-3 bg-white border px-3 py-2 rounded-xl shadow-sm">
                      <Search className="w-4 h-4 text-slate-400 shrink-0" />
                      <input
                        type="text"
                        placeholder="Search invoice number or customer name..."
                        value={invoiceSearch}
                        onChange={(e) => setInvoiceSearch(e.target.value)}
                        className="text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none w-full bg-transparent"
                      />
                    </div>

                    {/* Table */}
                    <div className="bg-white border rounded-2xl shadow-sm overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead>
                            <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 uppercase tracking-wider font-bold">
                              <th className="p-3">Inv ID</th>
                              <th className="p-3">Customer</th>
                              <th className="p-3 text-right">Amount</th>
                              <th className="p-3">Status</th>
                              <th className="p-3 text-center">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredInvoices.map((inv) => (
                              <tr key={inv.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                                <td className="p-3 font-bold text-slate-800">{inv.id}</td>
                                <td className="p-3 font-medium text-slate-600">{inv.customer}</td>
                                <td className="p-3 text-right font-bold text-slate-800">${inv.amount.toLocaleString()}</td>
                                <td className="p-3">
                                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${inv.status === "Paid"
                                    ? "bg-emerald-50 text-emerald-700"
                                    : inv.status === "Pending"
                                      ? "bg-amber-50 text-amber-700"
                                      : "bg-rose-50 text-rose-700"
                                    }`}>
                                    {inv.status === "Paid" && <CheckCircle2 className="w-3 h-3 mr-1" />}
                                    {inv.status === "Pending" && <Clock className="w-3 h-3 mr-1" />}
                                    {inv.status === "Overdue" && <AlertTriangle className="w-3 h-3 mr-1" />}
                                    {inv.status}
                                  </span>
                                </td>
                                <td className="p-3 text-center">
                                  {inv.status !== "Paid" ? (
                                    <button
                                      onClick={() => toggleInvoiceStatus(inv.id)}
                                      className="bg-primary hover:bg-primary-hover text-white px-2 py-1 rounded text-[10px] font-semibold cursor-pointer shadow-sm shadow-primary/10 transition-colors"
                                    >
                                      Mark Paid
                                    </button>
                                  ) : (
                                    <span className="text-emerald-600 text-[10px] font-bold flex items-center justify-center">
                                      <Check className="w-3.5 h-3.5 mr-0.5" /> Settled
                                    </span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "inventory" && (
                  <motion.div
                    key="inventory"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4 flex-grow"
                  >
                    <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-2xl flex items-start space-x-3">
                      <AlertTriangle className="w-5 h-5 shrink-0 text-amber-600 mt-0.5" />
                      <div className="text-xs">
                        <span className="font-bold">Critical Alert:</span> 2 items are below reorder threshold. Generate purchase order drafts automatically inside the inventory panel.
                      </div>
                    </div>

                    <div className="bg-white border rounded-2xl shadow-sm overflow-hidden text-xs">
                      <div className="p-4 border-b font-bold text-slate-800 flex justify-between items-center">
                        <span>Live Stock Levels</span>
                        <span className="text-[10px] text-primary bg-primary-light px-2.5 py-1 rounded-full font-bold">Auto-Sync Enabled</span>
                      </div>
                      <div className="divide-y">
                        <div className="p-3.5 flex justify-between items-center">
                          <div>
                            <div className="font-bold text-slate-800">Ultra-HD Monitor terminals</div>
                            <div className="text-[10px] text-slate-400 mt-0.5">HSN: 84713010 | Tax: 18%</div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-rose-600">4 units left</div>
                            <div className="text-[10px] text-slate-400">Reorder limit: 10</div>
                          </div>
                        </div>
                        <div className="p-3.5 flex justify-between items-center">
                          <div>
                            <div className="font-bold text-slate-800">Barcode Scanners Pro</div>
                            <div className="text-[10px] text-slate-400 mt-0.5">HSN: 84716050 | Tax: 12%</div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-rose-600">2 units left</div>
                            <div className="text-[10px] text-slate-400">Reorder limit: 5</div>
                          </div>
                        </div>
                        <div className="p-3.5 flex justify-between items-center">
                          <div>
                            <div className="font-bold text-slate-800">Thermal Receipt Printers</div>
                            <div className="text-[10px] text-slate-400 mt-0.5">HSN: 84433210 | Tax: 18%</div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-slate-700">86 units left</div>
                            <div className="text-[10px] text-slate-400">Reorder limit: 15</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "payments" && (
                  <motion.div
                    key="payments"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5 flex-grow"
                  >
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div className="bg-white border rounded-2xl p-4 shadow-sm flex flex-col justify-between">
                        <div>
                          <div className="font-bold text-slate-800 mb-1">Direct Bank Transfers</div>
                          <div className="text-slate-400 text-[10px] leading-relaxed">Integrated IMPS, NEFT, and RTGS tracking directly connected to account statements.</div>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded-lg w-max mt-4">Active</span>
                      </div>
                      <div className="bg-white border rounded-2xl p-4 shadow-sm flex flex-col justify-between">
                        <div>
                          <div className="font-bold text-slate-800 mb-1">UPI & QR Code Payouts</div>
                          <div className="text-slate-400 text-[10px] leading-relaxed">Customers scan dynamic QR code generated automatically per invoice with instant checkout.</div>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded-lg w-max mt-4">Active</span>
                      </div>
                    </div>

                    <div className="bg-slate-950 text-slate-300 p-4 rounded-2xl font-mono text-[10px] leading-relaxed shadow-lg">
                      <div className="text-primary font-bold mb-2">// Webhook Payment Listeners</div>
                      <div>[11:57:19] listener.listen(<span className="text-cyan-400">"invoice.payment_successful"</span>)</div>
                      <div>[11:57:22] <span className="text-emerald-400">SUCCESS:</span> Payment of <span className="text-yellow-400">₹8,900.00</span> received for INV-0890</div>
                      <div>[11:57:23] notification.dispatch_sms("Customer: Globex Corporation", "Status: Received")</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bottom Navigation Ribbon */}
              <div className="mt-8 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-400">
                <span> Experience real sandbox simulation</span>
                <span className="font-bold text-slate-500 flex items-center">
                  Get full system access
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
