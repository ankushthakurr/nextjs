import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${site.name} collects, uses and protects information when you visit the site.`,
  alternates: { canonical: '/privacy' },
};

export default function Privacy() {
  return (
    <div className="wrap">
      <div className="page prose">
        <h1>Privacy Policy</h1>
        <p><em>Last updated: December 22, 2026</em></p>
        <p>
          This policy explains what information {site.name} ("we", "us") collects when you visit {site.url} and how it is
          used. We do not ask you to create an account and we do not sell personal information.
        </p>
        <h2>Information we collect</h2>
        <ul>
          <li>
            <strong>Analytics.</strong> We use Vercel Web Analytics to count page views and see which articles are popular.
            It does not use cookies and does not track you across other websites. It records aggregated data such as the
            page visited, referring site, country, browser and device type.
          </li>
          <li>
            <strong>Server logs.</strong> Our hosting provider keeps standard technical logs (such as IP address and request
            time) for security and reliability.
          </li>
          <li>
            <strong>Messages you send us.</strong> If you email us, we keep your message and address only to reply.
          </li>
        </ul>
        <h2>Advertising and cookies</h2>
        <p>
          We may show ads served by third parties such as Google AdSense. Third-party vendors, including Google, use
          cookies to serve ads based on your prior visits to this website or other websites. Google&apos;s use of
          advertising cookies enables it and its partners to serve ads to you based on your visits to this and other sites
          on the internet.
        </p>
        <p>
          You can opt out of personalized advertising by visiting{' '}
          <a href="https://www.google.com/settings/ads" rel="noopener nofollow">Google Ads Settings</a>, or opt out of some
          third-party vendors&apos; use of cookies at{' '}
          <a href="https://www.aboutads.info/choices/" rel="noopener nofollow">aboutads.info</a>. Learn more in{' '}
          <a href="https://policies.google.com/technologies/ads" rel="noopener nofollow">
            how Google uses information from sites that use its services
          </a>
          .
        </p>
        <h2>Your choices and rights</h2>
        <p>
          You can block or delete cookies in your browser settings. Depending on where you live (for example California
          under the CCPA/CPRA, or the EU/UK under the GDPR), you may have rights to access, correct or delete personal
          information. Contact us and we will respond within 30 days.
        </p>
        <h2>Children</h2>
        <p>This site is intended for a general audience and is not directed to children under 13.</p>
        <h2>External links</h2>
        <p>Our articles link to outside sources. Their privacy practices are their own.</p>
        <h2>Contact</h2>
        <p>
          Questions about this policy? See our <Link href="/contact">contact page</Link>.
        </p>
      </div>
    </div>
  );
}
