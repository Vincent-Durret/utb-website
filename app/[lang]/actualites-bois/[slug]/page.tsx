import type { Metadata } from "next";
import { LOCALES, asLocale, localePath, pageAlternates, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/dictionaries";
import { SITE_URL } from "@/lib/site";
import { resolveLegacyPath } from "@/lib/redirects";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getActualite, getActualites, urlFor } from "@/lib/sanity.queries";
import { PortableText } from "next-sanity";
import JsonLd from "@/components/seo/JsonLd";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";

export const revalidate = 3600;

export async function generateStaticParams() {
  const actualites = await getActualites("fr");
  return actualites.map((a) => ({ slug: a.slug.current }));
}

// Liens internes du contenu (écrits en français) : on garde la langue de la page.
function localizeHref(href: string | undefined, lang: Locale): string | undefined {
  if (!href) return href;
  const internal = href.startsWith(SITE_URL) ? href.slice(SITE_URL.length) || "/" : href;
  if (!internal.startsWith("/") || internal.startsWith("//")) return href;
  if (LOCALES.some((l) => internal === `/${l}` || internal.startsWith(`/${l}/`))) return internal;
  return localePath(lang, resolveLegacyPath(internal));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang: langParam, slug } = await params;
  const lang = asLocale(langParam);
  const article = await getActualite(slug, lang);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: pageAlternates(lang, `/actualites-bois/${slug}`),
  };
}

export default async function ActualitePage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang: langParam, slug } = await params;
  const lang = asLocale(langParam);
  const article = await getActualite(slug, lang);
  if (!article) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: dict.breadcrumbHome, path: localePath(lang, "/") },
            { name: dict.news.crumb, path: localePath(lang, "/actualites-bois") },
            { name: article.title, path: localePath(lang, `/actualites-bois/${slug}`) },
          ]),
          articleJsonLd({
            title: article.title,
            description: article.excerpt,
            path: localePath(lang, `/actualites-bois/${slug}`),
            datePublished: article.publishedAt,
            lang,
            image: article.coverImage
              ? urlFor(article.coverImage.asset).width(1200).height(630).url()
              : undefined,
          }),
        ]}
      />
      <div className="bg-beige pt-28 pb-10 text-center">
        <Link href={localePath(lang, "/actualites-bois")} className="label-upper text-brun text-[9px] hover:text-dore transition-colors mb-4 inline-block">
          {dict.contentPages.allNews}
        </Link>
        <div className="label-upper text-dore text-[9px] mb-3">
          {new Date(article.publishedAt).toLocaleDateString(lang, {
            day: "numeric", month: "long", year: "numeric",
          })}
        </div>
        <h1 className="text-noir-bois max-w-2xl mx-auto px-6">{article.title}</h1>
        <div className="dore-line mx-auto mt-4" />
      </div>

      {article.coverImage && (
        <div className="relative h-72 md:h-[480px] overflow-hidden max-w-[1440px] mx-auto">
          <Image
            src={urlFor(article.coverImage.asset).width(1440).height(480).url()}
            alt={article.coverImage.alt ?? article.title}
            fill
            className="object-cover"
            priority
            sizes="(min-width: 1440px) 1440px, 100vw"
          />
        </div>
      )}

      <article className="bg-creme py-14">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          {article.body && (
            <PortableText
              value={article.body as Parameters<typeof PortableText>[0]["value"]}
              components={{
                block: {
                  normal: ({ children }) => <p className="text-muted mb-6">{children}</p>,
                  h2: ({ children }) => <h2 className="text-noir-bois mt-12 mb-4">{children}</h2>,
                  h3: ({ children }) => <h3 className="text-noir-bois mt-10 mb-3">{children}</h3>,
                  h4: ({ children }) => <h4 className="text-noir-bois mt-8 mb-3">{children}</h4>,
                  blockquote: ({ children }) => (
                    <blockquote className="border-l-2 border-dore pl-5 italic text-muted mb-6">{children}</blockquote>
                  ),
                },
                list: {
                  bullet: ({ children }) => <ul className="list-disc pl-6 mb-6 space-y-2 text-muted">{children}</ul>,
                  number: ({ children }) => <ol className="list-decimal pl-6 mb-6 space-y-2 text-muted">{children}</ol>,
                },
                marks: {
                  strong: ({ children }) => <strong className="font-semibold text-noir-bois">{children}</strong>,
                  link: ({ children, value }) => (
                    <a href={localizeHref(value?.href, lang)} className="text-brun underline hover:text-dore transition-colors">
                      {children}
                    </a>
                  ),
                },
                types: {
                  image: ({ value }) => {
                    if (!value?.asset) return null;
                    return (
                      <div className="relative w-full aspect-[16/9] my-8 overflow-hidden rounded-sm not-prose">
                        <Image
                          src={urlFor(value.asset).width(900).height(506).url()}
                          alt={value.alt ?? ""}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 672px"
                        />
                      </div>
                    );
                  },
                },
              }}
            />
          )}
        </div>
      </article>
    </>
  );
}
