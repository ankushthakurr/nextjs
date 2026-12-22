import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: `Terms that apply when you use ${site.name}.`,
  alternates: { canonical: '/terms' },
};

export default function Terms() {
  return (
    <div className="wrap">
      <div className="page prose">
        <h1>Terms of Use</h1>
        <p><em>Last updated: December 22, 2026</em></p>
        <p>By using {site.url} you agree to these terms.</p>
        <h2>Content</h2>
        <p>
          Articles are for general information only and are not legal, financial or medical advice. We work to keep every
          article accurate and cite our sources, but news changes quickly. Check the sources and the date on each story.
        </p>
        <h2>Copyright</h2>
        <p>
          Text and original graphics are owned by {site.name}. You may quote short excerpts with a link back to the
          original article. Third-party photos are used under the license shown in their credit line.
        </p>
        <h2>Links</h2>
        <p>We link to outside websites for sourcing and are not responsible for their content.</p>
        <h2>Changes</h2>
        <p>We may update these terms. The date above shows the latest version.</p>
        <p>
          Questions? <Link href="/contact">Contact us</Link>. See also our <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  );
}
