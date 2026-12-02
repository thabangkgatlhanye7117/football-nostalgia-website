import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import ShirtGallery from '@/components/ShirtGallery';
import { products } from '@/data/products';
import { buyLink, formatPrice } from '@/lib/shop';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return {};
  const description = p.story[0];
  return {
    title: p.name,
    description,
    openGraph: { title: p.name, description, images: [p.images[0]] },
  };
}

export default async function ShirtPage({ params }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();

  const more = products.filter((x) => x.brand === p.brand && x.slug !== p.slug).slice(0, 4);
  const details = [
    ['Club', p.club],
    ['Kit maker', p.brand],
    ['Season', p.season],
    ...(p.size ? [['Size', p.size]] : []),
    ...(p.collab ? [['Collab', p.collab]] : []),
  ];

  return (
    <main className="page wrap shirt-page">
      <Link href={`/shop?brand=${p.brand.toLowerCase()}`} className="back">
        <i className="ri-arrow-left-line" aria-hidden="true" /> {p.brand}
      </Link>

      <div className="shirt-layout">
        <ShirtGallery images={p.images} name={p.name} />

        <div className="shirt-info">
          <span className={`badge badge-inline ${p.available ? 'badge-available' : 'badge-sold'}`}>
            {p.available ? 'Available' : 'Sold'}
          </span>
          <h1>{p.name}</h1>
          <p className="price price-large">{formatPrice(p.price)}</p>

          <a
            href={buyLink(p)}
            className="btn btn-green btn-wide buy-desktop"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="ri-whatsapp-line" aria-hidden="true" />{' '}
            {p.available ? 'Buy on WhatsApp' : 'Ask about similar'}
          </a>

          <h2>The story</h2>
          {p.story.map((para, i) => (
            <p className="story" key={i}>{para}</p>
          ))}

          <h2>Details</h2>
          <dl className="details">
            {details.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {more.length > 0 && (
        <section className="more">
          <h2>More from {p.brand}</h2>
          <div className="grid">
            {more.map((m) => (
              <ProductCard key={m.slug} product={m} />
            ))}
          </div>
        </section>
      )}

      <div className="buy-bar">
        <div>
          <strong>{formatPrice(p.price)}</strong>
          <span>{p.available ? (p.size ? 'Size ' + p.size : 'Ask for size') : 'Sold'}</span>
        </div>
        <a href={buyLink(p)} className="btn btn-green" target="_blank" rel="noopener noreferrer">
          <i className="ri-whatsapp-line" aria-hidden="true" /> {p.available ? 'Buy on WhatsApp' : 'Ask about similar'}
        </a>
      </div>
    </main>
  );
}
