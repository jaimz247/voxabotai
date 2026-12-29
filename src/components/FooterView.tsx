/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Mail, ShieldCheck, ArrowRight, Copy, CheckCircle2, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ActiveTab } from '../types';

interface FooterViewProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function FooterView({ setActiveTab }: FooterViewProps) {
  const [copied, setCopied] = useState(false);
  const [logoSrc, setLogoSrc] = useState('/logo-horizontal.svg');
  const [logoLoadError, setLogoLoadError] = useState(false);

  const handleNavClick = (tabId: ActiveTab) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyContact = () => {
    const contactInfo =
      'Voxabot AI Solutions Ltd.\nWhatsApp & Voice: +234 814 595 6772\nEmail: teamlead@voxabotai.com\nWebsite: https://voxabotai.com';
    navigator.clipboard.writeText(contactInfo);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="relative z-10 border-t border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0B0D12] text-slate-600 dark:text-slate-400 pt-16 pb-10 transition-colors duration-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-14">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2.5 cursor-pointer text-left"
              aria-label="Go to Voxabot home"
            >
              {!logoLoadError ? (
                <img
                  src={logoSrc}
                  alt="VOXABOT"
                  onError={() => {
                    if (logoSrc === '/logo-horizontal.svg') {
                      setLogoSrc('/favicon.svg');
                    } else {
                      setLogoLoadError(true);
                    }
                  }}
                  className="h-10 md:h-11 w-auto object-contain block dark:brightness-0 dark:invert"
                />
              ) : (
                <span className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                  Voxabot AI
                </span>
              )}
            </button>

            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed font-normal">
              24/7 AI assistants for WhatsApp, voice calls, and web chat — built for Healthcare clinics, diagnostic labs, and Food &amp; Beverage businesses.
            </p>

            <div className="flex items-center gap-2 pt-1 text-xs text-slate-500 dark:text-slate-400 font-medium">
              <ShieldCheck className="h-4 w-4 text-[#0052FF] dark:text-blue-400 shrink-0" />
              <span>Designed to support your team, never replace human judgment</span>
            </div>
          </div>

          {/* Solutions Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Solutions
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('healthcare-home')}
                  className="hover:text-[#0052FF] dark:hover:text-blue-400 transition-colors cursor-pointer"
                  id="footer-link-healthcare"
                >
                  Healthcare Suite
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('food-beverage')}
                  className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors cursor-pointer"
                  id="footer-link-food-beverage"
                >
                  Food &amp; Beverage Suite
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('clinic-front-desk')}
                  className="hover:text-[#0052FF] dark:hover:text-blue-400 transition-colors cursor-pointer"
                  id="footer-link-clinic"
                >
                  Clinic Front Desk
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('lab-assistant')}
                  className="hover:text-[#0052FF] dark:hover:text-blue-400 transition-colors cursor-pointer"
                  id="footer-link-lab"
                >
                  Lab Assistant
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('how-it-works')}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
                  id="footer-link-how"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('book-demo')}
                  className="inline-flex items-center gap-1 hover:text-[#0052FF] dark:hover:text-blue-400 transition-colors cursor-pointer"
                  id="footer-link-demo"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('staff-dashboard')}
                  className="text-slate-500 hover:text-slate-900 dark:text-slate-500 dark:hover:text-slate-200 transition-colors cursor-pointer pt-1"
                  id="footer-link-staff"
                >
                  Staff Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Contact
            </h4>
            <div className="space-y-3 text-sm">
              <a
                href="https://wa.me/2348145956772"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 py-2 border-b border-slate-100 dark:border-white/10 hover:text-[#0052FF] dark:hover:text-blue-400 transition-colors group"
              >
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">WhatsApp &amp; Voice</span>
                <span className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-[#0052FF] dark:group-hover:text-blue-400 tabular-nums">
                  +234 814 595 6772
                </span>
              </a>

              <a
                href="mailto:teamlead@voxabotai.com"
                className="flex items-center justify-between gap-3 py-2 border-b border-slate-100 dark:border-white/10 hover:text-[#0052FF] dark:hover:text-blue-400 transition-colors group"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  <span>Email</span>
                </span>
                <span className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-[#0052FF] dark:group-hover:text-blue-400">
                  teamlead@voxabotai.com
                </span>
              </a>

              <div className="flex items-center justify-between gap-3 py-2 border-b border-slate-100 dark:border-white/10">
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
                  <Globe className="h-3.5 w-3.5 shrink-0" />
                  <span>Website</span>
                </span>
                <span className="font-semibold text-slate-900 dark:text-slate-100">voxabotai.com</span>
              </div>

              <button
                type="button"
                onClick={handleCopyContact}
                className="mt-3 inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/15 bg-slate-50 hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-white/10 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer"
                id="copy-contact-btn"
              >
                <Copy className="h-3.5 w-3.5 shrink-0" />
                <span>Copy Contact Details</span>
              </button>
            </div>
          </div>
        </div>

        {/* Legal & Disclaimer */}
        <div className="border-t border-slate-200/80 dark:border-white/10 pt-7 text-xs text-slate-500 dark:text-slate-400 space-y-4">
          <p className="leading-relaxed max-w-4xl">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Operational Disclaimer:</span>{' '}
            Voxabot AI supports customer communication, administrative front-desk workflows, scheduling, reminders, menus, and FAQ routing. For healthcare deployments, Voxabot AI is not a diagnostic system, does not prescribe medication, does not interpret medical laboratory results clinically, and never replaces qualified doctors, nurses, or laboratory personnel.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-white/5">
            <p className="text-slate-600 dark:text-slate-400">
              &copy; 2026 Voxabot AI Solutions Ltd. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-500 dark:text-slate-500">
              <span>Encrypted WhatsApp &amp; Voice Workflows</span>
              <span aria-hidden="true">·</span>
              <span>Human-in-the-Loop Escalation</span>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 left-6 z-50 flex items-center gap-3 bg-slate-900 dark:bg-slate-800 text-white rounded-xl px-4 py-3 shadow-lg border border-white/10 max-w-xs"
          >
            <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
            <div className="text-left">
              <p className="text-xs font-semibold">Contact details copied</p>
              <p className="text-[11px] text-slate-300">Saved to your clipboard.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
