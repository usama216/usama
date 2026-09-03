import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";
import SeoHead from "@/components/SeoHead";
import { projects } from "@/data/projects";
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
        title="Portfolio | Full Stack Projects by Usama Jawad"
        description="Explore full stack web applications by Usama Jawad — React.js, Next.js, Node.js, Laravel, booking platforms, SaaS dashboards, and marketplace products."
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
          <p className="text-textDark max-w-[720px] mt-6">
            Selected full stack work spanning booking platforms, SaaS products,
            marketplaces, and custom web applications.
          </p>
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
                  href={`/portfolio/${project.id}`}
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
                        href={`/portfolio/${project.id}`}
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
