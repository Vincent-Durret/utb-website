import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getActualites, urlFor } from "@/lib/sanity.queries";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { getDictionary } from "@/dictionaries";
import { asLocale, localePath, pageAlternates } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/actualites-bois">): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  const t = getDictionary(lang).news;
  return { title: t.metaTitle, description: t.metaDescription, alternates: pageAlternates(lang, "/actualites-bois") };
}

export const revalidate = 3600;

export default async function ActualitesPage({ params }: PageProps<"/[lang]/actualites-bois">) {
  const lang = asLocale((await params).lang);
  const dict = getDictionary(lang);
  const t = dict.news;
  const actualites = await getActualites(lang);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: dict.breadcrumbHome, path: localePath(lang, "/") },
          { name: t.crumb, path: localePath(lang, "/actualites-bois") },
        ])}
      />
      <div className="bg-beige pt-28 pb-14 text-center">
        <div className="label-upper text-brun text-[9px] mb-3">{t.kicker}</div>
        <h1 className="text-noir-bois">{t.title}</h1>
        <div className="dore-line mx-auto mt-4" />
      </div>

      <section className="bg-creme py-16">
        <div className="max-w-6xl mx-auto px-6">
          {actualites.length === 0 ? (
            <div className="text-center py-20 text-muted">
              <p>{t.empty}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {actualites.map((a) => (
                <Link key={a._id} href={localePath(lang, `/actualites-bois/${a.slug.current}`)} className="group">
                  <article className="bg-white border border-beige-card overflow-hidden hover:border-dore transition-colors">
                    {a.coverImage && (
                      <div className="relative aspect-[16/9] overflow-hidden">
                        <Image
                          src={urlFor(a.coverImage.asset).width(720).height(405).url()}
                          alt={a.coverImage.alt ?? a.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                    )}
                    <div className="p-5">
                      <div className="label-upper text-dore text-[9px] mb-2">
                        {new Date(a.publishedAt).toLocaleDateString(lang, {
                          day: "numeric", month: "long", year: "numeric",
                        })}
                      </div>
                      <h2 className="text-noir-bois font-serif text-titre-secondaire mb-2 group-hover:text-brun transition-colors">
                        {a.title}
                      </h2>
                      <p className="text-muted line-clamp-3">{a.excerpt}</p>
                      <div className="mt-4 text-brun label-upper text-[9px]">{t.readMore}</div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
