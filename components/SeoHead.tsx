import Head from "next/head";
import { SITE, getSiteUrl } from "@/lib/seo";

type SeoHeadProps = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: "website" | "article" | "profile";
  noIndex?: boolean;
  jsonLd?: object | object[];
};

const SeoHead = ({
  title,
  description,
  path = "/",
  image,
  type = "website",
  noIndex,
  jsonLd,
}: SeoHeadProps) => {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}${path === "/" ? "" : path}`;
  const fullTitle = title || SITE.defaultTitle;
  const desc = description || SITE.defaultDescription;
  const ogImage = image?.startsWith("http")
    ? image
    : `${siteUrl}${image || SITE.ogImage}`;
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta name="keywords" content={SITE.keywords} />
      <meta name="author" content={SITE.name} />
      <meta
        name="robots"
        content={
          noIndex
            ? "noindex, nofollow"
            : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        }
      />
      <meta name="googlebot" content={noIndex ? "noindex, nofollow" : "index, follow"} />
      <link rel="canonical" href={url} />
      <link rel="icon" href="/logo.png" />
      <meta name="theme-color" content="#0A192F" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={`${SITE.name} | ${SITE.jobTitle}`} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={fullTitle} />
      <meta property="og:locale" content="en_US" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={ogImage} />

      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </Head>
  );
};

export default SeoHead;
