import Image from 'next/image';
import { whatsappLink } from '@/data/site';

export const metadata = {
  title: 'About',
  description: 'Football Nostalgia sources rare retro football shirts that honour legendary players and unforgettable matches.',
};

export default function AboutPage() {
  return (
    <main className="page wrap article">
      <div className="article-photo article-photo-wide">
        <Image
          src="/brand/fn-international.jpg"
          alt="Football Nostalgia"
          fill
          sizes="(min-width: 900px) 520px, 100vw"
          priority
        />
      </div>
      <div className="article-body">
        <p className="eyebrow">About</p>
        <h1 className="overview">
          Explore rare, iconic football jerseys from past and present eras. Celebrate the beautiful
          game&rsquo;s history with timeless classics, curated events, and nostalgic match-day memories
          worldwide.
        </h1>
        <p className="story">
          Football Nostalgia is your gateway to reliving football&rsquo;s golden moments. We specialize
          in sourcing rare, retro jerseys that honor legendary players and unforgettable matches. From
          exclusive match-day experiences to handpicked collections, we bring fans closer to the heart of
          football history. Whether you&rsquo;re a lifelong supporter or a new enthusiast, our passion
          ensures every shirt tells a story worth remembering.
        </p>
        <p className="eyebrow">Reach out to find out more.</p>
        <a href={whatsappLink()} className="btn btn-green" target="_blank" rel="noopener noreferrer">
          WhatsApp Us
        </a>
      </div>
    </main>
  );
}
