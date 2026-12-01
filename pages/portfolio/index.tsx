import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";
import SeoHead from "@/components/SeoHead";
import { projects } from "@/data/projects";
import { activeSkills } from "@/data/skills";
import { motion } from "framer-motion";
import {
  breadcrumbJsonLd,
  getSiteUrl,
  projectListJsonLd,
} from "@/lib/seo";

export default function Portfolio() {
  const siteUrl = getSiteUrl();

  return (
    <>
      <SeoHead
        title="Portfolio – Full Stack Projects & Case Studies | Usama Jawad"
        description="Full stack projects by Usama Jawad: SaaS products, logistics and booking platforms, AI and Web3 apps built with Next.js, React, Laravel, Node.js and FastAPI."
        path="/portfolio"
        jsonLd={[
          breadcrumbJsonLd(siteUrl, [
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio" },
          ]),
          projectListJsonLd(siteUrl),
        ]}
      />
      <main className="w-full min-h-screen font-bodyFont bg-bodyColor text-textLight">
        <Navbar />
        <section className="max-w-container mx-auto lgl:px-20 py-24">
          <SectionTitle title="My Projects" titleNo="04" />
          <h1 className="sr-only">Full stack projects by Usama Jawad</h1>
          <p className="text-textDark max-w-[720px] mt-6">
            Selected full stack work spanning SaaS products, logistics and
            booking platforms, marketplaces, AI and Web3 applications.
          </p>
          <nav aria-label="Browse projects by technology" className="mt-6 flex flex-wrap gap-2">
            <span className="text-sm text-textDark mr-2 self-center">Browse by technology:</span>
            {activeSkills().map((s) => (
              <Link
                key={s.slug}
                href={`/skills/${s.slug}`}
                className="px-3 py-1 text-sm rounded-md border border-textDark/30 text-textDark hover:border-textGreen hover:text-textGreen transition-colors"
              >
                {s.name}
              </Link>
            ))}
          </nav>
          <div className="w-full flex flex-col items-center justify-center gap-28 mt-10">
            {projects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col xl:flex-row ${
                  index % 2 !== 0 ? "xl:flex-row-reverse" : ""
                } gap-6`}
              >
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="w-full xl:w-1/2 h-auto relative group"
                >
                  <div>
                    <Image
                      className="w-full h-full object-contain"
                      src={project.image}
                      alt={`${project.title} — full stack project by Usama Jawad`}
                    />
                    <div className="absolute w-full h-full rounded-lg top-0 left-0 group-hover:bg-transparent duration-300"></div>
                  </div>
                </Link>
                <div className="w-full xl:w-1/2 flex flex-col gap-6 justify-between items-end text-right z-10">
                  <div>
                    <p className="font-titleFont text-textGreen text-sm tracking-wide">
                      Featured Project
                    </p>
                    <h2 className="text-2xl font-bold">
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="hover:text-textGreen duration-300"
                      >
                        {project.title}
                      </Link>
                    </h2>
                  </div>
                  <div className="text-sm md:text-base bg-[#112240] p-2 md:p-6 rounded-md text-justify">
                    <p>{project.description}</p>
                    <ul className="text-xs md:text-sm font-titleFont tracking-wide flex gap-2 md:gap-5 justify-between flex-wrap mt-3 text-textDark">
                      {project?.technologies?.map((tech, i) => (
                        <li key={i}>{tech}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
}
