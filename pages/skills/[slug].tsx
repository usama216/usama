import Image from "next/image";
import Link from "next/link";
import type { GetStaticPaths, GetStaticProps } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import { TiArrowForward } from "react-icons/ti";
import {
  activeSkills,
  getSkill,
  projectsForSkill,
} from "@/data/skills";
import { breadcrumbJsonLd, getSiteUrl, skillPageJsonLd } from "@/lib/seo";

type Props = { slug: string };

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: activeSkills().map((s) => ({ params: { slug: s.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => ({
  props: { slug: String(params?.slug) },
});

export default function SkillPage({ slug }: Props) {
  const siteUrl = getSiteUrl();
  const skill = getSkill(slug)!;
  const items = projectsForSkill(skill);
  const relatedSkills = skill.related
    .map((s) => activeSkills().find((a) => a.slug === s))
    .filter(Boolean);

  return (
    <>
      <SeoHead
        title={skill.seoTitle}
        description={skill.seoDescription}
        path={`/skills/${skill.slug}`}
        keywords={[...skill.keywords, `${skill.name} projects`, `Usama Jawad ${skill.name}`]}
        jsonLd={[
          breadcrumbJsonLd(siteUrl, [
            { name: "Home", path: "/" },
            { name: "Skills", path: "/skills" },
            { name: skill.name, path: `/skills/${skill.slug}` },
          ]),
          skillPageJsonLd(siteUrl, skill, items),
        ]}
      />
      <main className="w-full min-h-screen font-bodyFont bg-bodyColor text-textLight">
        <Navbar />
        <div className="max-w-container mx-auto px-4 lgl:px-20 py-24">
          <nav aria-label="Breadcrumb" className="text-sm text-textDark mb-8">
            <Link href="/" className="hover:text-textGreen">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/skills" className="hover:text-textGreen">Skills</Link>
            <span className="mx-2">/</span>
            <span className="text-textLight">{skill.name}</span>
          </nav>

          <header className="mb-12 max-w-[860px]">
            <p className="font-titleFont text-textGreen text-sm tracking-wide mb-3">
              {items.length} {items.length === 1 ? "project" : "projects"} built with {skill.name}
            </p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {skill.name} Developer – Usama Jawad
            </h1>
            <p className="text-xl text-textDark">{skill.headline}</p>
          </header>

          <section className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-16">
            <div className="lg:col-span-3 space-y-4 text-base leading-relaxed text-textLight">
              {skill.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="lg:col-span-2 bg-[#112240] p-6 rounded-lg">
              <h2 className="text-xl font-semibold mb-4 text-textGreen">
                What I build with {skill.name}
              </h2>
              <ul className="space-y-3">
                {skill.offerings.map((o, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="text-textGreen mt-1 flex-shrink-0">
                      <TiArrowForward />
                    </span>
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8">
              {skill.name} projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {items.map((p) => (
                <article
                  key={p.slug}
                  className="group bg-[#112240] rounded-lg overflow-hidden border border-textDark/10 hover:border-textGreen/60 transition-colors"
                >
                  <Link href={`/portfolio/${p.slug}`} className="block">
                    <div className="relative w-full aspect-[16/10] overflow-hidden">
                      <Image
                        src={p.image}
                        alt={`${p.title} – ${skill.name} project by Usama Jawad`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </Link>
                  <div className="p-6">
                    {p.category && (
                      <p className="text-xs text-textGreen mb-2">{p.category}</p>
                    )}
                    <h3 className="text-xl font-semibold mb-3">
                      <Link
                        href={`/portfolio/${p.slug}`}
                        className="hover:text-textGreen transition-colors"
                      >
                        {p.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-textDark mb-4">
                      {p.seoDescription || p.description}
                    </p>
                    <ul className="flex flex-wrap gap-2 text-xs text-textDark">
                      {p.technologies.map((t) => (
                        <li key={t} className="px-2 py-1 rounded bg-bodyColor/60">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {relatedSkills.length > 0 && (
            <section className="mb-16">
              <h2 className="text-2xl font-bold mb-4 text-textGreen">
                Related skills
              </h2>
              <div className="flex flex-wrap gap-3">
                {relatedSkills.map((s) => (
                  <Link
                    key={s!.slug}
                    href={`/skills/${s!.slug}`}
                    className="px-4 py-2 bg-[#112240] rounded-md text-sm border border-textDark/20 hover:border-textGreen hover:text-textGreen transition-colors"
                  >
                    {s!.name} developer
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section className="bg-[#112240] rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">
              Need a {skill.name} developer?
            </h2>
            <p className="text-textDark mb-6">
              I&apos;m available for freelance, contract and full-time work.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center px-6 py-3 bg-textGreen text-bodyColor rounded-md font-semibold hover:bg-textGreen/80 transition-colors"
            >
              Get in touch
            </Link>
          </section>
        </div>
        <Footer />
      </main>
    </>
  );
}
