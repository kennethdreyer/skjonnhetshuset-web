import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontakt | Skjønnhetshuset",
  description:
    "Kontakt Skjønnhetshuset i Brumunddal. Ring oss på 468 41 381 eller besøk oss i Brugata 7.",
};

export default function KontaktPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl text-charcoal mb-6">
            Kontakt oss
          </h1>
          <p className="text-charcoal/70 text-lg max-w-2xl mx-auto">
            Vi er her for å hjelpe deg. Ta kontakt med oss for å bestille time
            eller om du har spørsmål om våre behandlinger.
          </p>
        </div>
      </section>

      {/* Contact Info + Map */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="font-heading text-2xl text-charcoal mb-8">
                Kom i kontakt
              </h2>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cream rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-5 h-5 text-primary-dark"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-heading text-lg text-charcoal mb-1">
                      Telefon
                    </h3>
                    <a
                      href="tel:+4746841381"
                      className="text-charcoal/70 hover:text-primary-dark transition-colors"
                    >
                      (+47) 468 41 381
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cream rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-5 h-5 text-primary-dark"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-heading text-lg text-charcoal mb-1">
                      E-post
                    </h3>
                    <a
                      href="mailto:kontakt@skjonnhetshuset.no"
                      className="text-charcoal/70 hover:text-primary-dark transition-colors"
                    >
                      kontakt@skjonnhetshuset.no
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cream rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-5 h-5 text-primary-dark"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-heading text-lg text-charcoal mb-1">
                      Adresse
                    </h3>
                    <p className="text-charcoal/70">
                      Brugata 7
                      <br />
                      2380 Brumunddal
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cream rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-5 h-5 text-primary-dark"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-heading text-lg text-charcoal mb-1">
                      Åpningstider
                    </h3>
                    <ul className="text-charcoal/70 space-y-1">
                      <li>Mandag - Fredag: 08:00 - 20:00</li>
                      <li>Lørdag: 08:00 - 16:00</li>
                      <li>Søndag: Stengt</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="mt-10">
                <h3 className="font-heading text-lg text-charcoal mb-4">
                  Følg oss
                </h3>
                <div className="flex gap-4">
                  <a
                    href="https://www.instagram.com/skjonnhetshuset/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-cream rounded-full flex items-center justify-center text-charcoal/70 hover:bg-primary hover:text-charcoal transition-colors"
                    aria-label="Instagram"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.facebook.com/profile.php?id=100063914856132"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-cream rounded-full flex items-center justify-center text-charcoal/70 hover:bg-primary hover:text-charcoal transition-colors"
                    aria-label="Facebook"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-10">
                <Link
                  href="#"
                  className="bg-primary hover:bg-primary-dark text-charcoal px-8 py-3 rounded-full font-medium transition-colors inline-block"
                >
                  Bestill time
                </Link>
              </div>
            </div>

            {/* Map */}
            <div>
              <div className="aspect-square lg:aspect-auto lg:h-full rounded-2xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1926.6234567890123!2d10.9341!3d60.8811!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4641d8a8c0000001%3A0x1234567890abcdef!2sBrugata%207%2C%202380%20Brumunddal!5e0!3m2!1sno!2sno!4v1234567890123"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "400px" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Skjønnhetshuset lokasjon"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-24 bg-cream/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl text-charcoal mb-12 text-center">
            Ofte stilte spørsmål
          </h2>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: "Hvordan bestiller jeg time?",
                answer:
                  "Du kan bestille time ved å ringe oss på (+47) 468 41 381, sende oss en e-post, eller ta kontakt via våre sosiale medier. Vi svarer så raskt vi kan!",
              },
              {
                question: "Må jeg forberede meg til behandlingen?",
                answer:
                  "Det varierer fra behandling til behandling. Når du bestiller time, gir vi deg all informasjon om eventuelle forberedelser som er nødvendige.",
              },
              {
                question: "Tilbyr dere gavekort?",
                answer:
                  "Ja! Vi tilbyr gavekort som kan brukes på alle våre behandlinger. Ta kontakt med oss for mer informasjon.",
              },
              {
                question: "Hva om jeg må avbestille?",
                answer:
                  "Vi ber om at du gir oss beskjed minst 24 timer før avtalt tid dersom du må avbestille. Dette gjør at vi kan tilby tiden til andre kunder.",
              },
            ].map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-heading text-lg text-charcoal mb-2">
                  {faq.question}
                </h3>
                <p className="text-charcoal/70">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
