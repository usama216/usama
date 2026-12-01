import Head from "next/head";
import { SITE, getSiteUrl } from "@/lib/seo";

type SeoHeadProps = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  keywords?: string[];
  type?: "website" | "article" | "profile";
  noIndex?: boolean;
  jsonLd?: object | object[];
};

const SeoHead = ({
  title,
  description,
  path = "/",
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  keywords,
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
  // Default share image is 1200x630; custom images pass their own size.
  const ogWidth = image ? imageWidth : 1200;
  const ogHeight = image ? imageHeight : 630;
  const keywordContent = keywords?.length
    ? Array.from(new Set([...keywords, SITE.name])).join(", ")
    : SITE.keywords;
  const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta name="keywords" content={keywordContent} />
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
      {googleVerification && (
        <meta name="google-site-verification" content={googleVerification} />
      )}
      {bingVerification && (
        <meta name="msvalidate.01" content={bingVerification} />
      )}
      <link rel="icon" href="/logo.png" />
      <meta name="theme-color" content="#0A192F" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={`${SITE.name} | ${SITE.jobTitle}`} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={imageAlt || fullTitle} />
      {ogWidth && <meta property="og:image:width" content={String(ogWidth)} />}
      {ogHeight && <meta property="og:image:height" content={String(ogHeight)} />}
      <meta property="og:locale" content="en_US" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={imageAlt || fullTitle} />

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
