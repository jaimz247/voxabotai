/**
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Stethoscope, 
  UtensilsCrossed, 
  Sparkles, 
  Compass,
  ArrowUpRight,
  Activity,
  Calendar,
  TrendingUp,
  MessageSquare,
  Shield,
  ShoppingBag
} from 'lucide-react';
import { ActiveTab } from '../types';
import { Language, translations } from '../locales';

interface HomeViewProps {
  setActiveTab: (tab: ActiveTab) => void;
  language: Language;
}

export default function HomeView({ setActiveTab, language }: HomeViewProps) {
  const t = translations[language] || translations.en;

  const handleSelectIndustry = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative z-10 bg-[#070908] text-white min-h-[95vh] flex flex-col justify-center py-12 md:py-24 select-none overflow-hidden -mt-4">
      
      {/* Immersive background dark gradient meshes */}
      <div className="absolute top-0 inset-x-0 h-160 bg-[radial-gradient(ellipse_at_top,rgba(0,120,255,0.06),transparent_50%)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(16,185,129,0.03),transparent_70%)] pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-20 w-full flex-1 flex flex-col justify-between">
        
        {/* Gateway Title Header Block */}
        <div className="text-center space-y-5 max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/5 bg-white/2 px-4 py-1.5 text-[10px] uppercase font-bold tracking-widest leading-none text-slate-400"
          >
            <Compass className="h-3.5 w-3.5 text-blue-400 shrink-0" />
            <span>Voxabot Orchestration Hub v2.9</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-[0.9] text-white font-display"
          >
            Smarter Communications, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-teal-300 to-emerald-400">Tailored For Your Sector</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-slate-400 max-w-2xl mx-auto text-xs sm:text-sm font-semibold leading-relaxed"
          >
            Deploy context-aware, 24/7 AI assistants built specifically to speak the language of your industry, handle raw queries over WhatsApp, and protect your conversions.
          </motion.p>
        </div>

        {/* Portals Split Layout Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto w-full items-stretch px-2">
          
          {/* Pathway 1: Voxabot for Healthcare Portal */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.6, type: "spring" }}
            onClick={() => handleSelectIndustry('healthcare-home')}
            className="group relative rounded-[2.5rem] bg-gradient-to-b from-[#0B1021] via-[#070A14] to-[#04060A] border border-blue-500/10 hover:border-blue-500/35 p-8 sm:p-10 cursor-pointer overflow-hidden transition-all duration-500 flex flex-col justify-between shadow-2xl hover:shadow-blue-500/10 active:scale-99 h-[560px]"
            id="gateway-healthcare-card"
          >
            {/* Visual glow backdrop for card */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/[0.02] group-hover:bg-blue-500/[0.05] rounded-bl-full pointer-events-none transition-all duration-500" />
            
            <div className="space-y-6">
              
              {/* Header inside clinical portal */}
              <div className="flex justify-between items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 group-hover:bg-blue-600 text-blue-400 group-hover:text-white transition-all duration-300 shadow-inner">
                  <Stethoscope className="h-6 w-6" />
                </div>
                <div className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-slate-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
                  <span>Clinical Sector</span>
                </div>
              </div>

              {/* Title & Proposition */}
              <div className="space-y-2">
                <h3 className="text-3xl font-black uppercase tracking-tight text-white group-hover:text-blue-400 transition-colors">
                  Healthcare Suite
                </h3>
                <p className="text-xs font-extrabold text-blue-400 uppercase tracking-widest">
                  Compliance and patience in sync
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-400 group-hover:text-slate-300 leading-relaxed font-semibold transition-colors">
                Safeguard patient confidentiality with HIPAA-aligned, context-aware AI receptionists. Automate doctor appointments bookings, pre-test fasting rules disclosures, and clinic location FAQs seamlessly.
              </p>

              {/* Sophisticated Interactive Healthcare Visual Mockup */}
              <div className="pt-2">
                <div className="bg-zinc-950/90 rounded-2xl p-4 border border-blue-500/10 overflow-hidden relative space-y-3 shadow-inner h-36 flex flex-col justify-center">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4 text-blue-400 animate-pulse" />
                      <span className="text-[10px] font-bold text-slate-300">OPD Clinical Scheduler</span>
                    </div>
                    <span className="text-[9px] text-[#0052FF] px-2 py-0.5 rounded-full bg-blue-500/10 font-black uppercase">Live Queue</span>
                  </div>
                  
                  {/* Pulse visual flow */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-slate-500" />
                        <span>Booked: Dr. Amadi (Cardiology)</span>
                      </div>
                      <span className="font-mono text-[10px] text-white">10:30 AM</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[9px] text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span>Compliant WhatsApp Reminder Sent Successfully</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* CTA action block */}
            <div className="pt-6 border-t border-white/5 flex items-center justify-between">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectIndustry('healthcare-home');
                }}
                className="rounded-full bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider px-6 py-3 shadow-lg hover:shadow-blue-500/20 active:scale-97 transition-all flex items-center gap-2"
              >
                <span>Enter Healthcare Solutions</span>
                <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1.5 transition-transform" />
              </button>
              <ArrowUpRight className="h-4 w-4 text-slate-600 group-hover:text-blue-400 transition-colors" />
            </div>
          </motion.div>

          {/* Pathway 2: Voxabot for F&B Portal */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.6, type: "spring" }}
            onClick={() => handleSelectIndustry('food-beverage')}
            className="group relative rounded-[2.5rem] bg-gradient-to-b from-[#0B1C13] via-[#06100B] to-[#030504] border border-emerald-500/10 hover:border-emerald-500/35 p-8 sm:p-10 cursor-pointer overflow-hidden transition-all duration-500 flex flex-col justify-between shadow-2xl hover:shadow-emerald-500/10 active:scale-99 h-[560px]"
            id="gateway-foodbev-card"
          >
            {/* Visual glow backdrop for card */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/[0.02] group-hover:bg-emerald-500/[0.05] rounded-bl-full pointer-events-none transition-all duration-500" />
            
            <div className="space-y-6">
              
              {/* Header inside F&B portal */}
              <div className="flex justify-between items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 group-hover:bg-emerald-500 text-emerald-400 group-hover:text-white transition-all duration-300 shadow-inner">
                  <UtensilsCrossed className="h-6 w-6" />
                </div>
                <div className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-slate-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Wholesale &amp; Retail</span>
                </div>
              </div>

              {/* Title & Proposition */}
              <div className="space-y-2">
                <h3 className="text-3xl font-black uppercase tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                  Food &amp; Beverage
                </h3>
                <p className="text-xs font-extrabold text-emerald-400 uppercase tracking-widest">
                  Maximum orders, zero communications lag
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-400 group-hover:text-slate-300 leading-relaxed font-semibold transition-colors">
                Never lose high-value wholesale dealer enquiries or table reservations again. Dispatch digital menus instantly, automatically qualify leads, and alert sales staff in real-time.
              </p>

              {/* Sophisticated Interactive F&B Visual Mockup */}
              <div className="pt-2">
                <div className="bg-zinc-950/90 rounded-2xl p-4 border border-emerald-500/10 overflow-hidden relative space-y-3 shadow-inner h-36 flex flex-col justify-center">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-emerald-400 animate-bounce" />
                      <span className="text-[10px] font-bold text-slate-300">Sales Conversion Lift</span>
                    </div>
                    <span className="text-[9px] text-emerald-400 px-2 py-0.5 rounded-full bg-emerald-500/10 font-black uppercase">+30% Boost</span>
                  </div>
                  
                  {/* Lead alert mockup */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <ShoppingBag className="h-3.5 w-3.5 text-slate-500" />
                        <span>Hot Wholesaler Lead: 100 cartons juice</span>
                      </div>
                      <span className="font-mono text-[10px] text-white">Ade Stores</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[9px] text-yellow-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-yellow-500 animate-pulse" />
                      <span>Sales Team Alerted &amp; CRM Contact Logged Instantly</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* CTA action block */}
            <div className="pt-6 border-t border-white/5 flex items-center justify-between">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectIndustry('food-beverage');
                }}
                className="rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-wider px-6 py-3 shadow-lg hover:shadow-emerald-500/20 active:scale-97 transition-all flex items-center gap-2"
              >
                <span>Enter F&amp;B Solutions</span>
                <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1.5 transition-transform" />
              </button>
              <ArrowUpRight className="h-4 w-4 text-slate-600 group-hover:text-emerald-400 transition-colors" />
            </div>
          </motion.div>

        </div>

        {/* Universal Trust Anchor footer bar */}
        <div className="text-center pt-16 md:pt-24 border-t border-white/5 mt-16">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black leading-none inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Successfully Automating Over 25,000 High-Impact Inquiries Daily Globally</span>
          </p>
        </div>

      </div>

    </div>
  );
}
