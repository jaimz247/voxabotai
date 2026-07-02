/**
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  MessageSquare, 
  Sparkles, 
  CheckCircle2, 
  X, 
  PhoneCall, 
  Clock, 
  AlertTriangle, 
  Database, 
  Sliders, 
  Check, 
  ChevronRight, 
  User, 
  Building, 
  Phone, 
  Mail, 
  LayoutGrid, 
  ShieldCheck, 
  UtensilsCrossed, 
  HelpCircle, 
  ShoppingBag, 
  RotateCcw,
  Volume2,
  Trash2,
  ListFilter
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

interface FoodBeverageViewProps {
  onBookDemoClick?: () => void;
}

export default function FoodBeverageView({ onBookDemoClick }: FoodBeverageViewProps) {
  const [roiSector, setRoiSector] = useState<'cafe' | 'lounge' | 'distributor'>('lounge');
  // Free Sales Audit Form state
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    phone: '',
    email: '',
    businessType: 'Restaurant/Lounge',
    mainChannel: 'WhatsApp',
    enquiriesCount: '10-50 per day',
    challenge: 'slow replies',
    preferredTime: 'Morning (9AM - 12PM)'
  });

  // Interactive Live Chat Simulator State
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [simulatorStep, setSimulatorStep] = useState(0);
  const [leadCapturedAlert, setLeadCapturedAlert] = useState(false);
  const [simulatedChat, setSimulatedChat] = useState<Array<{ sender: 'customer' | 'ai' | 'alert'; text: string; subText?: string }>>([
    { sender: 'customer', text: "Hello! Do you have 100 cartons of fruit juice available for immediate delivery to our depot in Ikeja?" }
  ]);

  const runSimulationStep = (stepIndex: number) => {
    if (stepIndex === 1) {
      setSimulatedChat(prev => [
        ...prev,
        { sender: 'ai', text: "Yes, we certainly do! We currently have sufficient inventory of premium fruit juices in stock at our warehouse. Could you please confirm the exact varieties you need, the detailed delivery address in Ikeja, and how soon you want them delivered?" }
      ]);
      setSimulatorStep(1);
    } else if (stepIndex === 2) {
      setSimulatedChat(prev => [
        ...prev,
        { sender: 'customer', text: "Great, we need the Citrus Blend and Mango flavors. Delivery is to Plot 24, Joel Ogunnaike Street, GRA Ikeja. We need it this week." },
        { sender: 'ai', text: "Perfect! I have logged your selection. To ensure our sales team confirms bulk pricing discounts and coordinate slot scheduling immediately, please share your full name, business name, and the best email address." }
      ]);
      setSimulatorStep(2);
    } else if (stepIndex === 3) {
      setSimulatedChat(prev => [
        ...prev,
        { sender: 'customer', text: "My name is Mr. Ade, representing Ade Wholesale Gourmet Stores. Email is contact@adestores.ng" },
        { sender: 'ai', text: "Thank you, Mr. Ade! Your quotation request has been compiled and instantly dispatched directly to our sales coordinator. They will reach out to you within the hour on your WhatsApp number with our wholesale price sheet and delivery schedule!" },
        { sender: 'alert', text: "🔥 HOT LEAD CAPTURED. SALES TEAM INSTANTLY NOTIFIED.", subText: "Name: Mr. Ade | Company: Ade Wholesale Gourmet | Product: Fruit juice bulk (Citrus & Mango) | Quantity: 100 cartons | Location: GRA Ikeja | Urgency: This week" }
      ]);
      setSimulatorStep(3);
      setLeadCapturedAlert(true);
    }
  };

  const resetSimulation = () => {
    setSimulatedChat([
      { sender: 'customer', text: "Hello! Do you have 100 cartons of fruit juice available for immediate delivery to our depot in Ikeja?" }
    ]);
    setSimulatorStep(0);
    setLeadCapturedAlert(false);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    window.scrollTo({
      top: document.getElementById('audit-success-box')?.offsetTop || 200,
      behavior: 'smooth'
    });
  };

  const useCases = [
    {
      title: "For Distributors & Wholesalers",
      trigger: "A bulk buyer asks for price list, product availability, carton pricing, delivery status, or supply terms.",
      action: "Voxabot collects the product types, target quantities, location, and customer urgency, then triggers a hot sales lead alert directly to your reps."
    },
    {
      title: "For Restaurants, Lounges & Cafés",
      trigger: "Customers message to view the menu, book a VIP table tonight, ask about reservation slots, or order food.",
      action: "Voxabot shares the latest menu, logs customer counts and preferred timing slots, answers FAQ queries, and coordinates with kitchen staff."
    },
    {
      title: "For Bakeries & Cloud Kitchens",
      trigger: "A client contacts you on Instagram DM or WhatsApp asking if a customized celebration cake or bulk platter is ready.",
      action: "Voxabot answers FAQs, confirms pricing templates, shares portfolio items, and gets payment confirmation parameters instantly."
    },
    {
      title: "For Importers & Manufacturers",
      trigger: "A prospective retail dealer asks about minimum order values (MOQs), partnership agreements, or dealership terms.",
      action: "Voxabot answers general FAQs, qualifies their business scale (retail vs wholesale), holds company details, and alerts administrative managers."
    }
  ];

  const beforeAfterTransform = {
    before: [
      "A customer messages your food brand or lounge.",
      "Your sales representatives or waiters are busy.",
      "The customer waits 45+ minutes for menu reply or price sheet.",
      "The customer gets impatient and orders from a competitor instead.",
      "No customer database, CRM entry, or lead log is ever created.",
      "Zero follow-up. Lost opportunities buried in endless messy chats."
    ],
    after: [
      "A customer sends a message or places an out-of-hours call.",
      "Voxabot replies instantly within 0.8 seconds — 24/7/365.",
      "The full digital menu, bulk price list, or reservation slot is detailed.",
      "Name, WhatsApp number, specific order requirements, and location are captured.",
      "Your physical sales team receives a clean, structured instant lead notification.",
      "Strict automated follow-up holds attention, protecting cash conversion."
    ]
  };

  const stepsList = [
    { step: "Step 1", title: "Free Sales Audit", desc: "We review your current customer enquiry channels (WhatsApp, Instagram, Phone calls) to identify leaks, slow response areas, and missed sales opportunities." },
    { step: "Step 2", title: "Sales & Ordering Flow Design", desc: "Our team designs custom menus, bulk quotation catalogs, FAQs, reservation logic, and immediate human handover parameters." },
    { step: "Step 3", title: "Business Knowledge Setup", desc: "We train the Voxabot AI engine with your exact product lines, pricing matrices, delivery zones, allergen disclosures, and operational details." },
    { step: "Step 4", title: "Multi-Channel Connection", desc: "We connect Voxabot securely to your WhatsApp numbers, Facebook/Instagram business accounts, phone systems, and website chat." },
    { step: "Step 5", title: "Lead Alerts & Integrations", desc: "Configure immediate automated notifications (via email, WhatsApp, or CRM) so your human managers can seal deals easily." },
    { step: "Step 6", title: "Test, Launch & Scale", desc: "We simulate real orders and customer scenario workflows, launch live, and refine performance metrics based on real customer feedback." }
  ];

  const packages = [
    {
      name: "Starter Setup",
      desc: "Perfect for small local cafés, bakeries, and cloud kitchens getting started with automation.",
      features: [
        "Primary WhatsApp channel integration",
        "Instant FAQ answering & Menu sharing",
        "Basic lead details capture (name, phone)",
        "Automated human-handover escalations",
        "Business hours auto-replies",
        "Up to 500 inquiries automated monthly"
      ],
      cta: "Enquire for Starter Setup"
    },
    {
      name: "Growth Scale",
      desc: "Ideal for active restaurants, busy lounges, caterers, and regional food distributors.",
      features: [
        "WhatsApp + Instagram + Facebook channels",
        "Bulk order qualification templates",
        "Interactive reservation slot booking",
        "Immediate hot lead notifications to staff",
        "Automated follow-ups (next-day reminders)",
        "Call-missed WhatsApp follow-up triggers",
        "Up to 2,500 inquiries of high-volume scale"
      ],
      popular: true,
      cta: "Enquire for Growth Scale"
    },
    {
      name: "Enterprise Custom",
      desc: "Designed for FMCG brands, importers, major wholesalers, and multi-location franchises.",
      features: [
        "Inbound AI Phone Agent call answering",
        "WhatsApp broadcast & CRM integrations",
        "Tailored distributor registration workflows",
        "Dedicated Account Executive support",
        "Multi-agent live collaboration dashboard",
        "Custom API backend links",
        "Unlimited conversations automated"
      ],
      cta: "Enquire for Enterprise Custom"
    }
  ];

  const faqs = [
    {
      q: "Is Voxabot only for WhatsApp?",
      a: "No! WhatsApp is often the best and easiest place to start for most Nigerian and African food businesses, but Voxabot can support inbound phone calls, website live chat, Instagram/Facebook DMs, and forms in a unified ecosystem."
    },
    {
      q: "Can the AI handle actual phone calls?",
      a: "Yes! Voxabot can be set up as an AI telephone agent. If client calls go unanswered during rush hours or after hours, our system can speak with them, qualify their reservations, or trigger a missed-call WhatsApp back-link."
    },
    {
      q: "Will it replace our waiters or existing sales staff?",
      a: "Absolutely not. Voxabot is designed to support your sales and administrative team. It takes care of repetitive front-line inquiries (e.g., sending price lists, sharing menus, collecting booking slots), freeing your human staff to finalize gourmet details, process payments, and focus on physical customer hospitality."
    },
    {
      q: "Can it dispatch our digital menu and bulk catalog sheets?",
      a: "Yes! Voxabot can coordinate directly with clients to serve catalogs, price lists, digital menus, dealer forms, and custom product links instantly."
    },
    {
      q: "What happens if our ingredient prices or menus change often?",
      a: "We set up Voxabot to avoid quoting rigid prices if needed. Instead, it qualifies customer product interests, determines location and volume, and instantly hands over to your team for final confirmation."
    },
    {
      q: "How long does a standard setup take to launch?",
      a: "A basic setup can be fully functional within 3 to 5 business days after your menus, FAQ sheets, and bulk pricing guidelines are collected and uploaded."
    }
  ];

  const handleAuditClick = () => {
    const el = document.getElementById('free-audit-form');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="relative font-sans text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-black overflow-hidden -mt-4">
      
      {/* 1. HERO SECTION (Dark Premium) */}
      <section className="relative bg-[#0F1C15] text-white pt-24 pb-32 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-grid-ambient opacity-[0.03]" />
        {/* Soft elegant glows */}
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Copy & CTAs */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-950/40 px-3.5 py-1.5 text-[10px] font-bold text-emerald-400 uppercase tracking-widest leading-none">
                <Sparkles className="h-3.5 w-3.5 animate-pulse text-emerald-400" />
                <span>AI Sales &amp; Support Assistant for F&amp;B Businesses</span>
              </div>
              
              <h1 className="text-4.5xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-[0.95] text-white font-display">
                Never Lose a <span className="text-emerald-400 underline decoration-yellow-500/60 decoration-wavy">Serious Buyer</span> Again
              </h1>
              
              <p className="text-sm sm:text-lg text-slate-300 leading-relaxed font-medium">
                Turn WhatsApp, phone calls, and customer enquiries into a 24/7 sales, ordering, and support desk. 
                Voxabot helps your food, beverage, or wholesale business respond instantly, share digital menus or catalogs, capture customer order details, and instantly alert your fulfillment team.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  onClick={handleAuditClick}
                  className="rounded-full bg-emerald-500 hover:bg-emerald-600 text-white hover:shadow-[#10b981]/20 border-b-2 border-emerald-700 active:border-b-0 px-8 py-4.5 text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-lg inline-flex items-center justify-center gap-1.5 hover:scale-102"
                >
                  <span>Book a Free Sales Audit</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#food-chat-simulation"
                  className="rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white px-8 py-4.5 text-xs font-black uppercase tracking-wider transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 hover:scale-102"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-400" />
                  <span>Test the AI Agent</span>
                </a>
              </div>

              <p className="text-[10px] text-slate-400 italic">
                No pressure. We’ll show you where your current enquiry process may be leaking sales.
              </p>
            </div>

            {/* Right Column: Phone Mockup showing Interactive Demo */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end" id="food-chat-simulation">
              <div className="w-full max-w-[380px] rounded-[3rem] border-[8px] border-zinc-900 bg-black shadow-2xl overflow-hidden relative text-left">
                {/* Status Bar */}
                <div className="bg-zinc-950 px-6 pt-3 pb-2 text-[10px] text-zinc-400 flex items-center justify-between border-b border-zinc-900">
                  <div className="font-bold flex items-center gap-1 text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                    <span>Voxabot F&amp;B Agent</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded text-[8px] font-black uppercase">Active</span>
                    <span className="font-mono text-[9px]">13:30 (UTC)</span>
                  </div>
                </div>

                {/* Simulated Conversation Container */}
                <div className="p-4 bg-zinc-950 h-96 overflow-y-auto space-y-3 scrollbar-thin flex flex-col justify-end text-xs">
                  {simulatedChat.map((msg, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.25 }}
                      className={`flex flex-col max-w-[85%] ${
                        msg.sender === 'customer' 
                          ? 'self-end items-end ml-auto' 
                          : msg.sender === 'alert' 
                          ? 'w-full self-center max-w-full' 
                          : 'self-start items-start mr-auto'
                      }`}
                    >
                      {msg.sender === 'customer' && (
                        <div className="bg-zinc-800 text-white rounded-2xl rounded-tr-none px-3.5 py-2.5 shadow-sm text-right leading-relaxed font-semibold">
                          {msg.text}
                        </div>
                      )}
                      {msg.sender === 'ai' && (
                        <div className="bg-[#12422C] text-emerald-100 rounded-2xl rounded-tl-none px-3.5 py-2.5 border border-emerald-500/20 shadow-sm leading-relaxed font-semibold">
                          {msg.text}
                        </div>
                      )}
                      {msg.sender === 'alert' && (
                        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-3 leading-relaxed w-full">
                          <p className="text-[9px] font-black uppercase tracking-wider text-yellow-500 mb-1 flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-yellow-500 animate-pulse" />
                            {msg.text}
                          </p>
                          <p className="text-[10px] text-yellow-100/90 font-mono font-medium md:leading-relaxed">
                            {msg.subText}
                          </p>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>

                {/* Command Bar Controls */}
                <div className="p-4 bg-zinc-950 border-t border-zinc-900 grid grid-cols-2 gap-2 text-center text-[10px]">
                  {simulatorStep === 0 && (
                    <button
                      type="button"
                      onClick={() => runSimulationStep(1)}
                      className="col-span-2 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold uppercase tracking-wide transition-all cursor-pointer hover:scale-102"
                    >
                      Simulate AI Response
                    </button>
                  )}
                  {simulatorStep === 1 && (
                    <button
                      type="button"
                      onClick={() => runSimulationStep(2)}
                      className="col-span-2 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold uppercase tracking-wide transition-all cursor-pointer hover:scale-102"
                    >
                      Customer Sends Specs
                    </button>
                  )}
                  {simulatorStep === 2 && (
                    <button
                      type="button"
                      onClick={() => runSimulationStep(3)}
                      className="col-span-2 py-3 rounded-xl bg-yellow-500 hover:bg-yellow-600 text-[#0F1C15] font-black uppercase tracking-wide transition-all cursor-pointer hover:scale-102"
                    >
                      Enter Customer Identity
                    </button>
                  )}
                  {simulatorStep === 3 && (
                    <button
                      type="button"
                      onClick={resetSimulation}
                      className="col-span-2 py-3 rounded-xl bg-zinc-850 hover:bg-zinc-850 text-slate-350 border border-zinc-800 font-extrabold uppercase tracking-wide transition-all cursor-pointer hover:scale-102 inline-flex items-center justify-center gap-1.5"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Restart Interactive Demo</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. PROBLEM AGITATION & PAIN SECTION (Light) */}
      <section className="py-24 bg-white dark:bg-[#0A0A0A] border-b border-black/5 dark:border-white/5 relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
          
          <div className="space-y-4 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[0.95] text-slate-900 dark:text-white font-display">
              Your Customers Are Reaching Out. <br />
              <span className="text-emerald-600 dark:text-emerald-400">But Is Your Team Responding Fast Enough?</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed font-semibold">
              Every single day, potential buyers contact African food &amp; beverage brands asking basic logistical questions over social channels and messaging applications:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto mt-8 text-left">
            {[
              "“Please send your updated price list.”",
              "“How much is a carton of that flavor?”",
              "“Do you deliver to GRA Ikeja or Lekki?”",
              "“Can I become a retail distributor?”",
              "“Is this package size currently in stock?”",
              "“Can we book a VIP lounge area tonight?”",
              "“Please send your digital catering menu.”",
              "“Can someone please call me back?”"
            ].map((qn, idx) => (
              <div key={idx} className="bg-slate-50 dark:bg-zinc-950 rounded-2xl p-4.5 border border-black/[0.03] dark:border-white/[0.03] shadow-sm transform hover:-translate-y-1 transition-all">
                <p className="text-xs italic font-semibold text-slate-500 dark:text-slate-400 leading-relaxed">
                  {qn}
                </p>
              </div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto bg-rose-500/5 dark:bg-rose-950/10 border border-rose-500/15 rounded-3xl p-6 sm:p-8 text-left space-y-4 mt-12">
            <h3 className="font-display font-extrabold text-[#991b1b] dark:text-rose-400 uppercase text-xs tracking-wider flex items-center gap-2">
              <AlertTriangle className="h-4.5 w-4.5 text-rose-500" />
              <span>THE PAINFUL TRUTH: MANUAL RESPONSES LEAK UP TO 35% OF REVENUE</span>
            </h3>
            <p className="text-slate-650 dark:text-slate-400 text-xs sm:text-sm leading-relaxed font-semibold">
              When enquiries are handled manually, messages get missed, replies are delayed, customers repeat the same questions, and catalog files are painstakingly typed and dispatched one by one. Busy sales agents and lounge operations miss out on valuable leads that get buried in cluttered chat screens.
              <br className="my-2 block" />
              <span className="font-extrabold text-slate-900 dark:text-white">You may not need to buy more expensive ads. You just need to stop losing the serious enquiries you are already receiving inside your inbox.</span>
            </p>
          </div>

        </div>
      </section>

      {/* 3. SOLUTION INTRODUCTION (Light) */}
      <section className="py-24 bg-slate-50 dark:bg-black border-b border-black/5 dark:border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1 opacity-75">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span className="text-[10px] font-black uppercase tracking-widest text-[#0F1C15] dark:text-emerald-400">Introducing Voxabot F&amp;B</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[0.95] text-slate-900 dark:text-white font-display">
              Meet Your 24/7 AI Sales Assistant
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed font-semibold">
              Voxabot operates exactly like a premium first-line salesperson and booking clerk, ensuring that not a single gourmet reservation or wholesale distribution query gets ignored, delayed, or lost.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto text-left">
            {[
              { title: "Respond Instantly", desc: "No more waiting hours. Reply to customer enquiries within seconds, even when your administrative team is closed or asleep." },
              { title: "Answer Repeated FAQs", desc: "Address common questions regarding menu pricing structure, delivery zones, allergen options, operations hours, or branch coordinates autonomously." },
              { title: "Share Product Catalogs", desc: "Automatically dispatch price sheets, catering catalogs, reservation layouts, website links, or distributor MOQ rules instantly upon request." },
              { title: "Qualify Bulk Intent", desc: "Collect names, wholesale requirements, targeted quantities, delivery locations, and timelines to identify high-ticket opportunities." }
            ].map((box, idx) => (
              <div key={idx} className="bg-white dark:bg-zinc-950 rounded-2xl border border-black/5 dark:border-white/5 hover:border-emerald-500/20 shadow-sm p-6 hover-lift flex flex-col justify-between">
                <div>
                  <div className="h-2 w-12 bg-emerald-500 mb-6 rounded-full" />
                  <h3 className="font-display text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight mb-3">
                    {box.title}
                  </h3>
                  <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed font-semibold">
                    {box.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#0F1C15] rounded-3xl p-6 sm:p-10 border border-emerald-500/10 text-center max-w-5xl mx-auto space-y-6 text-white relative">
            <div className="absolute top-0 right-0 h-1 bg-yellow-500 inset-x-0 rounded-t-3xl" />
            <h3 className="text-sm font-black uppercase tracking-widest text-emerald-400">Your Sales Team Handles Only Closing Details</h3>
            <p className="text-slate-300 text-sm leading-relaxed max-w-3xl mx-auto font-medium">
              We leave clinical order-placing, custom quotation compilation, payment reconciliation, and VIP negotiations to your human team. 
              Voxabot filters the spam and handles the repetitive steps to make sure hot leads are captured, verified, and sent straight to your rep's hands.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6 pt-2 text-[11px] font-bold uppercase tracking-widest text-emerald-300">
              <span>✓ More Leads Captured</span>
              <span className="hidden sm:inline text-white/20">•</span>
              <span>✓ Faster Reply Timings</span>
              <span className="hidden sm:inline text-white/20">•</span>
              <span>✓ Automated Follow-ups</span>
            </div>
          </div>

        </div>
      </section>

      {/* 4. CHANNEL COVERAGE SECTION (Light) */}
      <section className="py-24 bg-white dark:bg-[#0A0A0A] border-b border-black/5 dark:border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="space-y-4 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[0.95] text-slate-900 dark:text-white font-display">
              Built for the Channels Your Customers Already Use
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed font-semibold">
              Reach and nurture leads wherever they choose to interact. Start with WhatsApp and expand to other touchpoints as your business grows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto mt-12 text-left">
            {[
              { ch: "WhatsApp Business API", usage: "For quick menu browsing, automated catalog sharing, price lists, order updates, and immediate qualification follow-ups.", badge: "Primary Channel" },
              { ch: "Inbound Phone Calls", usage: "For missed calls recovery, answering basic hours FAQs, logging catering appointments, or triggering instant WhatsApp responses.", badge: "Voice Enabled" },
              { ch: "Instagram & Facebook DM", usage: "Instantly capture enquiries from social stories, paid ads, post comments, reels, and business DMs.", badge: "Social Integration" },
              { ch: "Website Slide-In Chat", usage: "Convert hungry or curious visitors who land on your site before they close the tab to look elsewhere.", badge: "Live Widget" },
              { ch: "Email & Contact Forms", usage: "Qualify dealer applications, bulk corporate catering estimates, or importer queries automatically.", badge: "Advanced Leads" }
            ].map((chan, idx) => (
              <div key={idx} className="bg-slate-50 dark:bg-zinc-950 rounded-2xl p-5 border border-black/[0.03] dark:border-white/[0.03] shadow-sm flex flex-col justify-between hover-lift">
                <div>
                  <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${
                    chan.badge === 'Primary Channel' 
                      ? 'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400' 
                      : 'bg-zinc-100 dark:bg-zinc-900 text-slate-500'
                  } mb-4 inline-block`}>
                    {chan.badge}
                  </span>
                  <h3 className="font-display text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight mb-2">
                    {chan.ch}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                    {chan.usage}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SPECIFIC F&B USE CASE SECTION (Light - Bento Grid) */}
      <section className="py-24 bg-slate-50 dark:bg-black border-b border-black/5 dark:border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[0.95] text-slate-900 dark:text-white font-display">
              Tailored for Practical Food industry Conversations
            </h2>
            <p className="text-slate-600 dark:text-slate-450 text-sm sm:text-base leading-relaxed font-semibold">
              We design solution workflows specifically targeting how F&amp;B retail structures, distributors, and lounges operate in African metropolitan markets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto text-left">
            {useCases.map((uc, idx) => (
              <div key={idx} className="bg-white dark:bg-zinc-950 rounded-3xl border border-black/5 dark:border-white/5 p-8 flex flex-col justify-between shadow-sm hover:border-emerald-500/10 hover-lift">
                <div className="space-y-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <UtensilsCrossed className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
                    {uc.title}
                  </h3>
                  
                  <div className="space-y-2.5">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">When a Customer messages:</p>
                    <p className="text-sm font-medium italic text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-zinc-900 p-3 rounded-xl border border-black/[0.03]">
                      “{uc.trigger}”
                    </p>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">How Voxabot AI automates response:</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                      {uc.action}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BEFORE AND AFTER TRANSFORM SECTION (Light) */}
      <section className="py-24 bg-white dark:bg-[#0A0A0A] border-b border-black/5 dark:border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-16">
          <div className="space-y-4 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[0.95] text-slate-900 dark:text-white font-display">
              Protect Your Sales Pipeline
            </h2>
            <p className="text-slate-600 dark:text-slate-450 text-sm sm:text-base leading-relaxed font-semibold">
              See how integrating Voxabot instantly stops leakage and organizes your operations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto text-left">
            {/* Before column */}
            <div className="bg-rose-500/[0.02] border border-rose-500/10 rounded-3xl p-8 relative overflow-hidden shadow-sm">
              <div className="absolute top-0 right-0 h-1.5 bg-rose-500 inset-x-0" />
              <div className="flex items-center gap-2 mb-6 text-rose-500">
                <X className="h-5 w-5" />
                <h3 className="font-display text-lg font-black uppercase tracking-tight">Traditional Manual Operations</h3>
              </div>
              <ul className="space-y-4.5 text-xs font-semibold text-slate-600 dark:text-slate-400 leading-relaxed">
                {beforeAfterTransform.before.map((pt, idx) => (
                  <li key={idx} className="flex gap-2.5 items-start">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0 mt-2" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* After column */}
            <div className="bg-emerald-500/[0.02] border border-emerald-500/20 rounded-3xl p-8 relative overflow-hidden shadow-sm">
              <div className="absolute top-0 right-0 h-1.5 bg-emerald-500 inset-x-0" />
              <div className="flex items-center gap-2 mb-6 text-emerald-550 dark:text-emerald-400">
                <Check className="h-5 w-5" />
                <h3 className="font-display text-lg font-black uppercase tracking-tight">Voxabot AI Assisted Office</h3>
              </div>
              <ul className="space-y-4.5 text-xs font-semibold text-slate-600 dark:text-slate-350 leading-relaxed">
                {beforeAfterTransform.after.map((pt, idx) => (
                  <li key={idx} className="flex gap-2.5 items-start">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0 mt-2" />
                    <span className="font-semibold text-slate-800 dark:text-white">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* DATA-DRIVEN INTERACTIVE ROI & SUCCESS METRICS ENGINE */}
      <section className="py-24 bg-slate-55 dark:bg-zinc-950 text-slate-800 dark:text-white border-b border-black/5 dark:border-white/10 relative overflow-hidden">
        {/* Soft emerald glowing grid */}
        <div className="absolute inset-0 bg-grid-ambient opacity-[0.02]" />
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-emerald-500/[0.03] rounded-full blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-950/40 px-3.5 py-1.5 text-[9px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest leading-none">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              <span>Measurable Impact &amp; Credibility</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[0.95] text-slate-900 dark:text-white font-display">
              The Numbers That Buy <span className="text-emerald-500 dark:text-emerald-400 font-display">Credibility</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed font-semibold">
              No generic promises. We track and measure real operational gains. Toggle your business profile below to visualize reclaimed revenue and response metrics.
            </p>
          </div>

          {/* Interactive Profile Selector Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12 max-w-3xl mx-auto">
            {(['cafe', 'lounge', 'distributor'] as const).map((sec) => {
              const info = sec === 'cafe' ? 'Boutique Café / Bakery' : sec === 'lounge' ? 'Casual Restaurant / VIP Lounge' : 'Bulk Wholesaler / Distributor';
              const isActive = roiSector === sec;
              return (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setRoiSector(sec)}
                  className={`rounded-full px-5 py-3 text-xs uppercase tracking-wider font-extrabold transition-all cursor-pointer select-none ${
                    isActive 
                      ? 'bg-[#0052FF] text-white shadow-lg shadow-blue-500/10' 
                      : 'bg-white dark:bg-zinc-900 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white border border-black/5 dark:border-white/5 shadow-sm'
                  }`}
                >
                  {info}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch max-w-6xl mx-auto">
            
            {/* Left Box: Concrete Static Proof Metrics & Projections */}
            <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
              
              <div className="space-y-4 text-left">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Projected Solution Impact for:</span>
                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0F1C15] dark:text-white font-display">
                  {({
                    cafe: "Gourmet Bakery & Boutique Café",
                    lounge: "High-Volume Restaurant & VIP Lounge",
                    distributor: "Bulk FMCG Wholesaler & Importer"
                  }[roiSector])}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                  {({
                    cafe: "Keep busy baristas focused on pulling perfect espresso shots and baking fresh pastries while Voxabot takes care of dietary/allergen queries, menu catalogs dispatches, and weekend event bookings instantly.",
                    lounge: "Never keep hungry tables waiting. When inbound chat inquiries surge, Voxabot immediately responds with menus, details reservation availabilities, and holds VIP logs, before tagging physical waiters.",
                    distributor: "Ditch repetitive manual quoting. Voxabot pre-qualifies MOQ levels, notes shipping locations, shares dealer PDF price lists, and triggers immediate hot WhatsApp priority notifications to account managers."
                  }[roiSector])}
                </p>
              </div>

              {/* Bento Grid layout of stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Metric 1 */}
                <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-black/5 dark:border-white/5 shadow-sm text-left">
                  <span className="block text-3.5xl font-black text-emerald-500 uppercase tracking-tight">
                    +30% Converted
                  </span>
                  <span className="block text-[9px] uppercase font-black text-slate-400 tracking-wider mt-1 mb-2">Order Conversion Rate</span>
                  <p className="text-[11px] text-slate-550 dark:text-slate-400 leading-relaxed font-semibold">
                    Voxabot automatically follows up on abandoned menus or price sheet downloads, reclaiming lost pipeline.
                  </p>
                </div>

                {/* Metric 2 */}
                <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-black/5 dark:border-white/5 shadow-sm text-left">
                  <span className="block text-3.5xl font-black text-emerald-500 uppercase tracking-tight">
                    &lt; 1 Second
                  </span>
                  <span className="block text-[9px] uppercase font-black text-slate-400 tracking-wider mt-1 mb-2">Response Latency</span>
                  <p className="text-[11px] text-slate-550 dark:text-slate-400 leading-relaxed font-semibold">
                    Instant 24/7 automated support answers menus and prices, protecting attention spans over WhatsApp.
                  </p>
                </div>

                {/* Metric 3 */}
                <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-black/5 dark:border-white/5 shadow-sm text-left">
                  <span className="block text-3.5xl font-black text-[#0052FF] dark:text-blue-400 uppercase tracking-tight">
                    {({
                      cafe: "3.5 Hours",
                      lounge: "4.5 Hours",
                      distributor: "5.0 Hours"
                    }[roiSector])}
                  </span>
                  <span className="block text-[9px] uppercase font-black text-slate-400 tracking-wider mt-1 mb-2">Staff Labor Saved Daily</span>
                  <p className="text-[11px] text-slate-550 dark:text-slate-400 leading-relaxed font-semibold">
                    No more copying and pasting PDF catalogs or menu screenshots manually all day.
                  </p>
                </div>

                {/* Metric 4 */}
                <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-black/5 dark:border-white/5 shadow-sm text-left">
                  <span className="block text-3.5xl font-black text-[#0052FF] dark:text-blue-400 uppercase tracking-tight">
                    {({
                      cafe: "98.4%",
                      lounge: "97.8%",
                      distributor: "99.1%"
                    }[roiSector])}
                  </span>
                  <span className="block text-[9px] uppercase font-black text-slate-400 tracking-wider mt-1 mb-2">Accurate FAQ Delivery</span>
                  <p className="text-[11px] text-slate-550 dark:text-slate-400 leading-relaxed font-semibold">
                    Pristine brand language, accurate pricing disclosures, and instant handovers for serious bookings.
                  </p>
                </div>

              </div>

              {/* Total projection banner */}
              <div className="bg-[#0F1C15] p-5 rounded-2xl text-left border border-emerald-500/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-white">
                <div>
                  <span className="block text-[9px] uppercase font-black text-emerald-400 tracking-widest mb-1">Estimated Reclaimed Value</span>
                  <span className="block text-xl font-display font-black">
                    {({
                      cafe: "₦1,680,000 reclaimed monthly",
                      lounge: "₦16,200,000 reclaimed monthly",
                      distributor: "₦67,200,000 reclaimed monthly"
                    }[roiSector])}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleAuditClick}
                  className="rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-black text-[10px] uppercase tracking-wider px-4.5 py-2.5 active:scale-97 transition-all shrink-0 cursor-pointer"
                >
                  Claim My Audit
                </button>
              </div>

            </div>

            {/* Right Box: Dynamic Comparison Chart Widget */}
            <div className="lg:col-span-5 bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/5 rounded-3xl p-6 shadow-xl flex flex-col justify-between text-left">
              <div className="space-y-2">
                <span className="text-[9px] uppercase font-black bg-blue-50 dark:bg-blue-950/40 text-[#0052FF] dark:text-blue-400 px-3 py-1 rounded-full">Leads Conversion Comparison</span>
                <h4 className="font-display text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight pt-1">
                  Manual Desk vs. Voxabot AI
                </h4>
                <p className="text-[10px] text-slate-450 dark:text-slate-400 font-semibold leading-relaxed">
                  Monthly inquiry pipeline based on typical {roiSector === 'cafe' ? '350' : roiSector === 'lounge' ? '1,200' : '800'} incoming customer chats.
                </p>
              </div>

              {/* Interactive graph canvas */}
              <div className="h-64 my-6 select-none relative z-10 font-mono text-[9px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      {
                        name: 'Traditional (18%)',
                        Leads: roiSector === 'cafe' ? 63 : roiSector === 'lounge' ? 216 : 144,
                      },
                      {
                        name: 'Voxabot (48%)',
                        Leads: roiSector === 'cafe' ? 175 : roiSector === 'lounge' ? 576 : 384,
                      }
                    ]}
                    margin={{ top: 15, right: 10, left: -20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="name" stroke="#888888" fontSize={9} />
                    <YAxis stroke="#888888" fontSize={9} />
                    <Tooltip 
                      contentStyle={{ background: '#18181b', border: 'none', borderRadius: '8px', color: '#fff' }} 
                      labelFormatter={(label) => `Pipeline Mode: ${label}`}
                    />
                    <Bar dataKey="Leads" fill="#14b8a6" radius={[8, 8, 0, 0]} maxBarSize={60} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-zinc-50 dark:bg-black/40 border border-black/[0.03] dark:border-white/5 p-4 rounded-xl space-y-2 text-[10px] text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
                <div className="flex justify-between items-center text-slate-900 dark:text-white font-extrabold">
                  <span>Additional Customers Converted:</span>
                  <span className="text-emerald-500 font-mono text-xs">
                    {({
                      cafe: "+112 gourmet sales",
                      lounge: "+360 guest bookings",
                      distributor: "+240 wholesale accounts"
                    }[roiSector])}
                  </span>
                </div>
                <p>
                  * Traditional manual conversion averages around 18% as reps get busy or sleep. Voxabot drives conversions up to 48% with fast, immediate responses and persistent CRM reminders.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 7. BENEFITS SECTION (Light) */}
      <section className="py-24 bg-slate-50 dark:bg-black border-b border-black/5 dark:border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-16">
          <div className="space-y-4 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[0.95] text-slate-900 dark:text-white font-display">
              Why African Food Brands Trust Voxabot
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed font-semibold">
              We translate cutting edge context-aware artificial intelligence tools into measurable operational profit and ease for local businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto text-left">
            {[
              { t: "Faster Live Responses", d: "Never make high-ticket restaurant VIPs or wholesalers wait for manual pricing answers again. Deliver menu catalogs in seconds." },
              { t: "More Leads Captured", d: "We log full names, WhatsApp profile detail coordinates, specific request parameters, and delivery destinations cleanly." },
              { t: "Drastically Reduced Labor", d: "Save up to 4 hours of repetitive keyboard typing every single day. Allow human managers to handle only complex logistics." },
              { t: "Intelligent Automated Follow-up", d: "Instantly remind prospective retail partners who requested stock pricing sheets but didn’t complete their orders yet." },
              { t: "Premium Custom Experience", d: "Every prompt response represents your brand identity perfectly — clean style, respectful vocabulary, and zero spelling errors." },
              { t: "Absolute Operational Visibility", d: "Admin dashboard logs all booking activities and order parameters in real-time, matching team workflows with zero bottlenecks." }
            ].map((ben, idx) => (
              <div key={idx} className="bg-white dark:bg-zinc-950 rounded-2xl p-6.5 border border-black/5 dark:border-white/5 shadow-sm space-y-3">
                <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                <h3 className="font-display text-base font-black text-[#0F1C15] dark:text-white uppercase tracking-tight">
                  {ben.t}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                  {ben.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. HOW IT WORKS SECTION (Light/Minimalist Timeline) */}
      <section className="py-24 bg-white dark:bg-[#0A0A0A] border-b border-black/5 dark:border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[0.95] text-slate-900 dark:text-white font-display">
              Simple Setup. Practical Results.
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed font-semibold">
              Get your custom food, beverage, or distribution assistant fully functional and connected in six steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto text-left">
            {stepsList.map((st, idx) => (
              <div key={idx} className="relative bg-slate-50 dark:bg-zinc-950 rounded-2xl p-6 border border-black/[0.03] dark:border-white/[0.03] shadow-sm flex flex-col justify-between hover:border-emerald-500/10 transition-colors">
                <div className="space-y-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#0052FF] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full">
                    {st.step}
                  </span>
                  <h3 className="font-display text-base font-black text-slate-900 dark:text-white uppercase tracking-tight">
                    {st.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                    {st.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FREE AUDIT BG BOX & FORM SECTION (Green/Gold Premium Accent) */}
      <section id="free-audit-form" className="py-24 bg-gradient-to-br from-[#0F1C15] via-[#0B150F] to-black text-white relative">
        <div className="absolute inset-0 bg-grid-ambient opacity-[0.03]" />
        
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-12">
          <div className="space-y-4 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3.5 py-1 text-[9px] font-bold text-yellow-400 uppercase tracking-widest leading-none">
              <Sparkles className="h-3 w-3" />
              <span>Complimentary Operational Review</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[0.95] font-display text-white">
              Book Your Free Sales Audit
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-medium">
              Takes just 15 minutes. We will review your current customer enquiry channels, find exactly where your staff may be leaking sales, and show you what can be safely automated.
            </p>
          </div>

          {formSubmitted ? (
            <motion.div
              id="audit-success-box"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-emerald-950/40 border border-emerald-500/20 rounded-3xl p-8 max-w-xl mx-auto space-y-4 text-center"
            >
              <CheckCircle2 className="h-12 w-12 text-emerald-400 mx-auto animate-bounce" />
              <h3 className="font-display text-xl font-bold uppercase tracking-tight text-white mb-2">Audit Request Received!</h3>
              <p className="text-xs text-emerald-100/90 leading-relaxed max-w-md mx-auto">
                Thank you, <strong className="text-white">{formData.name}</strong> of <strong className="text-white">{formData.businessName}</strong>. 
                Our team will analyze your main challenge: <span className="underline text-emerald-300 font-extrabold">"{formData.challenge}"</span> and reach out to you on <strong className="text-white">{formData.phone}</strong> shortly to align schedules. We look forward to scaling your channels!
              </p>
              <button
                type="button"
                onClick={() => setFormSubmitted(false)}
                className="text-[10px] uppercase tracking-widest font-black text-slate-400 hover:text-white transition-colors"
              >
                Submit another request
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleFormSubmit} className="bg-white text-slate-900 dark:bg-[#111111] dark:text-white rounded-3xl p-6 sm:p-10 border border-emerald-500/10 text-left max-w-2xl mx-auto shadow-2xl space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="audit-name" className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
                    <User className="h-3 w-3 text-emerald-500" />
                    <span>Your Full Name</span>
                  </label>
                  <input
                    id="audit-name"
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Adebanjo Johnson"
                    className="w-full px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-slate-50 dark:bg-black text-xs font-semibold focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label htmlFor="audit-business" className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
                    <Building className="h-3 w-3 text-emerald-500" />
                    <span>Business Name</span>
                  </label>
                  <input
                    id="audit-business"
                    required
                    type="text"
                    value={formData.businessName}
                    onChange={(e) => setFormData({...formData, businessName: e.target.value})}
                    placeholder="Premium Lounge Ikeja"
                    className="w-full px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-slate-50 dark:bg-black text-xs font-semibold focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="audit-phone" className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
                    <Phone className="h-3 w-3 text-emerald-500" />
                    <span>Phone / WhatsApp Number</span>
                  </label>
                  <input
                    id="audit-phone"
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+234 818 339 5072"
                    className="w-full px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-slate-50 dark:bg-black text-xs font-semibold focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="audit-email" className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
                    <Mail className="h-3 w-3 text-emerald-500" />
                    <span>Email Address</span>
                  </label>
                  <input
                    id="audit-email"
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="mrsales@gourmet.com"
                    className="w-full px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-slate-50 dark:bg-black text-xs font-semibold focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="audit-type" className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 select-none">Business Type</label>
                  <select
                    id="audit-type"
                    value={formData.businessType}
                    onChange={(e) => setFormData({...formData, businessType: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-slate-50 dark:bg-black text-xs font-extrabold focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
                  >
                    <option value="Restaurant/Lounge">Restaurant, Lounge &amp; Cafés</option>
                    <option value="Cloud Kitchen/Bakery">Bakeries &amp; Cloud Kitchens</option>
                    <option value="Distributor/Wholesaler">Distributors &amp; Wholesalers</option>
                    <option value="FMCG/Manufacturer">FMCG &amp; Manufacturers</option>
                    <option value="Catering">Catering Services</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="audit-channel" className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 select-none">Primary Enquiry Channel</label>
                  <select
                    id="audit-channel"
                    value={formData.mainChannel}
                    onChange={(e) => setFormData({...formData, mainChannel: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-slate-50 dark:bg-black text-xs font-extrabold focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
                  >
                    <option value="WhatsApp">WhatsApp Messages</option>
                    <option value="Calls">Inbound phone calls</option>
                    <option value="Instagram">Instagram DMs / comments</option>
                    <option value="Website">Website Chat</option>
                    <option value="Multi">Multiple channels mixed</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="audit-challenge" className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 select-none">What is the biggest bottle-neck you want to solve?</label>
                <select
                  id="audit-challenge"
                  value={formData.challenge}
                  onChange={(e) => setFormData({...formData, challenge: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-slate-50 dark:bg-black text-xs font-extrabold focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
                >
                  <option value="slow replies">Slow replies to price lists &amp; menus</option>
                  <option value="missed calls">Missed calls during rush hours or out-of-hours</option>
                  <option value="no follow-up">Forgetting follow-up with hot leads</option>
                  <option value="too many queries">Answering the same FAQs manually over and over</option>
                  <option value="leads tracking">Poor tracking of customer phone/chat databases</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-wider py-4 shadow-lg border-b-2 border-emerald-700 active:border-b-0 transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 hover:scale-[1.01]"
                >
                  <span>Request My Free Sales Audit</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <p className="text-[9px] text-center text-slate-405 dark:text-slate-500 mt-3 italic">
                  Takes about 15 minutes. Absolutely no technical setup or coding required.
                </p>
              </div>

            </form>
          )}

        </div>
      </section>

      {/* 10. TEST DEMO & TELEPHONE LIVE SECTION (Dark Premium) */}
      <section className="py-24 bg-zinc-950 text-white relative">
        <div className="absolute inset-0 bg-grid-ambient opacity-[0.02]" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-12 relative z-10">
          <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[0.95] text-white font-display">
              See How It Feels In Real Life
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed font-semibold">
              Want to see how Voxabot behaves? Chat with our live demo AI assistant to experience its conversational tone, FAQ accuracy, and smart detail gathering context.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto text-left">
            {/* WhatsApp channel layout */}
            <div className="bg-[#0F1C15] border border-emerald-500/20 rounded-3xl p-8 shadow-xl space-y-6">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full">Primary WhatsApp Demo</span>
              <div className="space-y-2">
                <h3 className="text-xl font-bold uppercase">Chat via WhatsApp</h3>
                <p className="text-xs text-slate-350 leading-relaxed font-semibold">
                  Text our primary live test sandbox to evaluate rapid responsive menu catalog dispatching, allergen disclosures, and bulk details logging.
                </p>
              </div>
              <div className="pt-2">
                <a
                  href="https://wa.me/2348183395072"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 font-black text-xs uppercase tracking-wider py-4 shadow-md hover:scale-102 transition-all cursor-pointer text-white"
                >
                  <MessageSquare className="h-4.5 w-4.5 shrink-0" />
                  <span>Start Live WhatsApp Chat</span>
                </a>
                <p className="text-center text-[10px] text-slate-450 mt-2 font-mono">+234 818 339 5072</p>
              </div>
            </div>

            {/* Voice call channel layout */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-xl space-y-6">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#0052FF] bg-blue-950/40 px-3 py-1 rounded-full">Telephone AI Voice Agent</span>
              <div className="space-y-2">
                <h3 className="text-xl font-bold uppercase">Call Sandbox Line</h3>
                <p className="text-xs text-slate-350 leading-relaxed font-semibold">
                  Place a raw voice call directly to our interactive demo sandbox to hear our vocal tone clarity, lag resilience, and immediate detail compilation.
                </p>
              </div>
              <div className="pt-2">
                <a
                  href="tel:+2349161114456"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-850 hover:bg-zinc-800 text-white font-black text-xs uppercase tracking-wider py-4 shadow-md border border-zinc-700 hover:scale-102 transition-all cursor-pointer"
                >
                  <PhoneCall className="h-4.5 w-4.5 shrink-0 text-emerald-400" />
                  <span>Call Interactive Voice Line</span>
                </a>
                <p className="text-center text-[10px] text-slate-450 mt-2 font-mono">+234 916 111 4456</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. PACKAGES SELECTOR PREVIEW (Light/Fine styling) */}
      <section className="py-24 bg-slate-50 dark:bg-black border-b border-black/5 dark:border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-16">
          <div className="space-y-4 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[0.95] text-slate-900 dark:text-white font-display">
              Plans Built for F&amp;B Growth
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed font-semibold">
              Select the initial operational parameters that fit your restaurant scale or distribution pipeline. Upgrade capabilities as you expand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto text-left items-stretch">
            {packages.map((pack, idx) => (
              <div key={idx} className={`bg-white dark:bg-zinc-950 rounded-3xl p-8 border ${
                pack.popular 
                  ? 'border-emerald-500 shadow-xl relative' 
                  : 'border-black/5 dark:border-white/5 shadow-sm'
                } flex flex-col justify-between`}>
                
                {pack.popular && (
                  <span className="absolute -top-3.5 right-6 bg-emerald-500 text-white text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-sm leading-none">
                    Most Popular Setup
                  </span>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-2">
                      {pack.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                      {pack.desc}
                    </p>
                  </div>

                  <div className="h-px bg-black/5 dark:bg-white/5" />

                  <ul className="space-y-3">
                    {pack.features.map((ft, ftIdx) => (
                      <li key={ftIdx} className="flex gap-2.5 items-start text-xs font-semibold text-slate-650 dark:text-slate-350">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{ft}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8 mt-6 border-t border-black/5 dark:border-white/5">
                  <button
                    onClick={handleAuditClick}
                    className={`w-full py-4 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 hover:scale-102 ${
                      pack.popular 
                        ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-b-2 border-emerald-700 active:border-b-0' 
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800 dark:bg-zinc-900 dark:hover:bg-zinc-850 dark:text-white border-b-2 border-slate-300 dark:border-zinc-800 active:border-b-0'
                    }`}
                  >
                    <span>Request Details &amp; Pricing</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

              </div>
            ))}
          </div>

          <p className="text-[11px] font-bold text-slate-450 uppercase tracking-widest">
            * All setups include personalized onboarding, standard diagnostic rules optimization, and continuous SLA support files.
          </p>
        </div>
      </section>

      {/* 12. TRUST/CREDIBILITY SECTION (Light) */}
      <section className="py-24 bg-white dark:bg-[#0A0A0A] border-b border-black/5 dark:border-white/5">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[0.95] text-slate-900 dark:text-white font-display">
            Built for Practical Business Growth
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed font-semibold">
            Voxabot AI requires zero training for your waiters or fulfillment warehouse workers. There are no secondary apps to download, and no technical burden on your team.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 max-w-3xl mx-auto text-center font-display">
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-zinc-950 border border-black/5 dark:border-white/5 shadow-sm">
              <span className="block text-2xl font-black text-rose-500 uppercase tracking-tight mb-1">NO</span>
              <span className="block text-[10px] text-slate-450 uppercase tracking-widest font-black leading-none">Complicated Softwares</span>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-zinc-950 border border-black/5 dark:border-white/5 shadow-sm">
              <span className="block text-2xl font-black text-rose-500 uppercase tracking-tight mb-1">NO</span>
              <span className="block text-[10px] text-slate-450 uppercase tracking-widest font-black leading-none">Confusing Portals</span>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-zinc-950 border border-black/5 dark:border-white/5 shadow-sm">
              <span className="block text-2xl font-black text-rose-500 uppercase tracking-tight mb-1">ZERO</span>
              <span className="block text-[10px] text-slate-450 uppercase tracking-widest font-black leading-none">Technical Headaches</span>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed pt-2 font-medium">
            Just a smart, dependable AI clerk working tirelessly inside your existing WhatsApp pipeline, logging leads and notifying your team immediately when sales are ready to close.
          </p>
        </div>
      </section>

      {/* 13. FAQ SECTION WITH SLIDE-IN ACCORDION (Light) */}
      <section className="py-24 bg-slate-50 dark:bg-black border-b border-black/5 dark:border-white/5">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[0.95] text-slate-900 dark:text-white font-display">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-semibold">
              Get answers regarding operational parameters, setup rules, and multi-channel configurations.
            </p>
          </div>

          <div className="space-y-3 text-left">
            {faqs.map((f, idx) => {
              const isOpen = activeFaq === `faq-${idx}`;
              return (
                <div
                  key={idx}
                  className="bg-white dark:bg-zinc-950 rounded-2xl border border-black/5 dark:border-white/5 overflow-hidden transition-all duration-300"
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : `faq-${idx}`)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none cursor-pointer select-none"
                    id={`fb-faq-btn-${idx}`}
                  >
                    <span className="text-xs sm:text-sm font-black uppercase tracking-tight text-slate-900 dark:text-white pr-4 leading-normal">
                      {f.q}
                    </span>
                    <span className={`text-[#0052FF] font-black transition-transform duration-300 transform ${isOpen ? 'rotate-90' : 'rotate-0'}`}>
                      →
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <motion.div
                          initial={{ x: -12, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          exit={{ x: -12, opacity: 0 }}
                          transition={{ duration: 0.25, ease: 'easeOut', delay: 0.05 }}
                          className="border-t border-black/5 dark:border-white/5 px-6 pb-6 pt-4 text-xs sm:text-sm text-slate-550 dark:text-slate-400 leading-relaxed max-w-3xl"
                        >
                          {f.a}
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 14. FINAL CALL TO ACTION (Dark Premium) */}
      <section className="relative bg-[#0F1C15] text-white py-28 overflow-hidden">
        <div className="absolute inset-0 bg-grid-ambient opacity-[0.03]" />
        
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-[0.95] text-white">
            Ready to Stop Losing <br />
            <span className="text-emerald-400">Serious Enquiries</span>?
          </h2>
          
          <p className="text-slate-300 text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto font-medium">
            Your clients are messaging, calling, and asking questions every single day. 
            Voxabot helps you respond faster, qualification filter leads automatically, and dispatch estimates immediately to lock down Gourmet sales.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <button
              onClick={handleAuditClick}
              className="rounded-full bg-emerald-500 hover:bg-emerald-600 text-white hover:shadow-[#10b981]/20 border-b-2 border-emerald-750 active:border-b-0 px-8 py-5 text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-lg inline-flex items-center justify-center gap-1.5"
            >
              <span>Book Your Free Audit</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="https://wa.me/2348183395072"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white px-8 py-5 text-xs font-black uppercase tracking-wider transition-all cursor-pointer inline-flex items-center justify-center gap-1.5"
            >
              <MessageSquare className="h-4 w-4 text-emerald-400" />
              <span>Contact Live Sandbox</span>
            </a>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs font-semibold text-slate-400">
            <span className="flex items-center gap-1.5 leading-none">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              WhatsApp: +234 818 339 5072
            </span>
            <span className="hidden sm:inline text-white/10">|</span>
            <span className="flex items-center gap-1.5 leading-none">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Call / Demo: +234 916 111 4456
            </span>
          </div>
        </div>
      </section>

    </div>
  );
}
