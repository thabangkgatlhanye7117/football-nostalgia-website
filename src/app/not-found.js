import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="page wrap thanks">
      <h1>Page not found</h1>
      <p className="lead">That shirt or page isn&rsquo;t here. It may have moved.</p>
      <Link href="/shop" className="btn">Back to the shop</Link>
    </main>
  );
}
