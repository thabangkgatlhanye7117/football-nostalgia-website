'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { site, whatsappLink } from '@/data/site';

const links = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/about', label: 'About' },
  { href: '/events', label: 'Events' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="site-header">
      <nav className="nav wrap">
        <Link href="/" className="nav-logo" onClick={close} aria-label="Football Nostalgia home">
          <Image src="/brand/fn-logo.png" alt="Football Nostalgia" width={180} height={60} priority />
        </Link>

        <ul className="nav-inline">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <i className="ri-menu-line" aria-hidden="true" />
        </button>
      </nav>

      <div className={`scrim ${open ? 'is-open' : ''}`} onClick={close} aria-hidden="true" />
      <aside className={`drawer ${open ? 'is-open' : ''}`} aria-label="Menu" aria-hidden={!open}>
        <button type="button" className="drawer-close" aria-label="Close menu" onClick={close}>
          <i className="ri-close-line" aria-hidden="true" />
        </button>

        <ul className="drawer-links">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={close}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <p className="drawer-text">
          Secure your team&rsquo;s jersey and pull up for an epic &lsquo;Match-Day&rsquo; event.
          <br />
          <br />
          Join the Movement &ndash; order now on WhatsApp!
        </p>

        <a href={whatsappLink()} className="btn btn-green" target="_blank" rel="noopener noreferrer">
          Order via WhatsApp
        </a>

        <ul className="social">
          <li>
            <a href={site.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
              <i className="ri-instagram-line" />
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} aria-label="Email">
              <i className="ri-mail-line" />
            </a>
          </li>
          <li>
            <a href={whatsappLink()} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
              <i className="ri-whatsapp-line" />
            </a>
          </li>
        </ul>
      </aside>
    </header>
  );
}
