import { products } from '@/data/products';
import { site, whatsappLink } from '@/data/site';

export const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export function formatPrice(n) {
  if (n == null) return 'Price on request';
  const [whole, cents] = n.toFixed(2).split('.');
  const spaced = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `R${spaced}${cents === '00' ? '' : '.' + cents}`;
}

export function shirtUrl(product) {
  return `${site.url}/shop/${product.slug}`;
}

// The WhatsApp message names the exact shirt, so you never have to ask which one.
export function buyLink(product) {
  const sizePart = product.size ? ` (${product.size})` : '';
  const text = product.available
    ? `Hi! I'm interested in the ${product.name}${sizePart}. ${shirtUrl(product)}`
    : `Hi! I saw the ${product.name} is sold. Do you have anything similar? ${shirtUrl(product)}`;
  return whatsappLink(text);
}

// Filter chips are built from the data, so a new brand appears by itself.
export function getFilters() {
  const brands = [...new Set(products.map((p) => p.brand))].sort();
  const filters = [{ slug: 'all', label: 'All', count: products.length }];
  for (const brand of brands) {
    filters.push({
      slug: slugify(brand),
      label: brand,
      count: products.filter((p) => p.brand === brand).length,
    });
  }
  const collabs = products.filter((p) => p.collab);
  if (collabs.length) filters.push({ slug: 'collabs', label: 'Collabs', count: collabs.length });
  return filters;
}

export function filterProducts(slug) {
  let list = products;
  if (slug === 'collabs') list = products.filter((p) => p.collab);
  else if (slug && slug !== 'all') list = products.filter((p) => slugify(p.brand) === slug);
  // Available shirts first, sold ones after.
  return [...list].sort((a, b) => Number(b.available) - Number(a.available));
}
