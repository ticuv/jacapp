/* Page metadata and structured data, in one place so every page describes the site the same way. */
import { PLAY_URL, APPSTORE_URL } from "@/components/ui";

export const SITE = "https://aplicatiajac.ro";
export const CHECKED = { iso: "2026-12-15", text: "15 decembrie 2026" };
const OG = `${SITE}/assets/img/og-jac-2026-11.jpg`;

export const pageMeta = ({ slug, title, description, ogTitle }) => ({
  title,
  description,
  alternates: { canonical: `${SITE}/${slug}/` },
  openGraph: { title: ogTitle || title, description, url: `${SITE}/${slug}/`, siteName: "JAC", locale: "ro_RO", type: "article", images: [{ url: OG, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
});

const AUTHOR = { "@type": "Person", "@id": `${SITE}/#autor`, name: "Țicu Vlad-Sebastian", alternateName: "ticuv" };
export const APP = {
  "@type": "MobileApplication",
  "@id": `${SITE}/#app`,
  name: "JAC – Legislație și Ture",
  alternateName: "JAC",
  operatingSystem: "Android, iOS",
  applicationCategory: "ReferenceApplication",
  url: `${SITE}/`,
  inLanguage: "ro",
  image: OG,
  author: { "@id": AUTHOR["@id"] },
  offers: { "@type": "Offer", price: "0", priceCurrency: "RON" },
  installUrl: PLAY_URL,
  sameAs: [PLAY_URL, APPSTORE_URL],
};

export const homeLd = (description, features) => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE}/#site`, url: `${SITE}/`, name: "JAC", alternateName: "Aplicația JAC", inLanguage: "ro", publisher: { "@id": AUTHOR["@id"] } },
    AUTHOR,
    { ...APP, description, featureList: features },
  ],
});

export const crumbsLd = (slug, name) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "JAC", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name, item: `${SITE}/${slug}/` },
  ],
});

export const articleLd = ({ slug, crumb, title, description, faq, published = "2026-12-15" }) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article", headline: title, description, inLanguage: "ro", image: OG,
      url: `${SITE}/${slug}/`, mainEntityOfPage: `${SITE}/${slug}/`,
      datePublished: published, dateModified: published > CHECKED.iso ? published : CHECKED.iso, author: AUTHOR, publisher: { "@id": AUTHOR["@id"] },
    },
    crumbsLd(slug, crumb),
    ...(faq ? [{ "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] : []),
  ],
});
