import type { Locale } from '@/config/site'
import type { Experience, ExperienceCopy, ExperienceMeta } from '@/types/experience'

type ExperienceEntry = ExperienceMeta & {
  copy: Record<Locale, ExperienceCopy>
}

export const EXPERIENCE_ENTRIES: Array<ExperienceEntry> = [
  {
    id: 'isiran-1404',
    current: true,
    copy: {
      en: {
        company: 'Isiran',
        role: 'Frontend Developer',
        scope: 'Enterprise services & B2B platforms',
        period: '2025 — Present',
        projects: [
          {
            title: 'Keramat — Retirement Services',
            note: 'Online services for retired members of the Ministry of Defence and the Armed Forces.',
            stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query'],
            status: 'nda',
          },
          {
            title: 'Padin — B2B Administration Panel',
            note: 'Business administration panel built as a modular Angular monorepo with a shared design system.',
            stack: ['Angular', 'TypeScript', 'RxJS', 'Monorepo'],
            status: 'nda',
          },
        ],
      },
      de: {
        company: 'Isiran',
        role: 'Frontend-Entwickler',
        scope: 'Unternehmensservices & B2B-Plattformen',
        period: '2025 — heute',
        projects: [
          {
            title: 'Keramat — Ruhestandsleistungen',
            note: 'Online-Services für pensionierte Angehörige des Verteidigungsministeriums und der Streitkräfte.',
            stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query'],
            status: 'nda',
          },
          {
            title: 'Padin — B2B-Verwaltungspanel',
            note: 'Verwaltungspanel für Geschäftskunden als modulares Angular-Monorepo mit gemeinsamem Designsystem.',
            stack: ['Angular', 'TypeScript', 'RxJS', 'Monorepo'],
            status: 'nda',
          },
        ],
      },
      fa: {
        company: 'ایزایران',
        role: 'توسعه‌دهنده فرانت‌اند',
        scope: 'خدمات سازمانی و پنل‌های B2B',
        period: '۱۴۰۴ — اکنون',
        projects: [
          {
            title: 'کرامت — خدمات بازنشستگان',
            note: 'خدمات آنلاین بازنشستگان وزارت دفاع و نیروهای مسلح.',
            stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query'],
            status: 'nda',
          },
          {
            title: 'پادین — پنل مدیریت B2B',
            note: 'پنل مدیریت کسب‌وکارها با معماری ماژولار در monorepo آنگولار و سیستم طراحی مشترک.',
            stack: ['Angular', 'TypeScript', 'RxJS', 'Monorepo'],
            status: 'nda',
          },
        ],
      },
    },
  },
  {
    id: 'setigh',
    current: false,
    copy: {
      en: {
        company: 'Setigh Fara Ofogh',
        role: 'Frontend Developer',
        scope: 'Nationwide fleet telemetry · realtime',
        period: '2024 — 2025',
        projects: [
          {
            title: 'Sepahtan — Live Fleet Operations',
            note: 'Nationwide fleet-monitoring platform: live SignalR telemetry, interactive MapLibre route tracking, a violation-alert panel, and data tables that stay synchronised under heavy event load — built for operators and national supervisors.',
            stack: ['React', 'TypeScript', 'Shadcn UI', 'SignalR', 'MapLibre GL'],
            status: 'cancelled',
          },
        ],
      },
      de: {
        company: 'Setigh Fara Ofogh',
        role: 'Frontend-Entwickler',
        scope: 'Landesweite Flottentelemetrie · Echtzeit',
        period: '2024 — 2025',
        projects: [
          {
            title: 'Sepahtan — Live-Flottenbetrieb',
            note: 'Landesweite Flottenüberwachung: Live-Telemetrie über SignalR, interaktive Routenverfolgung auf MapLibre, ein Panel für Verstoßmeldungen und Datentabellen, die auch unter hoher Ereignislast synchron bleiben — gebaut für Operatoren und landesweite Aufsicht.',
            stack: ['React', 'TypeScript', 'Shadcn UI', 'SignalR', 'MapLibre GL'],
            status: 'cancelled',
          },
        ],
      },
      fa: {
        company: 'ستیغ فراافق',
        role: 'توسعه‌دهنده فرانت‌اند',
        scope: 'پایش ناوگان کشوری · بلادرنگ',
        period: '۱۴۰۳ — ۱۴۰۴',
        projects: [
          {
            title: 'سپهتن — پایش زنده ناوگان',
            note: 'سامانه پایش ناوگان در مقیاس کشوری: تله‌متری زنده با SignalR، رهگیری مسیر روی نقشه‌های تعاملی MapLibre، پنل هشدار تخلف و جدول‌هایی که زیر بار سنگین رویدادها همگام می‌مانند — برای اپراتورها و ناظران کشوری.',
            stack: ['React', 'TypeScript', 'Shadcn UI', 'SignalR', 'MapLibre GL'],
            status: 'cancelled',
          },
        ],
      },
    },
  },
  {
    id: 'isiran-institute',
    current: false,
    copy: {
      en: {
        company: 'Isiran Institute',
        role: 'Senior Frontend Developer',
        scope: 'Commerce, recruitment & learning platforms',
        period: '2023 — 2024',
        projects: [
          {
            title: 'TBAO — Storefront & Recruitment',
            note: 'Corporate storefront, infinite-scroll recruitment portal and digital course certificates on one frontend.',
            stack: ['JavaScript', 'Webpack', 'Sass', '.NET MVC'],
            link: 'https://tbao.ir',
            status: 'live',
          },
          {
            title: 'Isilearning — Learning Platform',
            note: 'Learning management system with online exams, data analysis and automatic report cards.',
            stack: ['Angular', 'RxJS', 'TypeScript'],
            link: 'https://isilearning.ir',
            status: 'live',
          },
        ],
      },
      de: {
        company: 'Isiran Institute',
        role: 'Senior Frontend-Entwickler',
        scope: 'Handel, Recruiting & Lernplattformen',
        period: '2023 — 2024',
        projects: [
          {
            title: 'TBAO — Storefront & Recruiting',
            note: 'Unternehmens-Storefront, Recruiting-Portal mit Infinite Scroll und digitale Kurszertifikate in einem Frontend.',
            stack: ['JavaScript', 'Webpack', 'Sass', '.NET MVC'],
            link: 'https://tbao.ir',
            status: 'live',
          },
          {
            title: 'Isilearning — Lernplattform',
            note: 'Lernmanagementsystem mit Online-Prüfungen, Datenanalyse und automatischen Zeugnissen.',
            stack: ['Angular', 'RxJS', 'TypeScript'],
            link: 'https://isilearning.ir',
            status: 'live',
          },
        ],
      },
      fa: {
        company: 'انستیتو ایزایران',
        role: 'توسعه‌دهنده ارشد فرانت‌اند',
        scope: 'فروشگاه، کاریابی و پلتفرم آموزش',
        period: '۱۴۰۲ — ۱۴۰۳',
        projects: [
          {
            title: 'TBAO — فروشگاه و کاریابی',
            note: 'فروشگاه سازمانی، پورتال کاریابی با اسکرول بی‌نهایت و گواهی‌نامه دیجیتال دوره‌ها در یک فرانت‌اند.',
            stack: ['JavaScript', 'Webpack', 'Sass', '.NET MVC'],
            link: 'https://tbao.ir',
            status: 'live',
          },
          {
            title: 'Isilearning — سامانه مدیریت یادگیری',
            note: 'سامانه LMS با آزمون آنلاین، تحلیل داده و تولید خودکار کارنامه.',
            stack: ['Angular', 'RxJS', 'TypeScript'],
            link: 'https://isilearning.ir',
            status: 'live',
          },
        ],
      },
    },
  },
]

const localizedExperience = (locale: Locale): Array<Experience> =>
  EXPERIENCE_ENTRIES.map(({ copy, ...meta }) => ({ ...meta, ...copy[locale] }))

export const EXPERIENCE: Record<Locale, Array<Experience>> = {
  en: localizedExperience('en'),
  de: localizedExperience('de'),
  fa: localizedExperience('fa'),
}
