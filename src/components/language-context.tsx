
"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar' | 'fr' | 'rw';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    site_title: "Kigali Story Hub",
    site_tagline: "Inspiring young minds through multilingual stories",
    home: "Home",
    stories: "Stories",
    activities: "Activities",
    books: "Books",
    resources: "Resources",
    community: "Community",
    gallery: "Gallery",
    support: "Support",
    contact: "Contact",
    hero_title: "Bringing Stories to Life",
    hero_subtitle: "Multilingual storytelling and cultural activities for children",
    start_listening: "Start Listening",
    featured_stories: "Featured Stories",
    all_ages: "All Ages",
    register: "Register Now",
    search_placeholder: "Search stories, books, activities...",
    admin_panel: "Admin Panel",
    generate_summary: "AI Summary",
    loading_summary: "Generating summary...",
    read_more: "Read Story",
    listen_now: "Listen Now",
    loading_audio: "Preparing audio...",
    stop_audio: "Stop Audio",
    themed_collections: "Themed Collections",
    cultural_tales: "Cultural Tales",
    stem_learning: "STEM & Nature",
    modern_adventures: "Modern Adventures",
    upcoming_schedule: "Upcoming Hub Schedule",
    event_time: "Time",
    event_date: "Date",
    event_status: "Status",
    event_category: "Category",
  },
  ar: {
    site_title: "مركز كيجالي للقصص",
    site_tagline: "إلهام العقول الشابة من خلال القصص متعددة اللغات",
    home: "الرئيسية",
    stories: "قصص",
    activities: "أنشطة",
    books: "كتب",
    resources: "مصادر",
    community: "مجتمع",
    gallery: "معرض",
    support: "دعم",
    contact: "اتصل بنا",
    hero_title: "إحياء القصص",
    hero_subtitle: "رواية القصص والأنشطة الثقافية متعددة اللغات للأطفال",
    start_listening: "ابدأ الاستماع",
    featured_stories: "قصص مميزة",
    all_ages: "جميع الأعمار",
    register: "سجل الآن",
    search_placeholder: "ابحث عن القصص والكتب والأنشطة...",
    admin_panel: "لوحة المسؤول",
    generate_summary: "ملخص الذكاء الاصطناعي",
    loading_summary: "جاري إنشاء الملخص...",
    read_more: "اقرأ القصة",
    listen_now: "استمع الآن",
    loading_audio: "جاري تحضير الصوت...",
    stop_audio: "إيقاف الصوت",
    themed_collections: "المجموعات المميزة",
    cultural_tales: "حكايات ثقافية",
    stem_learning: "العلوم والطبيعة",
    modern_adventures: "مغامرات حديثة",
    upcoming_schedule: "جدول الأنشطة القادمة",
    event_time: "الوقت",
    event_date: "التاريخ",
    event_status: "الحالة",
    event_category: "الفئة",
  },
  fr: {
    site_title: "Hub de contes de Kigali",
    site_tagline: "Inspirer les jeunes esprits grâce aux contes multilingues",
    home: "Accueil",
    stories: "Histoires",
    activities: "Activités",
    books: "Livres",
    resources: "Ressources",
    community: "Communauté",
    gallery: "Galerie",
    support: "Soutien",
    contact: "Contact",
    hero_title: "Donner vie aux histoires",
    hero_subtitle: "Contes multilingues et activités culturelles pour enfants",
    start_listening: "Commencer à écouter",
    featured_stories: "Histoires à la une",
    all_ages: "Tous les âges",
    register: "S'inscrire maintenant",
    search_placeholder: "Rechercher des histoires, des livres...",
    admin_panel: "Panneau Admin",
    generate_summary: "Résumé IA",
    loading_summary: "Génération du résumé...",
    read_more: "Lire l'histoire",
    listen_now: "Écouter maintenant",
    loading_audio: "Préparation de l'audio...",
    stop_audio: "Arrêter l'audio",
    themed_collections: "Collections Thématiques",
    cultural_tales: "Contes Culturels",
    stem_learning: "STEM & Nature",
    modern_adventures: "Aventures Modernes",
    upcoming_schedule: "Calendrier des activités",
    event_time: "Heure",
    event_date: "Date",
    event_status: "Statut",
    event_category: "Catégorie",
  },
  rw: {
    site_title: "Kigali Story Hub",
    site_tagline: "Gushishikariza abana binyuze mu nkuru mu ndimi nyinshi",
    home: "Ahabanza",
    stories: "Inkuru",
    activities: "Ibikorwa",
    books: "Ibitabo",
    resources: "Ibikoresho",
    community: "Umuryango",
    gallery: "Imurikagurisha",
    support: "Gushyigikira",
    contact: "Twandikire",
    hero_title: "Inkuru zibaho",
    hero_subtitle: "Kuvuga inkuru n'ibikorwa by'umuco mu ndimi nyinshi",
    start_listening: "Tangira utege amatwi",
    featured_stories: "Inkuru zatoranyijwe",
    all_ages: "Imyaka yose",
    register: "Iyandikishe ubu",
    search_placeholder: "Shakisha inkuru, ibitabo...",
    admin_panel: "Admin",
    generate_summary: "Incamake ya AI",
    loading_summary: "Gukora incamake...",
    read_more: "Soma inkuru",
    listen_now: "Umva ubu",
    loading_audio: "Itegura amajwi...",
    stop_audio: "Hagarika",
    themed_collections: "Inkuru Zatoranyijwe",
    cultural_tales: "Inkuru z'umuco",
    stem_learning: "Ubumenyi n'Isi",
    modern_adventures: "Ibirori by'ubu",
    upcoming_schedule: "Gahunda y'ibikorwa",
    event_time: "Isaha",
    event_date: "Itariki",
    event_status: "Imiterere",
    event_category: "Icyiciro",
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [searchQuery, setSearchQuery] = useState('');

  const t = (key: string) => {
    return translations[language]?.[key] || translations['en']?.[key] || key;
  };

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, searchQuery, setSearchQuery, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
