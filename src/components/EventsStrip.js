import Image from 'next/image';
import Link from 'next/link';

const photos = ['/events/fn-event-3.webp', '/events/fn-event-4.webp', '/events/fn-event-5.webp'];

export default function EventsStrip() {
  return (
    <section className="section wrap">
      <div className="section-head">
        <h2>&ldquo;Match-Day&rdquo; Events</h2>
        <Link href="/events" className="text-link">See all</Link>
      </div>
      <div className="strip">
        {photos.map((src, i) => (
          <div className="strip-item" key={src}>
            <Image src={src} alt={`Match-Day event photo ${i + 1}`} fill sizes="(min-width: 900px) 33vw, 80vw" />
          </div>
        ))}
      </div>
    </section>
  );
}
