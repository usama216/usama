import { AiFillThunderbolt } from "react-icons/ai";
import { FaCode, FaServer, FaCloud, FaDatabase } from "react-icons/fa";
import { MdWeb } from "react-icons/md";
import { HiOutlinePuzzle } from "react-icons/hi";
import SectionTitle from "./SectionTitle";
import { SKILLS } from "@/lib/seo";

const services = [
  {
    icon: <FaCode />,
    title: "Full Stack Web Development",
    text: "End-to-end web applications from UI to database. I design, build, and ship production-ready products with React, Next.js, Node.js, and modern APIs.",
  },
  {
    icon: <MdWeb />,
    title: "Frontend Engineering",
    text: "Fast, accessible interfaces in React.js, Next.js, Vue.js, and Angular. Pixel-accurate UI with Tailwind CSS, Material UI, and shadcn/ui.",
  },
  {
    icon: <FaServer />,
    title: "Backend & API Development",
    text: "Secure REST and GraphQL APIs with Node.js, Express, NestJS, FastAPI, and PHP. Auth, payments, bookings, and scalable service architecture.",
  },
  {
    icon: <FaDatabase />,
    title: "Databases & Data Layer",
    text: "PostgreSQL, MySQL, MongoDB, and Redis with Prisma and TypeORM. Reliable data models, caching, and performance-minded queries.",
  },
  {
    icon: <FaCloud />,
    title: "Cloud & Deployment",
    text: "Ship and operate apps on AWS, GCP, and Vercel. CI-friendly deploys, environment setup, and production monitoring basics.",
  },
  {
    icon: <HiOutlinePuzzle />,
    title: "SaaS, Marketplaces & CMS",
    text: "SaaS dashboards, booking platforms, marketplaces, and WordPress sites — built for real users, payments, and admin workflows.",
  },
];

const faqs = [
  {
    q: "What full stack services does Usama Jawad offer?",
    a: "I build complete web products: frontend, backend, databases, payments, and cloud deploy. Typical work includes SaaS apps, booking platforms, dashboards, and API-driven websites.",
  },
  {
    q: "Which tech stack does Usama Jawad use?",
    a: "React.js, Next.js, Vue.js, Angular, Node.js, Express, NestJS, FastAPI, PHP, PostgreSQL, MySQL, MongoDB, Redis, GraphQL, REST APIs, AWS, GCP, and Vercel.",
  },
  {
    q: "Can I hire Usama Jawad for React, Next.js, or Node.js work?",
    a: "Yes. I take on freelance, contract, and full-time full stack roles — especially React, Next.js, NestJS, and Node.js applications that need to scale.",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="max-w-containerSmall mx-auto py-10 lgl:py-32 flex flex-col gap-8"
    >
      <SectionTitle title="Services & Stack" titleNo="02" />
      <p className="text-base text-textDark max-w-[720px]">
        Looking for a full stack developer for a web app, SaaS product, or
        API-backed site? I deliver frontend, backend, database, and cloud work
        as one build — not disconnected pieces.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {services.map((service) => (
          <article
            key={service.title}
            className="bg-[#112240] rounded-lg p-6 border border-textDark/10 hover:border-textGreen/40 duration-300"
          >
            <div className="flex items-center gap-3 text-textGreen text-xl mb-3">
              {service.icon}
              <h3 className="text-textLight text-lg font-semibold">
                {service.title}
              </h3>
            </div>
            <p className="text-sm text-textDark leading-relaxed">
              {service.text}
            </p>
          </article>
        ))}
      </div>

      <div>
        <h3 className="text-lg font-semibold text-textLight mb-3">
          Technologies I work with
        </h3>
        <ul className="max-w-[750px] text-sm font-titleFont grid grid-cols-2 md:grid-cols-4 gap-2">
          {SKILLS.map((skill) => (
            <li key={skill} className="flex items-center gap-2 text-textDark">
              <span className="text-textGreen">
                <AiFillThunderbolt />
              </span>
              {skill}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-4 mt-4">
        <h3 className="text-lg font-semibold text-textLight">
          Frequently asked questions
        </h3>
        {faqs.map((item) => (
          <article key={item.q} className="border-b border-textDark/20 pb-4">
            <h4 className="text-textLight font-medium mb-2">{item.q}</h4>
            <p className="text-sm text-textDark leading-relaxed">{item.a}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Services;
