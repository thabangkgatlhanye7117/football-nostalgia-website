import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { filterProducts, getFilters } from '@/lib/shop';

export const metadata = {
  title: 'Shop',
  description: 'Rare retro football shirts by Nike, Adidas, Puma and more, plus special collabs.',
};

export default async function ShopPage({ searchParams }) {
  const { brand = 'all' } = await searchParams;
  const filters = getFilters();
  const active = filters.some((f) => f.slug === brand) ? brand : 'all';
  const list = filterProducts(active);

  return (
    <main className="page wrap">
      <h1>WELCOME TO THE STORE.</h1>
      <p className="lead">Let&rsquo;s find something you&rsquo;ll love!</p>

      <nav className="chips" aria-label="Filter by brand">
        {filters.map((f) => (
          <Link
            key={f.slug}
            href={f.slug === 'all' ? '/shop' : `/shop?brand=${f.slug}`}
            className={`chip ${f.slug === active ? 'is-active' : ''}`}
            aria-current={f.slug === active ? 'page' : undefined}
            scroll={false}
          >
            {f.label}
            <span className="chip-count">{f.count}</span>
          </Link>
        ))}
      </nav>

      <div className="grid">
        {list.map((p, i) => (
          <ProductCard key={p.slug} product={p} priority={i < 2} />
        ))}
      </div>
    </main>
  );
}
