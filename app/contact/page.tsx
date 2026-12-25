import SiteBase from '@/components/SiteBase';
import { ContactForm } from '@/components/contact-form';
import { pageMetadata } from '@/lib/metadata';
import Link from 'next/link';

export const metadata = pageMetadata({
  title: 'Contact',
  description: 'Get in touch with William Sepesi.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <SiteBase title="Contact">
      <div className="max-w-xl">
        <p className="mb-6">
          The best way to reach me is via email at{' '}
          <Link
            href="mailto:hello@william.computer"
            className="underline hover:italic"
          >
            hello@william.computer
          </Link>
          . You can also use the form below. I also offer{' '}
          <Link href="/consulting" className="underline hover:italic">
            consulting services
          </Link>
          .
        </p>
        <ContactForm />
      </div>
    </SiteBase>
  );
}
