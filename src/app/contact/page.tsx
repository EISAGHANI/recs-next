import { Mail, MapPin, Phone } from 'lucide-react';
import PageHero from '@/components/page/PageHero';
import ContactForm from '@/components/ui/ContactForm';
import { pageMetadata } from '@/lib/seo';
import { COMPANY } from '@/content';

export const metadata = pageMetadata({
  title: 'Contact',
  description: `Get in touch with ${COMPANY.name} about research, data collection, evaluation or consultancy support.`,
  path: '/contact',
});

const isPlaceholder = (value: string) => value.startsWith('[[TODO:');

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        summary="Have a project in mind? Tell us about it and we'll respond as soon as possible."
      />

      <section className="py-16">
        <div className="container mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 lg:grid-cols-3">
          <div>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">Contact information</h2>
            <ul className="space-y-6 text-gray-700">
              <li className="flex items-start gap-4">
                <MapPin className="mt-1 shrink-0 text-primary-600" size={24} aria-hidden="true" />
                <div>
                  <h3 className="mb-1 font-semibold text-gray-900">Address</h3>
                  <p>{COMPANY.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Mail className="mt-1 shrink-0 text-primary-600" size={24} aria-hidden="true" />
                <div>
                  <h3 className="mb-1 font-semibold text-gray-900">Email</h3>
                  <p>
                    <a href={`mailto:${COMPANY.email}`} className="hover:text-primary-700">
                      {COMPANY.email}
                    </a>
                  </p>
                  <p>
                    <a href={`mailto:${COMPANY.careersEmail}`} className="hover:text-primary-700">
                      {COMPANY.careersEmail}
                    </a>
                  </p>
                </div>
              </li>
              {!isPlaceholder(COMPANY.phone) && (
                <li className="flex items-start gap-4">
                  <Phone className="mt-1 shrink-0 text-primary-600" size={24} aria-hidden="true" />
                  <div>
                    <h3 className="mb-1 font-semibold text-gray-900">Phone</h3>
                    <p>
                      <a href={`tel:${COMPANY.phone.replace(/[^\d+]/g, '')}`} className="hover:text-primary-700">
                        {COMPANY.phone}
                      </a>
                    </p>
                  </div>
                </li>
              )}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-xl bg-white p-8 shadow-md ring-1 ring-gray-100">
              <h2 className="mb-6 text-2xl font-bold text-gray-900">Send us a message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="h-96 overflow-hidden rounded-xl bg-gray-200">
            <iframe
              src={`https://www.google.com/maps?q=${encodeURIComponent(COMPANY.address)}&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Map showing ${COMPANY.name} office location`}
            />
          </div>
        </div>
      </section>
    </>
  );
}
