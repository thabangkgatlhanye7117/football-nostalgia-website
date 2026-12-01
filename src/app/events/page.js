import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Events',
  description: 'Match-Day events by Football Nostalgia. Pull up, wear your shirt and join the movement.',
};

const photos = [
  '/events/fn-event-1.webp',
  '/events/fn-event-2.webp',
  '/events/fn-event-9.jpg',
  '/events/fn-event-7.jpg',
  '/events/fn-event-6.jpg',
  '/events/fn-event-8.jpg',
];

export default function EventsPage() {
  return (
    <main className="page wrap">
      <h1>Match-Day Events</h1>
      <p className="lead">Pull up, wear your shirt and join the movement.</p>
      <Link href="/event-form" className="btn btn-green">Register for the next one</Link>

      <video
        className="events-video"
        src="/events/match-day.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />

      <div className="events-grid">
        {photos.map((src, i) => (
          <div className="events-photo" key={src}>
            <Image src={src} alt={`Match-Day event photo ${i + 1}`} fill sizes="(min-width: 900px) 33vw, 100vw" />
          </div>
        ))}
      </div>
    </main>
  );
}
