import Image from "next/image";
import Link from "next/link";
import { treatments } from "@/data/treatments";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Behandlinger | Skjønnhetshuset",
  description:
    "Se vårt utvalg av skjønnhetsbehandlinger - permanent makeup, vippe extensions, spraytan, negler, massasje og mer.",
};

export default function BehandlingerPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl text-charcoal mb-6">
            Våre behandlinger
          </h1>
          <p className="text-charcoal/70 text-lg max-w-2xl mx-auto">
            Vi tilbyr et bredt spekter av skjønnhetsbehandlinger utført av vårt
            erfarne og dedikerte team. Finn behandlingen som passer for deg.
          </p>
        </div>
      </section>

      {/* Treatments Grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {treatments.map((treatment) => (
              <div
                key={treatment.id}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="grid sm:grid-cols-2">
                  <div className="aspect-square sm:aspect-auto relative">
                    <Image
                      src={treatment.image}
                      alt={treatment.name}
                      fill
                      className="object-cover"
                    />
                    {treatment.badge && (
                      <span className="absolute top-4 left-4 bg-primary text-charcoal text-sm font-medium px-3 py-1 rounded-full">
                        {treatment.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-6 flex flex-col justify-center">
                    <h2 className="font-heading text-2xl text-charcoal mb-3">
                      {treatment.name}
                    </h2>
                    <p className="text-charcoal/70 text-sm leading-relaxed mb-4">
                      {treatment.longDescription || treatment.description}
                    </p>
                    <Link
                      href="#"
                      className="inline-flex items-center text-primary-dark hover:text-charcoal font-medium text-sm transition-colors"
                    >
                      Bestill time
                      <svg
                        className="w-4 h-4 ml-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl text-charcoal mb-4">
            Usikker på hvilken behandling som passer?
          </h2>
          <p className="text-charcoal/70 text-lg mb-8 max-w-2xl mx-auto">
            Ta kontakt med oss så hjelper vi deg med å finne den perfekte
            behandlingen for dine behov.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/kontakt"
              className="bg-primary hover:bg-primary-dark text-charcoal px-8 py-3 rounded-full font-medium transition-colors"
            >
              Kontakt oss
            </Link>
            <a
              href="tel:+4746841381"
              className="border-2 border-charcoal/20 hover:border-charcoal/40 text-charcoal px-8 py-3 rounded-full font-medium transition-colors"
            >
              Ring (+47) 468 41 381
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
