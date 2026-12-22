import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Contact the ${site.name} editorial team with corrections, tips or questions.`,
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return (
    <div className="wrap">
      <div className="page prose">
        <h1>Contact {site.name}</h1>
        <p>We read every message and reply to corrections first.</p>
        {site.email && (
          <p>
            Email the editorial team:{' '}
            <strong>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </strong>
          </p>
        )}
        <h2>Corrections</h2>
        <p>
          If you spot a factual error, include the article link and the source that shows the correct information. We fix
          verified errors promptly and mark the article with an updated date.
        </p>
        <h2>Story tips</h2>
        <p>Tell us what people around you are searching for and talking about. We cover trending U.S. topics every day.</p>
        <p>
          Learn how we pick and check stories on our <Link href="/about">About page</Link>.
        </p>
      </div>
    </div>
  );
}
