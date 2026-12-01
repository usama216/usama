import type { GetServerSideProps } from "next";
import { projects } from "@/data/projects";
import { activeSkills } from "@/data/skills";
import { getSiteUrl } from "@/lib/seo";

type Entry = {
  loc: string;
  changefreq: string;
  priority: string;
  images?: { loc: string; title: string }[];
};

const xmlEscape = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

function generateSitemap(siteUrl: string) {
  const lastmod = new Date().toISOString().split("T")[0];
  const abs = (src: string) => (src.startsWith("http") ? src : `${siteUrl}${src}`);

  const pages: Entry[] = [
    { loc: "/", changefreq: "weekly", priority: "1.0" },
    { loc: "/portfolio", changefreq: "weekly", priority: "0.9" },
    { loc: "/skills", changefreq: "monthly", priority: "0.7" },
    ...projects.map((project) => ({
      loc: `/portfolio/${project.slug}`,
      changefreq: "monthly",
      priority: "0.8",
      images: [project.image?.src, ...(project.images || [])]
        .filter(Boolean)
        .map((src: string, i: number) => ({
          loc: abs(src),
          title: i === 0 ? `${project.title} homepage` : `${project.title} screenshot ${i}`,
        })),
    })),
    ...activeSkills().map((skill) => ({
      loc: `/skills/${skill.slug}`,
      changefreq: "monthly",
      priority: "0.7",
    })),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pages
  .map(
    (page) => `  <url>
    <loc>${siteUrl}${page.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>${(page.images || [])
      .map(
        (img) => `
    <image:image>
      <image:loc>${xmlEscape(img.loc)}</image:loc>
      <image:title>${xmlEscape(img.title)}</image:title>
    </image:image>`
      )
      .join("")}
  </url>`
  )
  .join("\n")}
</urlset>`;
}

const SiteMap = () => null;

export const getServerSideProps: GetServerSideProps = async ({ req, res }) => {
  const sitemap = generateSitemap(getSiteUrl(req));
  res.setHeader("Content-Type", "text/xml; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=86400, stale-while-revalidate=604800"
  );
  res.write(sitemap);
  res.end();
  return { props: {} };
};

export default SiteMap;
