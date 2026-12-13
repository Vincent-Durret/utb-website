import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContentPageView from "@/components/pages/ContentPageView";
import { asLocale, pageAlternates } from "@/lib/i18n";
import { SERVICE_SLUGS } from "@/lib/slugs";
import { getService } from "@/lib/sanity.queries";

export const revalidate = 3600;

export async function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { lang: langParam, slug } = await params;
  const lang = asLocale(langParam);
  const page = await getService(slug, lang);
  if (!page) return {};
  return { title: page.title, description: page.description, alternates: pageAlternates(lang, `/services/${slug}`) };
}

export default async function Page({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { lang: langParam, slug } = await params;
  const lang = asLocale(langParam);
  const page = await getService(slug, lang);
  if (!page) notFound();
  return <ContentPageView page={page} path={`/services/${slug}`} lang={lang} variant="service" />;
}
