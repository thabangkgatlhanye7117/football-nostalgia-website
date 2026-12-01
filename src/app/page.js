import Image from 'next/image';
import Link from 'next/link';
import EventsStrip from '@/components/EventsStrip';
import { collabStories, products } from '@/data/products';
import { getFilters } from '@/lib/shop';

export default function HomePage() {
  const filters = getFilters().filter((f) => f.slug !== 'all');
  const milan = products.find((p) => p.collab);
  const kasi = collabStories[0];

  // Cover photo for each category tile = first shirt in that category.
  const cover = (slug) => {
    const first =
      slug === 'collabs'
        ? products.find((p) => p.collab)
        : products.find((p) => p.brand.toLowerCase() === slug);
    return first?.images[0];
  };

  return (
    <main>
      <section className="hero">
        <video
          className="hero-video"
          src="/brand/hero.mp4"
          poster="/brand/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className="hero-body">
          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              {[0, 1].map((n) => (
                <div className="marquee-set" key={n}>
                  <span>RARE</span>
                  <span>TIMELESS</span>
                  <span>CLASSICS</span>
                  <span>RARE</span>
                  <span>TIMELESS</span>
                  <span>CLASSICS</span>
                </div>
              ))}
            </div>
          </div>
          <h1 className="sr-only">Rare, timeless classic football shirts</h1>
          <p className="hero-text">
            A destination for true fans seeking authentic football jerseys from football&rsquo;s most
            unforgettable moments.
          </p>
          <Link href="/shop" className="btn">Shop Now!</Link>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <h2>Shop by brand</h2>
          <Link href="/shop" className="text-link">All shirts</Link>
        </div>
        <div className="tiles">
          {filters.map((f) => (
            <Link key={f.slug} href={`/shop?brand=${f.slug}`} className="tile">
              <div className="tile-photo">
                <Image src={cover(f.slug)} alt="" fill sizes="(min-width: 900px) 25vw, 50vw" />
              </div>
              <span className="tile-label">{f.label}</span>
              <span className="tile-count">{f.count} {f.count === 1 ? 'shirt' : 'shirts'}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <h2>Collabs</h2>
        </div>
        <div className="banners">
          <Link href={`/shop/${milan.slug}`} className="banner">
            <Image src="/brand/fn-milan.webp" alt="" fill sizes="(min-width: 900px) 50vw, 100vw" />
            <div className="banner-text">
              <p>AC Milan X Off-White</p>
              <span className="btn btn-light btn-small">Read More</span>
            </div>
          </Link>
          <Link href={`/collabs/${kasi.slug}`} className="banner">
            <Image src={kasi.teaser} alt="" fill sizes="(min-width: 900px) 50vw, 100vw" />
            <div className="banner-text">
              <p>Kasi Flavour X Bafana 1992</p>
              <span className="btn btn-light btn-small">Read More</span>
            </div>
          </Link>
        </div>
      </section>

      <EventsStrip />
    </main>
  );
}
