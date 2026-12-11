import { Mail, MapPin, Phone } from 'lucide-react';
import PageHero from '@/components/page/PageHero';
import ContactForm from '@/components/ui/ContactForm';
import { telHref } from '@/lib/utils';
import { COMPANY } from '@/content';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Contact',
  description: `Contact ${COMPANY.shortName} in Islamabad or Nairobi about research, evaluation and consultancy.`,
  path: '/contact',
});


export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Get in touch"
        summary={`Have a study or evaluation in mind? Tell us about it and we will reply ${COMPANY.replyTime}.`}
      />

      <section className="py-16">
        <div className="container mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 lg:grid-cols-3">
          <div className="space-y-8 text-gray-700">
            <h2 className="text-2xl font-bold text-gray-900">Contact information</h2>
            <div>
              <h3 className="mb-2 flex items-center gap-2 font-semibold text-gray-900">
                <Phone size={20} className="text-primary-600" aria-hidden="true" /> Phone
              </h3>
              <ul className="space-y-1">
                {COMPANY.phones.map((p) => (
                  <li key={p}>
                    <a href={telHref(p)} className="inline-block py-1 hover:text-primary-700">
                      {p}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-2 flex items-center gap-2 font-semibold text-gray-900">
                <Mail size={20} className="text-primary-600" aria-hidden="true" /> Email
              </h3>
              <ul className="space-y-1">
                {COMPANY.emails.map((e) => (
                  <li key={e}>
                    <a href={`mailto:${e}`} className="inline-block py-1 hover:text-primary-700">
                      {e}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            {COMPANY.offices.map((o) => (
              <div key={o.country}>
                <h3 className="mb-2 flex items-center gap-2 font-semibold text-gray-900">
                  <MapPin size={20} className="text-primary-600" aria-hidden="true" /> {o.country} office
                </h3>
                <p>{o.address}</p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-xl bg-white p-8 shadow-md ring-1 ring-gray-100">
              <h2 className="mb-6 text-2xl font-bold text-gray-900">Send us a message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
