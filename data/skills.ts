import { projects, type Project } from "@/data/projects";

/**
 * Skill / technology landing pages: /skills/<slug>.
 * Each skill matches projects through `aliases` (compared against
 * project.technologies, case-insensitive). Pages are generated only for
 * skills that have at least one matching project, so no page is empty.
 */
export interface Skill {
  slug: string;
  name: string; // display name, e.g. "Next.js"
  aliases: string[]; // technology labels used in data/projects.ts
  headline: string; // H1 sub-heading
  seoTitle: string;
  seoDescription: string;
  intro: string[]; // paragraphs
  offerings: string[]; // "What I build with X"
  keywords: string[];
  related: string[]; // other skill slugs
}

export const skills: Skill[] = [
  {
    slug: "nextjs",
    name: "Next.js",
    aliases: ["Next.js", "Next Auth"],
    headline: "Next.js developer for fast, SEO-friendly web apps and SaaS",
    seoTitle: "Next.js Developer – Usama Jawad | Next.js Projects",
    seoDescription:
      "Hire Usama Jawad, a Next.js developer building SEO-friendly SaaS products, booking platforms and dashboards. See real Next.js projects and case studies.",
    intro: [
      "I use Next.js as my default framework for products where speed and search visibility matter: SaaS marketing sites and apps, booking platforms, and multi-role dashboards.",
      "My Next.js work covers server-side rendering and static generation for SEO, API integration with RTK Query, authentication, payments, and bilingual (English/Urdu RTL) interfaces.",
    ],
    offerings: [
      "SaaS products and marketing sites with server rendering",
      "Booking and marketplace platforms",
      "Role-based admin and client dashboards",
      "Technical SEO: metadata, structured data, sitemaps, Core Web Vitals",
      "Payments, auth and third-party API integrations",
    ],
    keywords: ["Next.js developer", "hire Next.js developer", "Next.js freelancer Pakistan", "Next.js SaaS developer"],
    related: ["react", "typescript", "tailwind-css", "nodejs"],
  },
  {
    slug: "react",
    name: "React",
    aliases: ["React", "React.js"],
    headline: "React developer for modern, responsive user interfaces",
    seoTitle: "React.js Developer – Usama Jawad | React Projects",
    seoDescription:
      "Usama Jawad is a React.js developer building responsive UIs, dashboards, booking flows and SaaS front ends. Browse React projects and case studies.",
    intro: [
      "React is the core of most front ends I build, from company websites to complex dashboards and in-browser IDEs.",
      "I focus on component architecture, state management with Redux Toolkit and RTK Query, accessible responsive layouts, and performance.",
    ],
    offerings: [
      "Single-page applications and dashboards",
      "Booking flows and checkout experiences",
      "Reusable component libraries with Tailwind CSS or Material UI",
      "State management with Redux Toolkit and RTK Query",
      "Integrating REST APIs and payment gateways",
    ],
    keywords: ["React developer", "React.js developer", "hire React developer", "React frontend developer"],
    related: ["nextjs", "redux", "typescript", "tailwind-css"],
  },
  {
    slug: "laravel",
    name: "Laravel",
    aliases: ["Laravel", "Blade", "PHP"],
    headline: "Laravel & PHP developer for platforms, ecommerce and SaaS back ends",
    seoTitle: "Laravel Developer – Usama Jawad | Laravel & PHP Projects",
    seoDescription:
      "Hire Usama Jawad, a Laravel and PHP developer who builds logistics platforms, ecommerce stores, booking systems and AI SaaS back ends.",
    intro: [
      "Laravel powers many of the back ends I've built: package forwarding and freight, flight booking, ecommerce, AI content SaaS, and internal management systems.",
      "I build REST APIs used by web and mobile apps, wallet and payment flows, role-based access, and admin panels on Laravel with MySQL.",
    ],
    offerings: [
      "REST APIs for web and mobile apps",
      "Ecommerce and booking back ends",
      "Wallets, invoices, subscriptions and credit billing",
      "Role-based admin panels",
      "Payment gateway integrations",
    ],
    keywords: ["Laravel developer", "PHP developer", "hire Laravel developer", "Laravel API developer"],
    related: ["mysql", "react", "nextjs", "payments"],
  },
  {
    slug: "nodejs",
    name: "Node.js",
    aliases: ["Node.js", "Express.js", "NestJS"],
    headline: "Node.js developer for APIs, real-time features and integrations",
    seoTitle: "Node.js Developer – Usama Jawad | Node.js & Express Projects",
    seoDescription:
      "Usama Jawad builds Node.js and Express back ends: REST APIs, payments, IoT integrations and real-time features. See Node.js projects and case studies.",
    intro: [
      "I use Node.js and Express for APIs that sit behind React and Next.js front ends, especially where payments, webhooks or device integrations are involved.",
      "Examples include an influencer campaign marketplace with Stripe and PayPal, and a coworking SaaS that controls Tuya smart door locks.",
    ],
    offerings: [
      "REST APIs with authentication and validation",
      "Stripe, PayPal and HitPay payment flows",
      "Webhooks and third-party/IoT integrations",
      "Real-time updates",
      "Deployment on Vercel, AWS and GCP",
    ],
    keywords: ["Node.js developer", "Express.js developer", "hire Node.js developer", "MERN stack developer"],
    related: ["react", "nextjs", "payments", "postgresql"],
  },
  {
    slug: "typescript",
    name: "TypeScript",
    aliases: ["TypeScript"],
    headline: "TypeScript for reliable, maintainable front ends and APIs",
    seoTitle: "TypeScript Developer – Usama Jawad | TypeScript Projects",
    seoDescription:
      "Projects by Usama Jawad built with TypeScript: SaaS apps, a Web3 learning platform and a healthcare booking platform. Type-safe React and Next.js.",
    intro: [
      "I write new projects in TypeScript so that data models, API responses and components stay consistent as a product grows.",
      "Recent TypeScript work includes an expense-management SaaS, a multi-chain Web3 academy with an in-browser IDE, and a bilingual healthcare platform.",
    ],
    offerings: [
      "Type-safe React and Next.js applications",
      "Shared types between front end and API",
      "Schema validation with Zod",
      "Refactoring JavaScript codebases to TypeScript",
    ],
    keywords: ["TypeScript developer", "TypeScript React developer", "TypeScript Next.js"],
    related: ["nextjs", "react", "fastapi"],
  },
  {
    slug: "tailwind-css",
    name: "Tailwind CSS",
    aliases: ["Tailwind CSS"],
    headline: "Pixel-accurate, responsive interfaces with Tailwind CSS",
    seoTitle: "Tailwind CSS Developer – Usama Jawad | Tailwind Projects",
    seoDescription:
      "Responsive websites and web apps built with Tailwind CSS by Usama Jawad, from SaaS marketing sites to dashboards and booking platforms.",
    intro: [
      "Tailwind CSS is my go-to for turning designs into responsive, consistent interfaces quickly, in React, Next.js and even Laravel projects.",
      "I build design systems with reusable components, dark themes, RTL layouts and smooth animations.",
    ],
    offerings: [
      "Figma-to-code responsive implementation",
      "Design systems and reusable UI components",
      "Landing pages and SaaS marketing sites",
      "RTL (Urdu/Arabic) layouts",
    ],
    keywords: ["Tailwind CSS developer", "Tailwind React developer", "responsive web design"],
    related: ["react", "nextjs", "laravel"],
  },
  {
    slug: "redux",
    name: "Redux Toolkit & RTK Query",
    aliases: ["Redux", "Redux Toolkit", "RTK Query"],
    headline: "Predictable state management with Redux Toolkit and RTK Query",
    seoTitle: "Redux Toolkit & RTK Query Projects – Usama Jawad",
    seoDescription:
      "React and Next.js projects by Usama Jawad that use Redux Toolkit and RTK Query for state management, caching and API data fetching.",
    intro: [
      "For data-heavy front ends I use Redux Toolkit for global state and RTK Query for API caching, loading states and cache invalidation.",
      "These patterns run through booking platforms, multi-role portals and marketplace dashboards in my portfolio.",
    ],
    offerings: [
      "API layers with RTK Query (caching, invalidation, optimistic updates)",
      "Global state architecture for large apps",
      "Migrating legacy Redux to Redux Toolkit",
    ],
    keywords: ["Redux Toolkit developer", "RTK Query", "React state management"],
    related: ["react", "nextjs"],
  },
  {
    slug: "mysql",
    name: "MySQL",
    aliases: ["MySQL"],
    headline: "Relational data modelling with MySQL",
    seoTitle: "MySQL Projects – Usama Jawad | Database Design",
    seoDescription:
      "Projects by Usama Jawad backed by MySQL: ecommerce, flight booking, logistics, AI SaaS and management systems with Laravel.",
    intro: [
      "Most of my Laravel platforms run on MySQL. I design schemas for orders, bookings, wallets and role-based data, and optimize queries and indexes as traffic grows.",
    ],
    offerings: [
      "Schema design and migrations",
      "Query optimization and indexing",
      "Transactional flows for payments and wallets",
    ],
    keywords: ["MySQL developer", "database design", "Laravel MySQL"],
    related: ["laravel", "postgresql"],
  },
  {
    slug: "postgresql",
    name: "PostgreSQL & Supabase",
    aliases: ["PostgreSQL", "Supabase", "SQLAlchemy"],
    headline: "PostgreSQL and Supabase back ends",
    seoTitle: "PostgreSQL & Supabase Projects – Usama Jawad",
    seoDescription:
      "Projects by Usama Jawad built on PostgreSQL and Supabase, including a coworking booking SaaS and a healthcare booking platform with FastAPI.",
    intro: [
      "I use PostgreSQL, directly or through Supabase, when a product needs strong relational guarantees, auth and real-time features.",
      "Examples include a coworking booking SaaS with smart-lock access and a home-physiotherapy platform with an async FastAPI back end.",
    ],
    offerings: [
      "Supabase auth, database and storage",
      "Async SQLAlchemy and Alembic migrations",
      "Booking systems with conflict prevention",
    ],
    keywords: ["PostgreSQL developer", "Supabase developer", "Supabase Next.js"],
    related: ["fastapi", "nextjs", "nodejs"],
  },
  {
    slug: "fastapi",
    name: "FastAPI & Python",
    aliases: ["FastAPI", "Python"],
    headline: "FastAPI and Python back ends for modern web products",
    seoTitle: "FastAPI & Python Developer – Usama Jawad | Projects",
    seoDescription:
      "Usama Jawad builds FastAPI and Python back ends: a healthcare booking API with PostgreSQL and WhatsApp, and a Web3 compiler and AI mentor gateway.",
    intro: [
      "FastAPI is my choice for Python back ends that need async performance, typed request validation with Pydantic, and automatic API docs.",
      "I've used it for a healthcare booking API with WhatsApp Cloud API messaging, and for a multi-chain smart contract compiler and AI mentorship gateway.",
    ],
    offerings: [
      "Async REST APIs with Pydantic validation",
      "PostgreSQL with SQLAlchemy 2 and Alembic",
      "WhatsApp Cloud API and other integrations",
      "AI/LLM service integration",
    ],
    keywords: ["FastAPI developer", "Python backend developer", "hire FastAPI developer"],
    related: ["postgresql", "typescript", "ai"],
  },
  {
    slug: "payments",
    name: "Payment Gateways",
    aliases: ["Stripe", "PayPal", "HitPay", "Payment Gateways"],
    headline: "Secure payment integrations: Stripe, PayPal, HitPay and more",
    seoTitle: "Stripe & Payment Gateway Integration – Usama Jawad",
    seoDescription:
      "Payment gateway integrations by Usama Jawad: Stripe, PayPal, HitPay, wallets and subscriptions in booking, marketplace and SaaS projects.",
    intro: [
      "Many of my projects take money: tour bookings, influencer campaigns, coworking memberships, freight shipments and AI credits.",
      "I implement checkout, webhooks, wallets, subscriptions and invoicing so that payments stay consistent with orders.",
    ],
    offerings: [
      "Stripe and PayPal checkout and webhooks",
      "Subscriptions and prepaid credit packs",
      "Wallets with ledgers and invoices",
      "Regional gateways (HitPay, JazzCash, Easypaisa)",
    ],
    keywords: ["Stripe integration developer", "payment gateway integration", "PayPal integration"],
    related: ["laravel", "nodejs", "nextjs"],
  },
  {
    slug: "ai",
    name: "AI & LLM Integration",
    aliases: ["OpenAI API", "AI / LLM", "Text-to-Speech APIs"],
    headline: "AI features in real products: content generation, mentors and builders",
    seoTitle: "AI & OpenAI Integration Developer – Usama Jawad",
    seoDescription:
      "AI products by Usama Jawad: an AI marketing content SaaS (text, images, voice) and an AI DApp builder and code mentor for Web3 developers.",
    intro: [
      "I integrate AI where it does real work for users: generating marketing copy, images and voiceovers, and reviewing and generating smart contract code.",
      "That includes prompt templates, usage metering and credits, streaming responses, and swapping between AI providers.",
    ],
    offerings: [
      "OpenAI / LLM integration with prompt templates",
      "Usage quotas and credit-based billing",
      "Text-to-speech and speech-to-text features",
      "AI assistants and code generation tools",
    ],
    keywords: ["AI integration developer", "OpenAI developer", "AI SaaS developer"],
    related: ["fastapi", "laravel", "web3"],
  },
  {
    slug: "web3",
    name: "Web3 & Smart Contracts",
    aliases: ["Solidity", "Solana web3.js"],
    headline: "Web3 platforms and smart contract tooling",
    seoTitle: "Web3 Developer – Usama Jawad | Smart Contract Projects",
    seoDescription:
      "Web3 work by Usama Jawad: a multi-chain developer academy with a smart contract IDE for Solidity, Rust, Cairo and Move, an AI DApp builder and on-chain credentials.",
    intro: [
      "I've built Web3 developer tooling: a learning platform where students write, compile and deploy contracts across Ethereum, Arbitrum, Base, Solana, Starknet, Aptos and Polkadot.",
    ],
    offerings: [
      "Browser-based smart contract IDEs",
      "Wallet connection and on-chain verification",
      "Solidity and Solana integrations",
    ],
    keywords: ["Web3 developer", "blockchain developer", "Solidity developer"],
    related: ["react", "typescript", "ai"],
  },
];

const norm = (s: string) => s.trim().toLowerCase();

export function projectsForSkill(skill: Skill): Project[] {
  const aliases = new Set(skill.aliases.map(norm));
  return projects.filter((p) =>
    p.technologies.some((t) => aliases.has(norm(t)))
  );
}

/** Skills that have at least one project (only these get pages). */
export function activeSkills(): Skill[] {
  return skills.filter((s) => projectsForSkill(s).length > 0);
}

export function getSkill(slug: string): Skill | undefined {
  return skills.find((s) => s.slug === slug);
}

/** Skill page for a technology label, if one exists (used to link badges). */
export function skillForTechnology(tech: string): Skill | undefined {
  const t = norm(tech);
  return activeSkills().find((s) => s.aliases.some((a) => norm(a) === t));
}
