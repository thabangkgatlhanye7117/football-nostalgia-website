import Link from 'next/link';

export const metadata = { title: 'Thank you' };

export default function ThankYouPage() {
  return (
    <main className="page wrap thanks">
      <h1>Thank you!</h1>
      <p className="lead">You&rsquo;re registered. See you at Match-Day.</p>
      <Link href="/shop" className="btn">Browse the shop</Link>
    </main>
  );
}
