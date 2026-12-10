import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CtaBanner from '@/components/page/CtaBanner';
import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import { ARTICLES, getArticleBySlug } from '@/content';
import { pageMetadata } from '@/lib/seo';
import { formatMonthYear } from '@/lib/utils';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticleBySlug((await params).slug);
  if (!article) return {};
  return pageMetadata({ title: article.title, description: article.summary, path: `/blog/${article.slug}` });
}

export default async function ArticlePage({ params }: Props) {
  const article = getArticleBySlug((await params).slug);
  if (!article) notFound();

  return (
    <>
      <PageHero
        eyebrow={`${formatMonthYear(article.date)} · ${article.location}`}
        title={article.title}
        summary={article.summary}
        image={article.image}
      />
      <Section>
        <article className="max-w-3xl space-y-6 text-lg leading-relaxed text-gray-700">
          {article.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </article>
        <Link href="/blog" className="mt-12 inline-block font-semibold text-primary-700 hover:underline">
          ← All insights
        </Link>
      </Section>
      <CtaBanner />
    </>
  );
}
