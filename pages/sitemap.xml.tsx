import type { GetServerSideProps } from "next";
import { projects } from "@/data/projects";
import { getSiteUrl } from "@/lib/seo";

function generateSitemap(siteUrl: string) {
  const lastmod = new Date().toISOString().split("T")[0];
  const pages = [
    { loc: "/", changefreq: "weekly", priority: "1.0" },
    { loc: "/portfolio", changefreq: "weekly", priority: "0.9" },
    ...projects.map((project) => ({
      loc: `/portfolio/${project.id}`,
      changefreq: "monthly",
      priority: "0.8",
    })),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (page) => `  <url>
    <loc>${siteUrl}${page.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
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
