import { useState } from "react";
import Image from "next/image";
import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import { projects } from "@/data/projects";
import { skillForTechnology } from "@/data/skills";
import { motion, AnimatePresence } from "framer-motion";
import { RxOpenInNewWindow } from "react-icons/rx";
import { TiArrowForward } from "react-icons/ti";
import { MdClose } from "react-icons/md";
import {
  breadcrumbJsonLd,
  creativeWorkJsonLd,
  getSiteUrl,
  truncate,
} from "@/lib/seo";

type Props = { slug: string };

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: projects.map((project) => ({ params: { slug: project.slug } })),
  // Old numeric URLs (/portfolio/12) are resolved on demand and redirected.
  fallback: "blocking",
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const param = String(params?.slug ?? "");
  if (projects.some((project) => project.slug === param)) {
    return { props: { slug: param } };
  }
  // Legacy URL: /portfolio/<id> → 308 to /portfolio/<slug>
  const legacy = /^\d+$/.test(param)
    ? projects.find((project) => project.id === Number(param))
    : undefined;
  if (legacy) {
    return {
      redirect: { destination: `/portfolio/${legacy.slug}`, permanent: true },
    };
  }
  return { notFound: true };
};

export default function ProjectDetail({ slug }: Props) {
  const siteUrl = getSiteUrl();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageLoadingStates, setImageLoadingStates] = useState<{
    [key: number]: boolean;
  }>({});

  const project = projects.find((p) => p.slug === slug);

  const handleImageLoad = (index: number) => {
    setImageLoadingStates((prev) => ({ ...prev, [index]: true }));
  };

  const handleImageError = (index: number) => {
    setImageLoadingStates((prev) => ({ ...prev, [index]: false }));
  };

  const openImageModal = (img: string) => {
    setSelectedImage(img);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  if (!project) {
    return (
      <>
        <SeoHead
          title="Project Not Found | Usama Jawad"
          description="This project page was not found."
          path="/portfolio"
          noIndex
        />
        <main className="w-full min-h-screen font-bodyFont bg-bodyColor text-textLight flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
            <Link href="/portfolio" className="text-textGreen hover:underline">
              Back to Portfolio
            </Link>
          </div>
        </main>
      </>
    );
  }

  const description = project.seoDescription || truncate(project.description);
  const pagePath = `/portfolio/${project.slug}`;
  const related = projects
    .filter((p) => p.slug !== project.slug)
    .map((p) => ({
      p,
      score: p.technologies.filter((t) => project.technologies.includes(t)).length,
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((r) => r.p);

  return (
    <>
      <SeoHead
        title={project.seoTitle || `${project.title} | Usama Jawad`}
        description={description}
        path={pagePath}
        type="article"
        image={project.image?.src}
        imageWidth={project.image?.width}
        imageHeight={project.image?.height}
        imageAlt={`${project.title} – homepage screenshot`}
        keywords={[
          project.title,
          ...(project.keywords || []),
          ...project.technologies,
          `${project.title} case study`,
        ]}
        jsonLd={[
          breadcrumbJsonLd(siteUrl, [
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio" },
            { name: project.title, path: pagePath },
          ]),
          creativeWorkJsonLd(siteUrl, project),
        ]}
      />
      <main className="w-full min-h-screen font-bodyFont bg-bodyColor text-textLight">
        <Navbar />
        <div className="max-w-container mx-auto px-4 py-24">
         



          <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {project.title}
            </h1>
            <p className="text-lg text-textDark mb-8">{project.description}</p>

            {/* Project Link */}
            {project.link && project.link !== "#" && (
              <div className="mb-8">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-textGreen text-bodyColor rounded-md hover:bg-textGreen/80 transition-colors font-semibold"
                >
                  Visit Project
                  <RxOpenInNewWindow className="text-lg" />
                </a>
              </div>
            )}

            {/* Technologies */}
            <div className="mb-12">
              <h3 className="text-2xl font-semibold mb-4 text-textGreen">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech, i) => {
                  const skill = skillForTechnology(tech);
                  const cls =
                    "px-4 py-2 bg-[#112240] rounded-md text-sm border border-textDark/20";
                  return skill ? (
                    <Link
                      key={i}
                      href={`/skills/${skill.slug}`}
                      title={`More ${skill.name} projects by Usama Jawad`}
                      className={`${cls} hover:border-textGreen hover:text-textGreen transition-colors`}
                    >
                      {tech}
                    </Link>
                  ) : (
                    <span key={i} className={cls}>
                      {tech}
                    </span>
                  );
                })}
              </div>
            </div>


            </motion.div>

          {/* Main Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            {/* Browser-window frame so the full screenshot is shown uncropped */}
            <div className="rounded-xl overflow-hidden border border-textDark/20 bg-[#112240] shadow-2xl shadow-black/40">
              <div className="flex items-center gap-3 px-4 py-3 bg-[#0d1b33] border-b border-textDark/20">
                <div className="flex gap-1.5 flex-shrink-0">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                  <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>
                {project.link && project.link !== "#" && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-0 truncate text-center text-xs md:text-sm text-textDark bg-bodyColor/60 rounded-md px-3 py-1 hover:text-textGreen transition-colors"
                  >
                    {project.link.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  </a>
                )}
              </div>
              <Image
                src={project.image}
                alt={`${project.title} homepage hero section`}
                priority
                quality={90}
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="w-full h-auto block"
              />
            </div>
          </motion.div>

          {/* Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-12"
            >
              <h3 className="text-2xl font-semibold mb-4 text-textGreen">
                Project Highlights
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {project.highlights.map((h, i) => (
                  <div
                    key={i}
                    className="bg-[#112240] p-5 rounded-lg border border-textDark/10"
                  >
                    <p className="text-2xl md:text-3xl font-bold text-textGreen">
                      {h.value}
                    </p>
                    <p className="text-sm text-textDark mt-1">{h.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Project Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-12"
          >
           

            {/* Overview */}
            {project.overview && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mb-12"
              >
                <h3 className="text-2xl font-semibold mb-4 text-textGreen">
                  Project Overview
                </h3>
                <div className="bg-[#112240] p-6 rounded-lg">
                  <p className="text-base leading-relaxed text-textLight">
                    {project.overview}
                  </p>
                </div>
              </motion.div>
            )}

            {/* Features */}
            {project.features && project.features.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mb-12"
              >
                <h3 className="text-2xl font-semibold mb-4 text-textGreen">
                  Key Features
                </h3>
                <div className="bg-[#112240] p-6 rounded-lg">
                  <ul className="space-y-3">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <span className="text-textGreen mt-1 flex-shrink-0">
                          <TiArrowForward />
                        </span>
                        <span className="text-base text-textLight">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {/* Challenges */}
            {project.challenges && project.challenges.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="mb-12"
              >
                <h3 className="text-2xl font-semibold mb-4 text-textGreen">
                  Challenges Faced
                </h3>
                <div className="bg-[#112240] p-6 rounded-lg">
                  <ul className="space-y-3">
                    {project.challenges.map((challenge, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <span className="text-textGreen mt-1 flex-shrink-0">
                          <TiArrowForward />
                        </span>
                        <span className="text-base text-textLight">
                          {challenge}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {/* Solutions */}
            {project.solutions && project.solutions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="mb-12"
              >
                <h3 className="text-2xl font-semibold mb-4 text-textGreen">
                  Solutions Implemented
                </h3>
                <div className="bg-[#112240] p-6 rounded-lg">
                  <ul className="space-y-3">
                    {project.solutions.map((solution, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <span className="text-textGreen mt-1 flex-shrink-0">
                          <TiArrowForward />
                        </span>
                        <span className="text-base text-textLight">
                          {solution}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {/* Role */}
            {project.role && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="mb-12"
              >
                <h3 className="text-2xl font-semibold mb-4 text-textGreen">
                  My Role
                </h3>
                <div className="bg-[#112240] p-6 rounded-lg">
                  <p className="text-base leading-relaxed text-textLight">
                    {project.role}
                  </p>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Additional Images */}
          {project.images && project.images.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold mb-6 text-textGreen">
                Project Screenshots
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.images.map((img, index) => (
                  <div
                    key={index}
                    className="relative w-full aspect-[16/10] rounded-lg overflow-hidden group bg-[#112240] cursor-pointer"
                    onClick={() => {
                      if (imageLoadingStates[index]) {
                        openImageModal(img);
                      }
                    }}
                  >
                    {/* Loader */}
                    {!imageLoadingStates[index] && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-textGreen"></div>
                      </div>
                    )}

                    {/* Image */}
                    <Image
                      src={img}
                      alt={`${project.title} screenshot ${index + 1}`}
                      fill
                      className={`object-cover object-top transition-all duration-300 ${
                        imageLoadingStates[index]
                          ? "opacity-100 group-hover:scale-110"
                          : "opacity-0"
                      }`}
                      style={{ objectPosition: "top" }}
                      onLoad={() => handleImageLoad(index)}
                      onError={() => handleImageError(index)}
                    />

                    {/* Overlay on hover */}
                    {imageLoadingStates[index] && (
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="bg-textGreen/80 text-bodyColor px-4 py-2 rounded-md text-sm font-semibold">
                            Click to View
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Related projects (internal linking) */}
          {related.length > 0 && (
            <section className="mt-16">
              <h2 className="text-2xl font-bold mb-6 text-textGreen">
                Related Projects
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/portfolio/${p.slug}`}
                    className="group bg-[#112240] rounded-lg overflow-hidden border border-textDark/10 hover:border-textGreen/60 transition-colors"
                  >
                    <div className="relative w-full aspect-[16/10] overflow-hidden">
                      <Image
                        src={p.image}
                        alt={`${p.title} by Usama Jawad`}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      {p.category && (
                        <p className="text-xs text-textGreen mb-1">{p.category}</p>
                      )}
                      <h3 className="font-semibold group-hover:text-textGreen transition-colors">
                        {p.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Image Modal */}
          <AnimatePresence>
            {selectedImage && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
                onClick={closeImageModal}
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="relative max-w-7xl max-h-[90vh] w-full h-full"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={closeImageModal}
                    className="absolute top-4 right-4 z-10 bg-textGreen text-bodyColor p-2 rounded-full hover:bg-textGreen/80 transition-colors"
                  >
                    <MdClose className="text-2xl" />
                  </button>
                  <div className="relative w-full h-full">
                    <Image
                      src={selectedImage}
                      alt={`${project.title} screenshot (enlarged)`}
                      fill
                      className="object-contain"
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <Footer />
      </main>
    </>
  );
}

