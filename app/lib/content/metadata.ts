import type { MetaDescriptor } from "react-router";
import type { Article, Project, PublicEntry } from "./contracts";
import { portfolioIdentity } from "../../data/profile";
import type { PublicIdentity } from "../../features/professional/professional-data";
import { siteOrigin, canonicalUrl } from "./site-url";

const defaultSocialImage = {
  src: "/social/portfolio.png",
  alt: "Jorge Andrade, Senior Full-Stack Engineer",
};

type PageMetadata = {
  title: string;
  description: string;
  pathname: string;
  type?: "website" | "article";
  image?: { src: string; alt: string };
};

function metadata({
  title,
  description,
  pathname,
  type = "website",
  image = defaultSocialImage,
}: PageMetadata): MetaDescriptor[] {
  const canonical = canonicalUrl(pathname);
  const imageUrl = new URL(image.src, siteOrigin).href;
  const imageAlt = image.alt || title;

  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: canonical },
    { property: "og:type", content: type },
    { property: "og:site_name", content: portfolioIdentity.name },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: canonical },
    { property: "og:image", content: imageUrl },
    { property: "og:image:alt", content: imageAlt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrl },
    { name: "twitter:image:alt", content: imageAlt },
  ];
}

export function contentMeta({
  metadata: entry,
  pathname,
}: Pick<
  PublicEntry<Article | Project>,
  "metadata" | "pathname"
>): MetaDescriptor[] {
  return metadata({
    title: entry.seo?.title ?? entry.title,
    description: entry.seo?.description ?? entry.summary,
    pathname,
    type: "article",
    image: entry.socialImage,
  });
}

export function pageMeta(title: string, description: string, pathname: string) {
  return metadata({
    title: `${title} | ${portfolioIdentity.name}`,
    description,
    pathname,
  });
}

export function homeMeta(identity: PublicIdentity): MetaDescriptor[] {
  const home = canonicalUrl("/");
  const personId = `${home}#person`;
  return [
    ...metadata({
      title: `${identity.name} | ${identity.title}`,
      description: identity.introduction,
      pathname: "/",
    }),
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Person",
            "@id": personId,
            name: identity.name,
            url: canonicalUrl("/about/"),
            jobTitle: identity.title,
            sameAs: [
              identity.github,
              ...(identity.linkedin ? [identity.linkedin] : []),
            ],
          },
          {
            "@type": "WebSite",
            "@id": `${home}#website`,
            url: home,
            name: `${identity.name} | ${identity.title}`,
            publisher: { "@id": personId },
            inLanguage: "en",
          },
        ],
      },
    },
  ];
}
