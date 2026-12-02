import Link from 'next/link';
import { site, whatsappLink } from '@/data/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <h3>QUICK LINKS</h3>
        <ul className="footer-links">
          <li><Link href="/">HOME</Link></li>
          <li><Link href="/shop">SHOP</Link></li>
          <li><Link href="/about">ABOUT</Link></li>
          <li><Link href="/events">EVENTS</Link></li>
        </ul>

        <ul className="social footer-social">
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

        <p>&copy; 2025 Football Nostalgia. All rights reserved.</p>
        <p>
          POWERED BY{' '}
          <a href="https://bullasoft-studio.vercel.app" className="credit">BULLASOFT.</a>
        </p>
      </div>
    </footer>
  );
}
