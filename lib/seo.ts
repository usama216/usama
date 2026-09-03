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
  ogImage: "/assets/images/profile.png",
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

export function personJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    url: siteUrl,
    image: `${siteUrl}${SITE.ogImage}`,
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
    name: `${SITE.name} | ${SITE.jobTitle}`,
    url: siteUrl,
    description: SITE.defaultDescription,
    inLanguage: "en",
    publisher: {
      "@type": "Person",
      name: SITE.name,
    },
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
    founder: {
      "@type": "Person",
      name: SITE.name,
    },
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
      url: `${siteUrl}/portfolio/${project.id}`,
      name: project.title,
    })),
  };
}

export function creativeWorkJsonLd(
  siteUrl: string,
  project: {
    id: number;
    title: string;
    description: string;
    technologies: string[];
  }
) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url: `${siteUrl}/portfolio/${project.id}`,
    author: {
      "@type": "Person",
      name: SITE.name,
    },
    keywords: project.technologies.join(", "),
  };
}
