/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Stethoscope,
  UtensilsCrossed,
  Phone,
  PhoneIncoming,
  MessageSquare,
  Globe,
  CheckCheck,
  Share2,
  UserCheck,
  Mic,
} from 'lucide-react';
import { ActiveTab } from '../types';
import { Language } from '../locales';

interface HomeViewProps {
  setActiveTab: (tab: ActiveTab) => void;
  language: Language;
}

type ChannelMode = 'chat' | 'voice';

interface PreviewMessage {
  sender: 'customer' | 'ai';
  text: string;
  time: string;
}

interface SectorCopy {
  kicker: string;
  title: string;
  tagline: string;
  description: string;
  points: string[];
  cta: string;
  chatLabel: string;
  voiceLabel: string;
  chatHeader: string;
  chatSub: string;
  messages: PreviewMessage[];
  chatOutcome: string;
  voiceCaller: string;
  voiceDuration: string;
  voicePrompt: string;
  voiceReply: string;
  voiceOutcome: string;
}

const gatewayCopy: Record<
  Language,
  {
    eyebrow: string;
    headline: string;
    subheadline: string;
    channelsLine: string[];
    healthcare: SectorCopy;
    foodBeverage: SectorCopy;
    metrics: Array<{ value: string; label: string }>;
    channelsTitle: string;
    channelsSub: string;
    channels: Array<{
      title: string;
      description: string;
      icon: 'whatsapp' | 'voice' | 'social' | 'handoff';
    }>;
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
    eyebrow: 'Voxabot AI Solutions',
    headline: 'AI assistants that answer every message and call.',
    subheadline:
      'Choose your industry to see how Voxabot handles WhatsApp enquiries, phone calls, bookings, and orders 24/7 alongside your existing team.',
    channelsLine: ['WhatsApp Business', 'AI Voice Calls', 'Instagram & Facebook DMs', 'Website Chat'],
    healthcare: {
      kicker: 'Clinics · Hospitals · Diagnostic Labs',
      title: 'Voxabot for Healthcare',
      tagline: 'Faster patient replies without replacing your front desk.',
      description:
        'Handles appointment requests, opening hours, pre-test fasting guides, lab result readiness checks, and missed-call WhatsApp follow-ups.',
      points: [
        'Instant answers for hours, fees, and directions',
        'Appointment capture synced to your team calendar',
        'Strict non-clinical boundaries with staff escalation',
      ],
      cta: 'Explore Healthcare',
      chatLabel: 'WhatsApp',
      voiceLabel: 'Voice Call',
      chatHeader: 'Clinic Assistant',
      chatSub: 'WhatsApp · Replies in under 1s',
      messages: [
        {
          sender: 'customer',
          text: 'Hi, is my blood test result ready? Also can I book Dr. Amadi for Friday morning?',
          time: '09:42',
        },
        {
          sender: 'ai',
          text: 'Your lab file is ready for pickup (8 AM–5 PM). I have reserved Dr. Amadi for Friday at 10:00 AM — reply YES to confirm.',
          time: '09:42',
        },
      ],
      chatOutcome: 'Appointment logged · Result status only (no clinical advice)',
      voiceCaller: 'Inbound Patient Call',
      voiceDuration: '0:34',
      voicePrompt: '“Hello, what time does your lab open tomorrow, and do I need to fast for a lipid profile?”',
      voiceReply:
        '“We open at 7:30 AM. Yes, please fast for 9–12 hours before a lipid profile. I can send these prep instructions to your WhatsApp now.”',
      voiceOutcome: 'Call answered instantly · Prep guide sent on WhatsApp',
    },
    foodBeverage: {
      kicker: 'Restaurants · Lounges · Distributors',
      title: 'Voxabot for Food & Beverage',
      tagline: 'Capture every order, booking, and wholesale lead in seconds.',
      description:
        'Works for restaurants, cafés, bakeries, cloud kitchens, and bulk distributors — sharing menus, qualifying orders, and alerting your sales team.',
      points: [
        'Instant digital menus, price sheets, and delivery zones',
        'Table bookings, catering, and bulk carton qualification',
        'Structured hot-lead alerts sent straight to your reps',
      ],
      cta: 'Explore Food & Beverage',
      chatLabel: 'WhatsApp',
      voiceLabel: 'Voice Call',
      chatHeader: 'Sales & Ordering Assistant',
      chatSub: 'WhatsApp · Replies in under 1s',
      messages: [
        {
          sender: 'customer',
          text: 'Do you have 50 cartons of mango juice ready for delivery to Ikeja this week?',
          time: '14:18',
        },
        {
          sender: 'ai',
          text: 'Yes, we are in stock. I have shared our wholesale price sheet and logged 50 cartons for Ikeja. Please confirm your name to notify sales.',
          time: '14:18',
        },
      ],
      chatOutcome: 'Hot wholesale lead alerted to sales team · Price sheet sent',
      voiceCaller: 'Inbound Order & Booking Call',
      voiceDuration: '0:28',
      voicePrompt: '“Hi, I would like to reserve a VIP table for six tonight at 8 PM and see the drinks menu.”',
      voiceReply:
        '“I have noted a table request for six at 8 PM tonight. I am sending our full menu and booking confirmation link to your WhatsApp right now.”',
      voiceOutcome: 'Reservation logged · Menu link delivered on WhatsApp',
    },
    metrics: [
      { value: '< 1 sec', label: 'Typical first response on WhatsApp and web chat' },
      { value: '24/7', label: 'Coverage across evenings, weekends, and peak hours' },
      { value: '4 Channels', label: 'WhatsApp, voice calls, Instagram DMs, and web chat' },
      { value: 'Under 7 days', label: 'Typical setup window with zero software replacement' },
    ],
    channelsTitle: 'One assistant across every channel your customers use',
    channelsSub:
      'Start with WhatsApp and connect phone calls, social messages, or website chat whenever your team is ready.',
    channels: [
      {
        title: 'WhatsApp Messages',
        description:
          'Answers FAQs, shares menus or prep guides, captures booking and order details, and sends timely follow-up reminders.',
        icon: 'whatsapp',
      },
      {
        title: 'Inbound Voice Calls',
        description:
          'Picks up calls during rush hours or after closing, answers common questions naturally, and sends details straight to WhatsApp.',
        icon: 'voice',
      },
      {
        title: 'Instagram, Facebook & Web Chat',
        description:
          'Responds to DMs, ad enquiries, and website visitors immediately so serious buyers and patients never slip away.',
        icon: 'social',
      },
      {
        title: 'Instant Human Escalation',
        description:
          'Captures structured details and alerts your staff whenever a request needs clinical judgment, custom pricing, or payment closing.',
        icon: 'handoff',
      },
    ],
    processTitle: 'Built to work alongside your current workflow',
    processSub:
      'No complex migrations or staff retraining. We configure Voxabot around your real enquiries in three steps.',
    steps: [
      {
        index: '01',
        title: 'Connect your channels',
        body: 'Link your WhatsApp number first, then optionally add phone calls, Instagram DMs, Facebook messages, and website chat.',
      },
      {
        index: '02',
        title: 'Add your business knowledge',
        body: 'We train your assistant on approved FAQs, menus or service lists, pricing rules, opening hours, and delivery areas.',
      },
      {
        index: '03',
        title: 'Capture and route every enquiry',
        body: 'Routine questions get instant answers while qualified bookings, bulk orders, and sensitive requests alert your team.',
      },
    ],
    ctaBanner: {
      eyebrow: 'Try It Live',
      title: 'See how Voxabot chats and answers calls in real time.',
      body: 'Send a WhatsApp message or place a WhatsApp voice call to test our live agent, or schedule a guided demo tailored to your business.',
      primary: 'Book a Free Demo',
      secondary: 'Message on WhatsApp',
      note: 'Live WhatsApp & Voice line: +234 814 595 6772',
    },
  },
  fr: {
    eyebrow: 'Voxabot AI Solutions',
    headline: 'Des assistants IA qui répondent à chaque message et appel.',
    subheadline:
      'Sélectionnez votre secteur pour découvrir comment Voxabot gère WhatsApp, les appels, les réservations et les commandes 24h/24.',
    channelsLine: ['WhatsApp Business', 'Appels Vocaux IA', 'Instagram & Facebook', 'Chat Web'],
    healthcare: {
      kicker: 'Cliniques · Hôpitaux · Laboratoires',
      title: 'Voxabot pour la Santé',
      tagline: 'Répondez plus vite aux patients sans remplacer votre accueil.',
      description:
        'Gère les demandes de rendez-vous, les horaires, les consignes de préparation, le statut des résultats et le suivi des appels manqués.',
      points: [
        'Réponses immédiates sur les horaires, tarifs et adresses',
        'Prise de rendez-vous synchronisée avec votre équipe',
        'Limites strictement non cliniques avec escalade humaine',
      ],
      cta: 'Explorer Santé',
      chatLabel: 'WhatsApp',
      voiceLabel: 'Appel vocal',
      chatHeader: 'Assistant Clinique',
      chatSub: 'WhatsApp · Réponse en < 1s',
      messages: [
        {
          sender: 'customer',
          text: 'Bonjour, mes résultats sanguins sont-ils prêts ? Puis-je réserver le Dr. Amadi vendredi matin ?',
          time: '09:42',
        },
        {
          sender: 'ai',
          text: 'Votre dossier est prêt au retrait (8h–17h). Créneau réservé avec le Dr. Amadi vendredi à 10h00 — répondez OUI pour confirmer.',
          time: '09:42',
        },
      ],
      chatOutcome: 'Rendez-vous enregistré · Statut seul (aucun avis médical)',
      voiceCaller: 'Appel patient entrant',
      voiceDuration: '0:34',
      voicePrompt: '« À quelle heure ouvre le laboratoire demain, et dois-je être à jeun pour un bilan lipidique ? »',
      voiceReply:
        '« Nous ouvrons à 7h30. Oui, un jeûne de 9 à 12h est recommandé. Je vous envoie les consignes sur WhatsApp maintenant. »',
      voiceOutcome: 'Appel pris instantanément · Guide envoyé sur WhatsApp',
    },
    foodBeverage: {
      kicker: 'Restaurants · Lounges · Distributeurs',
      title: 'Voxabot pour la Restauration & Boissons',
      tagline: 'Captez chaque commande, réservation et demande grossiste en secondes.',
      description:
        'Pour restaurants, cafés, boulangeries, cuisines cloud et distributeurs : envoi des menus, qualification des commandes et alertes équipe.',
      points: [
        'Menus numériques, tarifs et zones de livraison instantanés',
        'Réservations, traiteur et qualification des commandes en gros',
        'Alertes structurées envoyées directement à vos équipes',
      ],
      cta: 'Explorer Restauration',
      chatLabel: 'WhatsApp',
      voiceLabel: 'Appel vocal',
      chatHeader: 'Assistant Ventes & Commandes',
      chatSub: 'WhatsApp · Réponse en < 1s',
      messages: [
        {
          sender: 'customer',
          text: 'Avez-vous 50 cartons de jus de mangue livrables à Ikeja cette semaine ?',
          time: '14:18',
        },
        {
          sender: 'ai',
          text: 'Oui, en stock. Je viens d’envoyer la grille tarifaire et d’enregistrer 50 cartons pour Ikeja. Confirmez votre nom pour alerter l’équipe.',
          time: '14:18',
        },
      ],
      chatOutcome: 'Lead grossiste transmis · Grille tarifaire envoyée',
      voiceCaller: 'Appel réservation & commande',
      voiceDuration: '0:28',
      voicePrompt: '« Bonjour, je souhaite réserver une table VIP pour six ce soir à 20h et voir la carte. »',
      voiceReply:
        '« C’est noté pour six personnes à 20h ce soir. Je vous envoie la carte complète et le lien de confirmation sur WhatsApp. »',
      voiceOutcome: 'Réservation enregistrée · Menu envoyé sur WhatsApp',
    },
    metrics: [
      { value: '< 1 sec', label: 'Réponse initiale typique sur WhatsApp et chat web' },
      { value: '24/7', label: 'Couverture soirées, week-ends et heures de pointe' },
      { value: '4 Canaux', label: 'WhatsApp, appels vocaux, Instagram et chat web' },
      { value: '< 7 jours', label: 'Mise en ligne habituelle sans remplacer vos outils' },
    ],
    channelsTitle: 'Un seul assistant sur tous les canaux de vos clients',
    channelsSub:
      'Démarrez sur WhatsApp et ajoutez les appels, les réseaux sociaux ou le chat web quand votre équipe est prête.',
    channels: [
      {
        title: 'Messages WhatsApp',
        description:
          'Répond aux FAQ, envoie menus ou guides de préparation, collecte les demandes et assure les rappels automatiques.',
        icon: 'whatsapp',
      },
      {
        title: 'Appels Vocaux Entrants',
        description:
          'Décroche pendant les pics ou hors horaires, répond naturellement et envoie les informations sur WhatsApp.',
        icon: 'voice',
      },
      {
        title: 'Instagram, Facebook & Web',
        description:
          'Répond immédiatement aux DM, campagnes et visiteurs du site pour ne laisser filer aucune demande sérieuse.',
        icon: 'social',
      },
      {
        title: 'Escalade Humaine Instantanée',
        description:
          'Structure chaque demande et alerte votre équipe dès qu’un cas exige un avis clinique, un devis ou un paiement.',
        icon: 'handoff',
      },
    ],
    processTitle: 'Conçu pour fonctionner avec vos outils actuels',
    processSub:
      'Aucune migration lourde ni formation complexe. Nous configurons Voxabot en trois étapes claires.',
    steps: [
      {
        index: '01',
        title: 'Connectez vos canaux',
        body: 'Reliez d’abord WhatsApp, puis ajoutez si besoin les appels, Instagram, Facebook et le chat web.',
      },
      {
        index: '02',
        title: 'Ajoutez vos informations',
        body: 'Nous formons l’assistant avec vos FAQ validées, menus ou prestations, tarifs, horaires et zones de livraison.',
      },
      {
        index: '03',
        title: 'Captez et orientez chaque demande',
        body: 'Les questions simples sont traitées aussitôt et les demandes clés alertent immédiatement votre équipe.',
      },
    ],
    ctaBanner: {
      eyebrow: 'Essai en Direct',
      title: 'Écoutez et testez Voxabot par message et par appel.',
      body: 'Envoyez un message ou passez un appel vocal WhatsApp pour essayer notre agent en direct, ou réservez une démo guidée.',
      primary: 'Réserver une Démo',
      secondary: 'Écrire sur WhatsApp',
      note: 'Ligne WhatsApp & Voix : +234 814 595 6772',
    },
  },
  es: {
    eyebrow: 'Voxabot AI Solutions',
    headline: 'Asistentes de IA que responden cada mensaje y llamada.',
    subheadline:
      'Elija su industria para ver cómo Voxabot atiende WhatsApp, llamadas, reservas y pedidos 24/7 junto a su equipo actual.',
    channelsLine: ['WhatsApp Business', 'Llamadas de Voz IA', 'Instagram y Facebook', 'Chat Web'],
    healthcare: {
      kicker: 'Clínicas · Hospitales · Laboratorios',
      title: 'Voxabot para Salud',
      tagline: 'Responda a sus pacientes más rápido sin reemplazar a su recepción.',
      description:
        'Gestiona citas, horarios, guías de preparación previas a análisis, estado de resultados y seguimiento por WhatsApp ante llamadas perdidas.',
      points: [
        'Respuestas inmediatas sobre horarios, tarifas y ubicación',
        'Registro de citas sincronizado con su equipo',
        'Límites estrictamente no clínicos con escalado humano',
      ],
      cta: 'Explorar Salud',
      chatLabel: 'WhatsApp',
      voiceLabel: 'Llamada',
      chatHeader: 'Asistente Clínico',
      chatSub: 'WhatsApp · Respuesta en < 1s',
      messages: [
        {
          sender: 'customer',
          text: 'Hola, ¿está listo mi análisis de sangre? ¿Puedo agendar con el Dr. Amadi el viernes?',
          time: '09:42',
        },
        {
          sender: 'ai',
          text: 'Su resultado está listo para recoger (8:00–17:00). Reservé al Dr. Amadi el viernes a las 10:00 — responda SÍ para confirmar.',
          time: '09:42',
        },
      ],
      chatOutcome: 'Cita registrada · Solo estado (sin diagnóstico)',
      voiceCaller: 'Llamada entrante de paciente',
      voiceDuration: '0:34',
      voicePrompt: '“¿A qué hora abre el laboratorio mañana y debo ir en ayunas para el perfil lipídico?”',
      voiceReply:
        '“Abrimos a las 7:30. Sí, ayune entre 9 y 12 horas. Le envío las instrucciones a su WhatsApp ahora mismo.”',
      voiceOutcome: 'Llamada atendida al instante · Guía enviada por WhatsApp',
    },
    foodBeverage: {
      kicker: 'Restaurantes · Lounges · Distribuidores',
      title: 'Voxabot para Alimentos y Bebidas',
      tagline: 'Capte cada pedido, reserva y consulta mayorista en segundos.',
      description:
        'Para restaurantes, cafeterías, panaderías, cocinas ocultas y distribuidores: comparte menús, califica pedidos y avisa a su equipo.',
      points: [
        'Menús digitales, listas de precios y zonas de envío al instante',
        'Reservas de mesa, catering y pedidos mayoristas calificados',
        'Alertas estructuradas enviadas directo a su equipo comercial',
      ],
      cta: 'Explorar Alimentos y Bebidas',
      chatLabel: 'WhatsApp',
      voiceLabel: 'Llamada',
      chatHeader: 'Asistente de Ventas y Pedidos',
      chatSub: 'WhatsApp · Respuesta en < 1s',
      messages: [
        {
          sender: 'customer',
          text: '¿Tienen 50 cajas de jugo de mango para entrega en Ikeja esta semana?',
          time: '14:18',
        },
        {
          sender: 'ai',
          text: 'Sí, hay stock disponible. Envié nuestra lista mayorista y registré 50 cajas para Ikeja. Confirme su nombre para avisar a ventas.',
          time: '14:18',
        },
      ],
      chatOutcome: 'Lead mayorista enviado a ventas · Lista compartida',
      voiceCaller: 'Llamada de reserva y pedido',
      voiceDuration: '0:28',
      voicePrompt: '“Hola, quiero reservar una mesa VIP para seis hoy a las 8 PM y ver la carta de bebidas.”',
      voiceReply:
        '“Anotada la solicitud para seis a las 8 PM. Le envío el menú completo y el enlace de confirmación a su WhatsApp.”',
      voiceOutcome: 'Reserva registrada · Menú enviado por WhatsApp',
    },
    metrics: [
      { value: '< 1 seg', label: 'Primera respuesta habitual en WhatsApp y chat web' },
      { value: '24/7', label: 'Cobertura en noches, fines de semana y horas pico' },
      { value: '4 Canales', label: 'WhatsApp, llamadas de voz, Instagram y chat web' },
      { value: '< 7 días', label: 'Puesta en marcha habitual sin cambiar su software' },
    ],
    channelsTitle: 'Un solo asistente en cada canal que usan sus clientes',
    channelsSub:
      'Comience con WhatsApp y sume llamadas, redes sociales o chat web cuando su equipo esté listo.',
    channels: [
      {
        title: 'Mensajes de WhatsApp',
        description:
          'Responde preguntas frecuentes, comparte menús o guías, registra reservas y envía recordatorios oportunos.',
        icon: 'whatsapp',
      },
      {
        title: 'Llamadas de Voz Entrantes',
        description:
          'Atiende en horas pico o fuera de horario, conversa con naturalidad y envía los detalles a WhatsApp.',
        icon: 'voice',
      },
      {
        title: 'Instagram, Facebook y Web',
        description:
          'Responde DMs, anuncios y visitantes del sitio al instante para no perder ningún contacto valioso.',
        icon: 'social',
      },
      {
        title: 'Escalado Humano Inmediato',
        description:
          'Recopila datos claros y avisa a su personal cuando un caso requiere criterio clínico, cotización o cobro.',
        icon: 'handoff',
      },
    ],
    processTitle: 'Diseñado para trabajar junto a sus herramientas actuales',
    processSub:
      'Sin migraciones complejas ni curvas de aprendizaje. Configuramos Voxabot en tres pasos claros.',
    steps: [
      {
        index: '01',
        title: 'Conecte sus canales',
        body: 'Vincule primero su WhatsApp y luego sume llamadas, Instagram, Facebook y chat web si lo necesita.',
      },
      {
        index: '02',
        title: 'Cargue el conocimiento del negocio',
        body: 'Entrenamos al asistente con sus preguntas aprobadas, menús o servicios, precios, horarios y entregas.',
      },
      {
        index: '03',
        title: 'Capte y derive cada consulta',
        body: 'Las preguntas rutinarias se responden al instante y los pedidos o citas prioritarias notifican a su equipo.',
      },
    ],
    ctaBanner: {
      eyebrow: 'Pruébelo en Vivo',
      title: 'Compruebe cómo Voxabot chatea y atiende llamadas en tiempo real.',
      body: 'Envíe un mensaje o realice una llamada por WhatsApp para probar nuestro agente, o reserve una demostración guiada.',
      primary: 'Reservar una Demo',
      secondary: 'Escribir por WhatsApp',
      note: 'Línea WhatsApp y Voz: +234 814 595 6772',
    },
  },
};

function ChannelPreview({
  sector,
  accent,
  mode,
  onModeChange,
}: {
  sector: SectorCopy;
  accent: 'blue' | 'emerald';
  mode: ChannelMode;
  onModeChange: (next: ChannelMode) => void;
}) {
  const isBlue = accent === 'blue';

  const bgGradient = isBlue
    ? 'bg-gradient-to-br from-[#EEF4FF] via-[#F6F9FF] to-[#E8F0FE] dark:from-[#0E172A] dark:via-[#111B30] dark:to-[#0C1425]'
    : 'bg-gradient-to-br from-[#ECFDF5] via-[#F4FBF8] to-[#E3F7EE] dark:from-[#0A1E16] dark:via-[#0E241B] dark:to-[#081711]';

  const activeTabClass = isBlue
    ? 'bg-white text-[#0052FF] shadow-sm dark:bg-slate-800 dark:text-blue-400'
    : 'bg-white text-emerald-700 shadow-sm dark:bg-slate-800 dark:text-emerald-400';

  const aiBubbleClass = isBlue
    ? 'bg-[#0052FF] text-white'
    : 'bg-emerald-700 text-white';

  const iconTintClass = isBlue
    ? 'bg-blue-50 text-[#0052FF] dark:bg-blue-500/15 dark:text-blue-400'
    : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400';

  const waveColorClass = isBlue
    ? 'bg-[#0052FF]/75 dark:bg-blue-400/80'
    : 'bg-emerald-600/75 dark:bg-emerald-400/80';

  const stopBubble = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.stopPropagation();
  };

  return (
    <div className={`${bgGradient} p-5 sm:p-6 border-b border-slate-200/70 dark:border-white/10`}>
      {/* Interactive preview switcher */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200 min-w-0">
          <span className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${iconTintClass}`}>
            {isBlue ? <Stethoscope className="h-3.5 w-3.5" /> : <UtensilsCrossed className="h-3.5 w-3.5" />}
          </span>
          <span className="truncate">{sector.chatHeader}</span>
        </div>

        <div
          onClick={stopBubble}
          onKeyDown={stopBubble}
          role="tablist"
          aria-label={`${sector.title} preview mode`}
          className="inline-flex shrink-0 items-center gap-0.5 rounded-lg bg-slate-900/[0.06] dark:bg-white/10 p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'chat'}
            onClick={(e) => {
              e.stopPropagation();
              onModeChange('chat');
            }}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'chat'
                ? activeTabClass
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            <MessageSquare className="h-3 w-3 shrink-0" />
            <span>{sector.chatLabel}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'voice'}
            onClick={(e) => {
              e.stopPropagation();
              onModeChange('voice');
            }}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'voice'
                ? activeTabClass
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            <Phone className="h-3 w-3 shrink-0" />
            <span>{sector.voiceLabel}</span>
          </button>
        </div>
      </div>

      {/* Product Conversation Surface */}
      <div className="rounded-xl bg-white dark:bg-[#0B0F17] p-4 shadow-[0_10px_28px_-18px_rgba(15,23,42,0.22)] border border-slate-200/70 dark:border-white/10 min-h-[214px] flex flex-col justify-between">
        <AnimatePresence mode="wait" initial={false}>
          {mode === 'chat' ? (
            <motion.div
              key="chat"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-1 flex-col justify-between gap-3"
            >
              <div className="space-y-2.5">
                {sector.messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col ${msg.sender === 'customer' ? 'items-start' : 'items-end'}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-xl px-3.5 py-2.5 text-[12.5px] leading-[1.45] font-normal ${
                        msg.sender === 'customer'
                          ? 'bg-slate-100 text-slate-800 rounded-tl-sm dark:bg-slate-800 dark:text-slate-100'
                          : `${aiBubbleClass} rounded-tr-sm`
                      }`}
                    >
                      {msg.text}
                    </div>
                    <div className="mt-1 flex items-center gap-1 px-1 text-[10px] text-slate-400 tabular-nums">
                      <span>{msg.sender === 'customer' ? 'Customer' : 'Voxabot AI'}</span>
                      <span aria-hidden="true">·</span>
                      <span>{msg.time}</span>
                      {msg.sender === 'ai' && (
                        <CheckCheck className="h-3 w-3 text-slate-400" aria-hidden="true" />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-100 dark:border-white/10 pt-2.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {sector.chatOutcome}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="voice"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-1 flex-col justify-between gap-3"
            >
              {/* Call header & static clean audio bar graphic */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${iconTintClass}`}>
                    <PhoneIncoming className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                      {sector.voiceCaller}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      Answered · {sector.voiceDuration}
                    </p>
                  </div>
                </div>

                {/* Clean waveform bars */}
                <div className="flex items-center gap-[3px] h-6 shrink-0" aria-hidden="true">
                  {[8, 16, 22, 12, 19, 10, 17, 7, 14].map((h, i) => (
                    <span
                      key={i}
                      className={`w-[3px] rounded-full ${waveColorClass}`}
                      style={{ height: `${h}px` }}
                    />
                  ))}
                </div>
              </div>

              {/* Clean transcript snippet */}
              <div className="space-y-2 text-[12.5px] leading-[1.45]">
                <p className="text-slate-600 dark:text-slate-300 font-normal">
                  <span className="font-semibold text-slate-800 dark:text-slate-100 mr-1.5">Caller:</span>
                  {sector.voicePrompt}
                </p>
                <p className="text-slate-700 dark:text-slate-200 font-normal">
                  <span className={`font-semibold mr-1.5 ${isBlue ? 'text-[#0052FF] dark:text-blue-400' : 'text-emerald-700 dark:text-emerald-400'}`}>
                    Voxabot:
                  </span>
                  {sector.voiceReply}
                </p>
              </div>

              <div className="border-t border-slate-100 dark:border-white/10 pt-2.5 flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <Mic className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{sector.voiceOutcome}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function HomeView({ setActiveTab, language }: HomeViewProps) {
  const copy = gatewayCopy[language] || gatewayCopy.en;
  const [healthcareMode, setHealthcareMode] = useState<ChannelMode>('chat');
  const [fbMode, setFbMode] = useState<ChannelMode>('chat');

  const handleSelectIndustry = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderChannelIcon = (type: 'whatsapp' | 'voice' | 'social' | 'handoff') => {
    switch (type) {
      case 'whatsapp':
        return <MessageSquare className="h-4.5 w-4.5 text-emerald-700 dark:text-emerald-400" strokeWidth={1.8} />;
      case 'voice':
        return <Phone className="h-4.5 w-4.5 text-[#0052FF] dark:text-blue-400" strokeWidth={1.8} />;
      case 'social':
        return <Share2 className="h-4.5 w-4.5 text-slate-700 dark:text-slate-300" strokeWidth={1.8} />;
      case 'handoff':
        return <UserCheck className="h-4.5 w-4.5 text-[#0052FF] dark:text-blue-400" strokeWidth={1.8} />;
    }
  };

  return (
    <div className="relative z-10 bg-[#F7F8FA] dark:bg-[#0B0D12] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Subtle light-first architectural wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[540px] bg-[radial-gradient(ellipse_75%_60%_at_50%_0%,rgba(0,82,255,0.06),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_60%_at_50%_0%,rgba(59,130,246,0.12),transparent_70%)]"
      />

      {/* Section 1: Hero & Interactive Product-First Sector Portals */}
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-18 sm:pb-24">
        <div className="mx-auto max-w-3xl text-center mb-12 sm:mb-14">
          <p className="text-xs sm:text-[13px] font-medium text-slate-500 dark:text-slate-400 tracking-wide mb-3.5">
            {copy.eyebrow}
          </p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold text-[clamp(2.2rem,4.4vw,3.65rem)] leading-[1.08] tracking-[-0.03em] text-slate-950 dark:text-white [text-wrap:balance]"
          >
            {copy.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4.5 mx-auto max-w-2xl text-[15px] sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 font-normal"
          >
            {copy.subheadline}
          </motion.p>

          {/* Clean unboxed channel summary line */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            {copy.channelsLine.map((channel, index) => (
              <React.Fragment key={channel}>
                {index > 0 && (
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                    ·
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  {index === 0 && <MessageSquare className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />}
                  {index === 1 && <Phone className="h-3.5 w-3.5 text-[#0052FF] dark:text-blue-400" />}
                  {index === 3 && <Globe className="h-3.5 w-3.5 text-slate-400" />}
                  <span>{channel}</span>
                </span>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Two Interactive Product-Preview Industry Portals */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Portal 1: Voxabot for Healthcare */}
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
            className="group flex flex-col overflow-hidden rounded-2xl bg-white dark:bg-[#11151E] border border-slate-200/80 dark:border-white/10 hover:border-[#0052FF]/45 dark:hover:border-blue-400/45 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(15,23,42,0.18)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F8FA] dark:focus-visible:ring-offset-[#0B0D12]"
          >
            <ChannelPreview
              sector={copy.healthcare}
              accent="blue"
              mode={healthcareMode}
              onModeChange={setHealthcareMode}
            />

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {copy.healthcare.kicker}
              </p>

              <h2 className="mt-2 font-display text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-slate-950 dark:text-white leading-snug">
                {copy.healthcare.title}
              </h2>

              <p className="mt-1.5 text-sm font-medium text-[#0052FF] dark:text-blue-400 leading-relaxed">
                {copy.healthcare.tagline}
              </p>

              <p className="mt-3.5 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 font-normal">
                {copy.healthcare.description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-slate-100 dark:border-white/10 pt-5 text-sm text-slate-600 dark:text-slate-300 font-normal">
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

              <div className="mt-auto pt-7">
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

          {/* Portal 2: Voxabot for Food & Beverage */}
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
            className="group flex flex-col overflow-hidden rounded-2xl bg-white dark:bg-[#11151E] border border-slate-200/80 dark:border-white/10 hover:border-emerald-600/45 dark:hover:border-emerald-400/45 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(15,23,42,0.18)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F8FA] dark:focus-visible:ring-offset-[#0B0D12]"
          >
            <ChannelPreview
              sector={copy.foodBeverage}
              accent="emerald"
              mode={fbMode}
              onModeChange={setFbMode}
            />

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {copy.foodBeverage.kicker}
              </p>

              <h2 className="mt-2 font-display text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-slate-950 dark:text-white leading-snug">
                {copy.foodBeverage.title}
              </h2>

              <p className="mt-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-400 leading-relaxed">
                {copy.foodBeverage.tagline}
              </p>

              <p className="mt-3.5 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 font-normal">
                {copy.foodBeverage.description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-slate-100 dark:border-white/10 pt-5 text-sm text-slate-600 dark:text-slate-300 font-normal">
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

              <div className="mt-auto pt-7">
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

      {/* Section 2: Clean Operational Benchmarks Strip */}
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

      {/* Section 3: What Voxabot Handles Across Channels */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-20 pb-10 sm:pt-24 sm:pb-12">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white leading-tight [text-wrap:balance]">
            {copy.channelsTitle}
          </h2>
          <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 font-normal">
            {copy.channelsSub}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-slate-200/80 dark:border-white/10 pt-10">
          {copy.channels.map((item) => (
            <div key={item.title} className="space-y-3">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white dark:bg-[#11151E] border border-slate-200/80 dark:border-white/10">
                {renderChannelIcon(item.icon)}
              </div>
              <h3 className="font-display text-base font-semibold tracking-[-0.01em] text-slate-950 dark:text-white">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 font-normal">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Concise 3-Step Implementation Overview */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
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

      {/* Section 5: Quiet Live Demo & Conversion Band */}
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
