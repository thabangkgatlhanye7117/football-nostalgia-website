'use client';

import emailjs from '@emailjs/browser';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { site } from '@/data/site';

export default function EventForm() {
  const form = useRef(null);
  const router = useRouter();
  const [status, setStatus] = useState('idle'); // idle | sending | error

  const submit = (e) => {
    e.preventDefault();
    setStatus('sending');
    emailjs
      .sendForm(site.emailjs.service, site.emailjs.template, form.current, site.emailjs.publicKey)
      .then(() => router.push('/thank-you'))
      .catch(() => setStatus('error'));
  };

  return (
    <form ref={form} onSubmit={submit} className="event-form">
      <h1>Register for &ldquo;MATCH-DAY II&rdquo;</h1>
      <p>We can&rsquo;t wait to see you there! Fill in your details below.</p>

      <label>
        Name
        <input type="text" name="name" autoComplete="given-name" required />
      </label>
      <label>
        Surname
        <input type="text" name="surname" autoComplete="family-name" required />
      </label>
      <label>
        Email address
        <input type="email" name="email" autoComplete="email" required />
      </label>

      <button type="submit" className="btn btn-green" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Register'}
      </button>

      {status === 'error' && (
        <p className="form-error" role="alert">
          That didn&rsquo;t go through. Check your connection and try again.
        </p>
      )}
    </form>
  );
}
