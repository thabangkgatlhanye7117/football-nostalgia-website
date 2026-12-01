import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { collabStories } from '@/data/products';

export function generateStaticParams() {
  return collabStories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = collabStories.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: c.title,
    description: c.paragraphs[0],
    openGraph: { title: c.title, description: c.paragraphs[0], images: [c.image] },
  };
}

export default async function CollabPage({ params }) {
  const { slug } = await params;
  const c = collabStories.find((x) => x.slug === slug);
  if (!c) notFound();

  return (
    <main className="page wrap article">
      <div className="article-photo">
        <Image src={c.image} alt={c.title} fill sizes="(min-width: 900px) 520px, 100vw" priority />
      </div>
      <div className="article-body">
        <h1>{c.title}</h1>
        {c.paragraphs.map((t, i) => (
          <p className="story" key={i}>{t}</p>
        ))}
        <p className="credit-line">&ndash; {c.credit}</p>
        <Link href="/shop?brand=collabs" className="btn">Shop collabs</Link>
      </div>
    </main>
  );
}
