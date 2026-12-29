/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Stethoscope,
  UtensilsCrossed,
  Phone,
  MessageSquare,
} from 'lucide-react';
import { ActiveTab } from '../types';
import { Language } from '../locales';
import healthcareImage from '../assets/images/gateway_healthcare_1798527765040.jpg';
import foodBeverageImage from '../assets/images/gateway_food_beverage_1798527763838.jpg';

interface HomeViewProps {
  setActiveTab: (tab: ActiveTab) => void;
  language: Language;
}

const gatewayCopy: Record<
  Language,
  {
    eyebrow: string;
    headline: string;
    subheadline: string;
    healthcare: {
      kicker: string;
      title: string;
      tagline: string;
      description: string;
      points: string[];
      cta: string;
      imageAlt: string;
    };
    foodBeverage: {
      kicker: string;
      title: string;
      tagline: string;
      description: string;
      points: string[];
      cta: string;
      imageAlt: string;
    };
    metrics: Array<{ value: string; label: string }>;
    processTitle: string;
    processSub: string;
    steps: Array<{ index: string; title: string; body: string }>;
    ctaBanner: {
      eyebrow: string;
      title: string;
      body: string;
      primary: string;
      secondary: string;
      note: string;
    };
  }
> = {
  en: {
    eyebrow: 'Voxabot AI Solutions · WhatsApp, Voice & Web',
    headline: 'AI communication built for your industry.',
    subheadline:
      'Choose your sector below to see how Voxabot answers messages, takes phone calls, and captures enquiries 24/7 alongside your existing team.',
    healthcare: {
      kicker: 'Clinics · Hospitals · Diagnostic Labs',
      title: 'Voxabot for Healthcare',
      tagline: 'Respond to patients faster without replacing your front desk.',
      description:
        'An administrative AI assistant tailored for patient scheduling, approved pre-test preparation instructions, lab readiness updates, and missed-call recovery.',
      points: [
        'Instant replies for hours, directions, and consultation fees',
        'Appointment capture synced directly to your team workflow',
        'Strict non-clinical boundaries with human staff escalation',
      ],
      cta: 'Explore Healthcare',
      imageAlt: 'Bright, sunlit modern private medical clinic reception lobby',
    },
    foodBeverage: {
      kicker: 'Restaurants · Lounges · Distributors',
      title: 'Voxabot for Food & Beverage',
      tagline: 'Capture every order, booking, and wholesale enquiry in seconds.',
      description:
        'A 24/7 AI sales and support assistant for restaurants, cafés, bakeries, cloud kitchens, and bulk distributors across WhatsApp, phone, Instagram, and web chat.',
      points: [
        'Shares digital menus, price sheets, and delivery details instantly',
        'Qualifies table reservations, catering, and bulk carton orders',
        'Sends structured lead alerts straight to your sales team',
      ],
      cta: 'Explore Food & Beverage',
      imageAlt: 'Bright, airy upscale modern cafe and restaurant interior',
    },
    metrics: [
      { value: '< 1 sec', label: 'Typical first response on WhatsApp and web chat' },
      { value: '24/7', label: 'Coverage across evenings, weekends, and peak hours' },
      { value: '4 Channels', label: 'WhatsApp, voice calls, Instagram DMs, and web chat' },
      { value: 'Under 7 days', label: 'Typical launch window with zero software replacement' },
    ],
    processTitle: 'Simple to launch alongside the tools you already use',
    processSub:
      'No heavy migrations or retraining required. We configure Voxabot around your real workflows in three clear phases.',
    steps: [
      {
        index: '01',
        title: 'Connect your channels',
        body: 'Start with WhatsApp and optionally link inbound phone calls, Instagram DMs, Facebook messages, and website chat.',
      },
      {
        index: '02',
        title: 'Add your business knowledge',
        body: 'We train your assistant on approved FAQs, menus or service lists, schedules, delivery zones, and escalation rules.',
      },
      {
        index: '03',
        title: 'Capture and route every enquiry',
        body: 'Routine questions are answered instantly while qualified bookings, bulk orders, and sensitive cases alert your team.',
      },
    ],
    ctaBanner: {
      eyebrow: 'Live Demo Sandbox',
      title: 'Experience how Voxabot sounds and replies in real time.',
      body: 'Send a WhatsApp message or place a WhatsApp voice call to test our live assistant, or schedule a tailored walkthrough for your business.',
      primary: 'Book a Free Demo',
      secondary: 'Message on WhatsApp',
      note: 'Direct line (chat & voice calls): +234 814 595 6772',
    },
  },
  fr: {
    eyebrow: 'Voxabot AI Solutions · WhatsApp, Voix & Web',
    headline: 'Une communication IA conçue pour votre secteur.',
    subheadline:
      'Sélectionnez votre domaine ci-dessous pour découvrir comment Voxabot répond aux messages, prend les appels et qualifie les demandes 24h/24.',
    healthcare: {
      kicker: 'Cliniques · Hôpitaux · Laboratoires',
      title: 'Voxabot pour la Santé',
      tagline: 'Répondez plus vite aux patients sans remplacer votre accueil.',
      description:
        'Un assistant administratif IA dédié à la prise de rendez-vous, aux consignes de préparation, au suivi des résultats et à la récupération des appels manqués.',
      points: [
        'Réponses immédiates sur les horaires, adresses et tarifs',
        'Enregistrement des rendez-vous synchronisé avec votre équipe',
        'Limites strictement non cliniques avec escalade humaine',
      ],
      cta: 'Explorer Santé',
      imageAlt: 'Accueil moderne et lumineux d’une clinique privée',
    },
    foodBeverage: {
      kicker: 'Restaurants · Lounges · Distributeurs',
      title: 'Voxabot pour la Restauration & Boissons',
      tagline: 'Captez chaque commande, réservation et demande grossiste en quelques secondes.',
      description:
        'Un assistant commercial et support 24h/24 pour restaurants, cafés, boulangeries, cuisines cloud et distributeurs via WhatsApp, téléphone et réseaux sociaux.',
      points: [
        'Envoi instantané des menus numériques, tarifs et zones de livraison',
        'Qualification des réservations, traiteurs et commandes en gros',
        'Alertes structurées transmises immédiatement à vos équipes',
      ],
      cta: 'Explorer Restauration',
      imageAlt: 'Intérieur lumineux et contemporain d’un café-restaurant',
    },
    metrics: [
      { value: '< 1 sec', label: 'Temps de réponse initial sur WhatsApp et chat web' },
      { value: '24/7', label: 'Couverture soirées, week-ends et heures de pointe' },
      { value: '4 Canaux', label: 'WhatsApp, appels vocaux, Instagram et chat web' },
      { value: '< 7 jours', label: 'Mise en ligne habituelle sans remplacer vos outils' },
    ],
    processTitle: 'Facile à déployer avec vos outils actuels',
    processSub:
      'Aucune migration complexe ni formation lourde. Nous configurons Voxabot autour de vos flux existants en trois étapes claires.',
    steps: [
      {
        index: '01',
        title: 'Connectez vos canaux',
        body: 'Démarrez sur WhatsApp et reliez si besoin les appels téléphoniques, Instagram, Facebook et le chat web.',
      },
      {
        index: '02',
        title: 'Intégrez vos informations',
        body: 'Nous formons l’assistant avec vos FAQ validées, menus ou prestations, horaires et règles d’escalade.',
      },
      {
        index: '03',
        title: 'Captez et orientez chaque demande',
        body: 'Les questions courantes reçoivent une réponse immédiate et les demandes prioritaires sont alertées à votre équipe.',
      },
    ],
    ctaBanner: {
      eyebrow: 'Démo en Direct',
      title: 'Testez comment Voxabot répond par message et par appel.',
      body: 'Envoyez un message ou passez un appel vocal WhatsApp pour essayer l’assistant en direct, ou réservez une démonstration personnalisée.',
      primary: 'Réserver une Démo',
      secondary: 'Écrire sur WhatsApp',
      note: 'Ligne directe (chat et appels vocaux) : +234 814 595 6772',
    },
  },
  es: {
    eyebrow: 'Voxabot AI Solutions · WhatsApp, Voz y Web',
    headline: 'Comunicación con IA diseñada para su sector.',
    subheadline:
      'Elija su industria para ver cómo Voxabot responde mensajes, atiende llamadas y gestiona consultas 24/7 junto a su equipo actual.',
    healthcare: {
      kicker: 'Clínicas · Hospitales · Laboratorios',
      title: 'Voxabot para Salud',
      tagline: 'Responda a sus pacientes más rápido sin reemplazar a su recepción.',
      description:
        'Un asistente administrativo con IA para agendar citas, compartir instrucciones previas a análisis, informar estado de resultados y recuperar llamadas perdidas.',
      points: [
        'Respuestas inmediatas sobre horarios, ubicación y tarifas',
        'Registro de citas sincronizado con el flujo de su equipo',
        'Límites estrictamente no clínicos con escalado humano',
      ],
      cta: 'Explorar Salud',
      imageAlt: 'Recepción moderna y luminosa de una clínica privada',
    },
    foodBeverage: {
      kicker: 'Restaurantes · Lounges · Distribuidores',
      title: 'Voxabot para Alimentos y Bebidas',
      tagline: 'Capte cada pedido, reserva y consulta mayorista en segundos.',
      description:
        'Un asistente de ventas y soporte 24/7 para restaurantes, cafeterías, panaderías, cocinas ocultas y distribuidores en WhatsApp, teléfono, Instagram y web.',
      points: [
        'Comparte menús digitales, listas de precios y envíos al instante',
        'Califica reservas de mesa, catering y pedidos por volumen',
        'Envía alertas estructuradas directamente a su equipo de ventas',
      ],
      cta: 'Explorar Alimentos y Bebidas',
      imageAlt: 'Interior luminoso y moderno de un restaurante y cafetería',
    },
    metrics: [
      { value: '< 1 seg', label: 'Primera respuesta habitual en WhatsApp y chat web' },
      { value: '24/7', label: 'Cobertura en noches, fines de semana y horas pico' },
      { value: '4 Canales', label: 'WhatsApp, llamadas de voz, Instagram y chat web' },
      { value: '< 7 días', label: 'Puesta en marcha habitual sin cambiar su software' },
    ],
    processTitle: 'Fácil de implementar junto a sus herramientas actuales',
    processSub:
      'Sin migraciones pesadas ni curva de aprendizaje compleja. Configuramos Voxabot en tres fases claras.',
    steps: [
      {
        index: '01',
        title: 'Conecte sus canales',
        body: 'Comience con WhatsApp y añada llamadas entrantes, Instagram, Facebook y chat web cuando lo necesite.',
      },
      {
        index: '02',
        title: 'Cargue el conocimiento del negocio',
        body: 'Entrenamos al asistente con sus preguntas frecuentes aprobadas, menús o servicios, horarios y reglas de escalado.',
      },
      {
        index: '03',
        title: 'Capte y derive cada consulta',
        body: 'Las preguntas frecuentes se responden al instante mientras reservas y pedidos clave notifican a su equipo.',
      },
    ],
    ctaBanner: {
      eyebrow: 'Demo en Vivo',
      title: 'Compruebe cómo Voxabot responde por chat y voz en tiempo real.',
      body: 'Envíe un mensaje o realice una llamada de voz por WhatsApp para probar el asistente en vivo, o reserve una demostración personalizada.',
      primary: 'Reservar una Demo',
      secondary: 'Escribir por WhatsApp',
      note: 'Línea directa (chat y llamadas): +234 814 595 6772',
    },
  },
};

export default function HomeView({ setActiveTab, language }: HomeViewProps) {
  const copy = gatewayCopy[language] || gatewayCopy.en;
  const [healthcareImgError, setHealthcareImgError] = useState(false);
  const [fbImgError, setFbImgError] = useState(false);

  const handleSelectIndustry = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative z-10 bg-[#F7F8FA] dark:bg-[#0B0D12] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Subtle architectural wash behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_75%_60%_at_50%_0%,rgba(0,82,255,0.06),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_60%_at_50%_0%,rgba(59,130,246,0.12),transparent_70%)]"
      />

      {/* Section 1: Hero & Two-Portal Industry Gateway */}
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-20 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-3xl text-center mb-12 sm:mb-16">
          <p className="text-xs sm:text-[13px] font-medium text-slate-500 dark:text-slate-400 tracking-wide mb-4">
            {copy.eyebrow}
          </p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.08] tracking-[-0.03em] text-slate-950 dark:text-white [text-wrap:balance]"
          >
            {copy.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 mx-auto max-w-2xl text-[15px] sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 font-normal"
          >
            {copy.subheadline}
          </motion.p>
        </div>

        {/* Two Elegant Light Solution Portals */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Portal: Voxabot for Healthcare */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => handleSelectIndustry('healthcare-home')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleSelectIndustry('healthcare-home');
              }
            }}
            role="button"
            tabIndex={0}
            id="gateway-healthcare-card"
            className="group flex flex-col overflow-hidden rounded-2xl bg-white dark:bg-[#11151E] border border-slate-200/80 dark:border-white/10 hover:border-[#0052FF]/40 dark:hover:border-blue-400/40 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(15,23,42,0.18)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F8FA] dark:focus-visible:ring-offset-[#0B0D12]"
          >
            {/* Editorial Visual Header */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-800/60">
              {!healthcareImgError ? (
                <img
                  src={healthcareImage}
                  alt={copy.healthcare.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setHealthcareImgError(true)}
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-blue-50 via-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 text-[#0052FF] dark:text-blue-400">
                  <Stethoscope className="h-10 w-10" strokeWidth={1.5} />
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {copy.healthcare.title}
                  </span>
                </div>
              )}
            </div>

            {/* Content Area */}
            <div className="flex flex-1 flex-col p-6 sm:p-8 lg:p-9">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {copy.healthcare.kicker}
              </p>

              <h2 className="mt-2 font-display text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-slate-950 dark:text-white leading-snug">
                {copy.healthcare.title}
              </h2>

              <p className="mt-2 text-sm font-medium text-[#0052FF] dark:text-blue-400 leading-relaxed">
                {copy.healthcare.tagline}
              </p>

              <p className="mt-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 font-normal">
                {copy.healthcare.description}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-slate-100 dark:border-white/10 pt-5 text-sm text-slate-600 dark:text-slate-300 font-normal">
                {copy.healthcare.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0052FF]/70 dark:bg-blue-400/70"
                    />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectIndustry('healthcare-home');
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] hover:bg-[#0052FF] dark:bg-white dark:text-slate-950 dark:hover:bg-blue-500 dark:hover:text-white px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052FF] focus-visible:ring-offset-2"
                >
                  <span>{copy.healthcare.cta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </motion.article>

          {/* Portal: Voxabot for Food & Beverage */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => handleSelectIndustry('food-beverage')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleSelectIndustry('food-beverage');
              }
            }}
            role="button"
            tabIndex={0}
            id="gateway-foodbev-card"
            className="group flex flex-col overflow-hidden rounded-2xl bg-white dark:bg-[#11151E] border border-slate-200/80 dark:border-white/10 hover:border-emerald-600/40 dark:hover:border-emerald-400/40 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(15,23,42,0.18)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F8FA] dark:focus-visible:ring-offset-[#0B0D12]"
          >
            {/* Editorial Visual Header */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-800/60">
              {!fbImgError ? (
                <img
                  src={foodBeverageImage}
                  alt={copy.foodBeverage.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setFbImgError(true)}
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-emerald-50 via-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 text-emerald-700 dark:text-emerald-400">
                  <UtensilsCrossed className="h-10 w-10" strokeWidth={1.5} />
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {copy.foodBeverage.title}
                  </span>
                </div>
              )}
            </div>

            {/* Content Area */}
            <div className="flex flex-1 flex-col p-6 sm:p-8 lg:p-9">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {copy.foodBeverage.kicker}
              </p>

              <h2 className="mt-2 font-display text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-slate-950 dark:text-white leading-snug">
                {copy.foodBeverage.title}
              </h2>

              <p className="mt-2 text-sm font-medium text-emerald-700 dark:text-emerald-400 leading-relaxed">
                {copy.foodBeverage.tagline}
              </p>

              <p className="mt-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 font-normal">
                {copy.foodBeverage.description}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-slate-100 dark:border-white/10 pt-5 text-sm text-slate-600 dark:text-slate-300 font-normal">
                {copy.foodBeverage.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600/70 dark:bg-emerald-400/70"
                    />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectIndustry('food-beverage');
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] hover:bg-emerald-700 dark:bg-white dark:text-slate-950 dark:hover:bg-emerald-500 dark:hover:text-white px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                >
                  <span>{copy.foodBeverage.cta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* Section 2: Clean Operational Strip */}
      <section className="border-y border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0E121A]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {copy.metrics.map((item) => (
              <div key={item.value} className="text-left">
                <p className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white tabular-nums">
                  {item.value}
                </p>
                <p className="mt-1.5 text-sm leading-snug text-slate-500 dark:text-slate-400 font-normal">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Concise 3-Step Implementation Overview */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white leading-tight [text-wrap:balance]">
            {copy.processTitle}
          </h2>
          <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 font-normal">
            {copy.processSub}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 border-t border-slate-200/80 dark:border-white/10 pt-10">
          {copy.steps.map((step) => (
            <div key={step.index} className="space-y-3">
              <p className="font-mono text-xs font-medium text-[#0052FF] dark:text-blue-400 tabular-nums">
                {step.index}
              </p>
              <h3 className="font-display text-lg font-semibold tracking-[-0.01em] text-slate-950 dark:text-white">
                {step.title}
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 font-normal">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Quiet Conversion & Live Demo Band */}
      <section className="border-t border-slate-200/80 dark:border-white/10 bg-[#EEF2F7] dark:bg-[#11151E]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-[#0052FF] dark:text-blue-400">
                {copy.ctaBanner.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white leading-tight [text-wrap:balance]">
                {copy.ctaBanner.title}
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 font-normal">
                {copy.ctaBanner.body}
              </p>
              <p className="pt-1 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 font-medium tabular-nums">
                <Phone className="h-4 w-4 text-slate-400 shrink-0" />
                <span>{copy.ctaBanner.note}</span>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleSelectIndustry('book-demo')}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0052FF] hover:bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052FF] focus-visible:ring-offset-2"
              >
                <span>{copy.ctaBanner.primary}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="https://wa.me/2348145956772"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white hover:bg-slate-50 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-300 dark:border-white/15 px-6 py-3.5 text-sm font-semibold text-slate-900 dark:text-white transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2"
              >
                <MessageSquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>{copy.ctaBanner.secondary}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
