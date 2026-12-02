import Image from 'next/image';
import Link from 'next/link';
import { buyLink, formatPrice } from '@/lib/shop';

export default function ProductCard({ product, priority = false }) {
  return (
    <article className="card">
      <Link href={`/shop/${product.slug}`} className="card-link">
        <div className="card-photo">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(min-width: 900px) 25vw, 50vw"
            priority={priority}
          />
          <span className={`badge ${product.available ? 'badge-available' : 'badge-sold'}`}>
            {product.available ? 'Available' : 'Sold'}
          </span>
        </div>
        <div className="card-info">
          <h3>{product.name}</h3>
          <p className="card-meta">{product.size ? `Size: ${product.size}` : product.season}</p>
          <p className="price">{formatPrice(product.price)}</p>
        </div>
      </Link>
      <a
        href={buyLink(product)}
        className="btn btn-green btn-small"
        target="_blank"
        rel="noopener noreferrer"
      >
        {product.available ? 'BUY' : 'ASK'}
      </a>
    </article>
  );
}
