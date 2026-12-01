import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import { activeSkills, projectsForSkill } from "@/data/skills";
import { breadcrumbJsonLd, getSiteUrl } from "@/lib/seo";

export default function SkillsIndex() {
  const siteUrl = getSiteUrl();
  const list = activeSkills().map((s) => ({ s, count: projectsForSkill(s).length }));

  return (
    <>
      <SeoHead
        title="Skills & Tech Stack | Usama Jawad – Full Stack Developer"
        description="Usama Jawad's tech stack, with real projects for each skill: Next.js, React, Laravel, Node.js, TypeScript, FastAPI, PostgreSQL, payments, AI and Web3."
        path="/skills"
        keywords={list.map(({ s }) => `${s.name} developer`)}
        jsonLd={[
          breadcrumbJsonLd(siteUrl, [
            { name: "Home", path: "/" },
            { name: "Skills", path: "/skills" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Skills of Usama Jawad",
            itemListElement: list.map(({ s }, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${siteUrl}/skills/${s.slug}`,
              name: `${s.name} Developer`,
            })),
          },
        ]}
      />
      <main className="w-full min-h-screen font-bodyFont bg-bodyColor text-textLight">
        <Navbar />
        <div className="max-w-container mx-auto px-4 lgl:px-20 py-24">
          <header className="mb-12 max-w-[820px]">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Skills & Tech Stack
            </h1>
            <p className="text-lg text-textDark">
              The technologies I use most, each with the real projects I&apos;ve
              shipped using it. Pick a skill to see the work.
            </p>
          </header>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {list.map(({ s, count }) => (
              <Link
                key={s.slug}
                href={`/skills/${s.slug}`}
                className="group bg-[#112240] p-6 rounded-lg border border-textDark/10 hover:border-textGreen/60 transition-colors"
              >
                <h2 className="text-xl font-semibold group-hover:text-textGreen transition-colors">
                  {s.name}
                </h2>
                <p className="text-sm text-textDark mt-2">{s.headline}</p>
                <p className="text-xs text-textGreen mt-4">
                  {count} {count === 1 ? "project" : "projects"} →
                </p>
              </Link>
            ))}
          </div>
        </div>
        <Footer />
      </main>
    </>
  );
}
