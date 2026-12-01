import type { IncomingHttpHeaders } from "http";
import { projects } from "@/data/projects";

const SOCIAL = {
  github: "https://github.com/usama216",
  linkedin: "https://www.linkedin.com/in/usamajawad/",
  facebook: "https://www.facebook.com/share/15zmCpsHoH/",
  instagram: "https://www.instagram.com/usama_jatt_",
  email: "usamajawad125@gmail.com",
};

export const SITE = {
  name: "Usama Jawad",
  jobTitle: "Full Stack Developer",
  location: "Pakistan",
  email: SOCIAL.email,
  social: SOCIAL,
  defaultTitle:
    "Usama Jawad | Full Stack Developer (React, Next.js, Node.js, NestJS)",
  defaultDescription:
    "Usama Jawad is a Full Stack Developer with 5 years of experience building scalable web applications. Hire for React.js, Next.js, Vue.js, Angular, Node.js, NestJS, FastAPI, PHP, PostgreSQL, MongoDB, AWS, GCP, and Vercel.",
  keywords:
    "Usama Jawad, Full Stack Developer, Full Stack Engineer, hire full stack developer, React.js developer, Next.js developer, Node.js developer, NestJS, Vue.js, Angular, FastAPI, PHP, WordPress, PostgreSQL, MongoDB, GraphQL, REST APIs, AWS, GCP, Vercel, web application development, SaaS developer, MERN stack",
  ogImage: "/og-image.png",
  profileImage: "/assets/images/profile.png",
  alternateNames: ["Usama", "usamajawad", "Usama Jawad Developer"],
  twitter: "",
};

type HeaderLike = { headers: IncomingHttpHeaders };

export function getSiteUrl(req?: HeaderLike): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");

  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (production) return `https://${production.replace(/\/$/, "")}`;

  if (req?.headers) {
    const host =
      (req.headers["x-forwarded-host"] as string) ||
      (req.headers.host as string);
    const forwardedProto = req.headers["x-forwarded-proto"] as string;
    const isLocal =
      Boolean(host) &&
      (host.startsWith("localhost") || host.startsWith("127.0.0.1"));
    const proto = isLocal ? "http" : forwardedProto || "https";
    if (host) return `${proto}://${host}`;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL.replace(/\/$/, "")}`;
  }

  return "http://localhost:3000";
}

export const SKILLS = [
  "React.js",
  "Next.js",
  "Vue.js",
  "Angular",
  "TypeScript",
  "Node.js",
  "Express.js",
  "NestJS",
  "FastAPI",
  "PHP",
  "WordPress",
  "GraphQL",
  "REST APIs",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Redis",
  "Prisma",
  "AWS",
  "GCP",
  "Vercel",
];

export const SERVICES = [
  "Full Stack Web Development",
  "React.js and Next.js Development",
  "Node.js, NestJS and REST API Development",
  "Vue.js and Angular Frontend Development",
  "SaaS and Marketplace Applications",
  "Cloud Deployment on AWS, GCP and Vercel",
];

export const personId = (siteUrl: string) => `${siteUrl}/#person`;
export const websiteId = (siteUrl: string) => `${siteUrl}/#website`;

/** Shortens text to a meta-description length without cutting a word. */
export function truncate(text: string, max = 158): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:\s]+$/, "") + "…";
}

/** Home page: tells search engines this site is Usama Jawad's own profile. */
export function profilePageJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: siteUrl,
    name: SITE.defaultTitle,
    isPartOf: { "@id": websiteId(siteUrl) },
    mainEntity: { "@id": personId(siteUrl) },
  };
}

export function personJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId(siteUrl),
    name: SITE.name,
    alternateName: SITE.alternateNames,
    url: siteUrl,
    image: `${siteUrl}${SITE.profileImage}`,
    description: SITE.defaultDescription,
    jobTitle: SITE.jobTitle,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      addressCountry: "PK",
    },
    sameAs: [SOCIAL.github, SOCIAL.linkedin, SOCIAL.facebook, SOCIAL.instagram],
    knowsAbout: SKILLS,
    worksFor: {
      "@type": "Organization",
      name: "Binary Brix Pvt Ltd",
    },
  };
}

export function websiteJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId(siteUrl),
    name: SITE.name,
    alternateName: `${SITE.name} | ${SITE.jobTitle}`,
    url: siteUrl,
    description: SITE.defaultDescription,
    inLanguage: "en",
    publisher: { "@id": personId(siteUrl) },
  };
}

export function professionalServiceJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${SITE.name} Full Stack Development Services`,
    url: siteUrl,
    image: `${siteUrl}${SITE.ogImage}`,
    description: SITE.defaultDescription,
    areaServed: "Worldwide",
    email: SITE.email,
    founder: { "@id": personId(siteUrl) },
    serviceType: SERVICES,
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What full stack services does Usama Jawad offer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Usama Jawad offers full stack web development including React.js, Next.js, Vue.js and Angular frontends, Node.js, NestJS, Express, FastAPI and PHP backends, plus databases, APIs, and cloud deployment on AWS, GCP and Vercel.",
        },
      },
      {
        "@type": "Question",
        name: "Which tech stack does Usama Jawad use?",
        acceptedAnswer: {
          "@type": "Answer",
          text: SKILLS.join(", "),
        },
      },
      {
        "@type": "Question",
        name: "Can I hire Usama Jawad for React, Next.js or Node.js projects?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Usama Jawad is a full stack developer available for freelance, contract, and full-time work on React.js, Next.js, Node.js, NestJS, SaaS products, and end-to-end web applications.",
        },
      },
    ],
  };
}

export function breadcrumbJsonLd(
  siteUrl: string,
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function projectListJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Full Stack Projects by Usama Jawad",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${siteUrl}/portfolio/${project.slug}`,
      name: project.title,
    })),
  };
}

export function creativeWorkJsonLd(
  siteUrl: string,
  project: {
    slug: string;
    title: string;
    description: string;
    technologies: string[];
    link: string;
    category?: string;
    keywords?: string[];
    image?: { src: string };
    images?: string[];
  }
) {
  const pageUrl = `${siteUrl}/portfolio/${project.slug}`;
  const images = [
    project.image?.src,
    ...(project.images || []),
  ]
    .filter(Boolean)
    .map((src) => (src!.startsWith("http") ? src : `${siteUrl}${src}`));
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${pageUrl}#project`,
    name: project.title,
    description: project.description,
    url: pageUrl,
    ...(project.link && project.link !== "#" ? { sameAs: project.link } : {}),
    ...(images.length ? { image: images } : {}),
    ...(project.category ? { genre: project.category } : {}),
    author: { "@id": personId(siteUrl), "@type": "Person", name: SITE.name },
    creator: { "@id": personId(siteUrl) },
    keywords: [...project.technologies, ...(project.keywords || [])].join(", "),
    about: project.technologies.map((t) => ({ "@type": "Thing", name: t })),
    isPartOf: { "@id": websiteId(siteUrl) },
  };
}

/** /skills/<slug>: a collection of projects that use one technology. */
export function skillPageJsonLd(
  siteUrl: string,
  skill: { slug: string; name: string; seoTitle: string; seoDescription: string },
  items: { slug: string; title: string }[]
) {
  const url = `${siteUrl}/skills/${skill.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": url,
    url,
    name: skill.seoTitle,
    description: skill.seoDescription,
    about: { "@type": "Thing", name: skill.name },
    author: { "@id": personId(siteUrl) },
    isPartOf: { "@id": websiteId(siteUrl) },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${siteUrl}/portfolio/${p.slug}`,
        name: p.title,
      })),
    },
  };
}
