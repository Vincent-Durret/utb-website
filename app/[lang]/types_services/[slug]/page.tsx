import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContentPageView from "@/components/pages/ContentPageView";
import { asLocale, pageAlternates } from "@/lib/i18n";
import { GUIDE_SLUGS } from "@/lib/slugs";
import { getGuide } from "@/lib/sanity.queries";

export const revalidate = 3600;

export async function generateStaticParams() {
  return GUIDE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/types_services/[slug]">): Promise<Metadata> {
  const { lang: langParam, slug } = await params;
  const lang = asLocale(langParam);
  const page = await getGuide(slug, lang);
  if (!page) return {};
  return { title: page.title, description: page.description, alternates: pageAlternates(lang, `/types_services/${slug}`) };
}

export default async function Page({ params }: PageProps<"/[lang]/types_services/[slug]">) {
  const { lang: langParam, slug } = await params;
  const lang = asLocale(langParam);
  const page = await getGuide(slug, lang);
  if (!page) notFound();
  return <ContentPageView page={page} path={`/types_services/${slug}`} lang={lang} variant="guide" />;
}
