import Link from "next/link";
import Image from "next/image";
import { featuredTreatments } from "@/data/treatments";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center py-16 lg:py-24">
            <div className="text-center lg:text-left">
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-charcoal leading-tight mb-6">
                Sett av litt tid{" "}
                <span className="text-primary-dark">til deg selv</span>
              </h1>
              <p className="text-charcoal/70 text-lg sm:text-xl mb-8 max-w-xl mx-auto lg:mx-0">
                Hos Skjønnhetshuset i Brumunddal hjelper vi deg med å føle deg
                vakker og selvsikker. Fra permanent makeup til avslappende
                massasje - vi har behandlingen for deg.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="#"
                  className="bg-primary hover:bg-primary-dark text-charcoal px-8 py-3 rounded-full font-medium transition-colors text-center"
                >
                  Bestill time
                </Link>
                <Link
                  href="/behandlinger"
                  className="border-2 border-charcoal/20 hover:border-charcoal/40 text-charcoal px-8 py-3 rounded-full font-medium transition-colors text-center"
                >
                  Se behandlinger
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=800&q=80"
                  alt="Skjønnhetsbehandling"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary rounded-full opacity-50 -z-10"></div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary-dark rounded-full opacity-30 -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl sm:text-4xl text-charcoal mb-6">
              Velkommen til Skjønnhetshuset
            </h2>
            <p className="text-charcoal/70 text-lg leading-relaxed mb-8">
              Siden 2016 har vi hjulpet kvinner i Brumunddal og omegn med å føle
              seg vakre og selvsikre. Med et team på 12 dedikerte terapeuter
              tilbyr vi alt fra permanent makeup til avslappende massasje - alt
              under ett tak.
            </p>
            <p className="text-charcoal/70 text-lg leading-relaxed">
              Hos oss handler det ikke bare om skjønnhet, men om å gi deg en
              pause fra hverdagen. En stund bare for deg selv.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Treatments */}
      <section className="py-16 lg:py-24 bg-cream/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl text-charcoal mb-4">
              Våre behandlinger
            </h2>
            <p className="text-charcoal/70 text-lg max-w-2xl mx-auto">
              Vi tilbyr et bredt utvalg av skjønnhetsbehandlinger utført av vårt
              erfarne team.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredTreatments.map((treatment) => (
              <div
                key={treatment.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={treatment.image}
                    alt={treatment.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {treatment.badge && (
                    <span className="absolute top-4 right-4 bg-primary text-charcoal text-sm font-medium px-3 py-1 rounded-full">
                      {treatment.badge}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl text-charcoal mb-2">
                    {treatment.name}
                  </h3>
                  <p className="text-charcoal/70 text-sm leading-relaxed">
                    {treatment.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/behandlinger"
              className="inline-flex items-center gap-2 text-charcoal font-medium hover:text-primary-dark transition-colors"
            >
              Se alle behandlinger
              <svg
                className="w-5 h-5"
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
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl text-charcoal mb-4">
              Hvorfor velge oss?
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: (
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                    />
                  </svg>
                ),
                title: "Erfarne terapeuter",
                description:
                  "Vårt team har mange års erfaring og holder seg oppdatert på de nyeste teknikkene.",
              },
              {
                icon: (
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                ),
                title: "Personlig oppfølging",
                description:
                  "Vi tar oss tid til å forstå dine ønsker og tilpasser behandlingen til deg.",
              },
              {
                icon: (
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                    />
                  </svg>
                ),
                title: "Kvalitetsprodukter",
                description:
                  "Vi bruker kun produkter av høyeste kvalitet for best mulig resultat.",
              },
              {
                icon: (
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                ),
                title: "Sentralt i Brumunddal",
                description:
                  "Enkelt å finne oss midt i sentrum med god parkeringsmulighet.",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-cream rounded-full flex items-center justify-center text-primary-dark">
                  {item.icon}
                </div>
                <h3 className="font-heading text-lg text-charcoal mb-2">
                  {item.title}
                </h3>
                <p className="text-charcoal/70 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl text-charcoal mb-4">
            Klar for å booke din neste behandling?
          </h2>
          <p className="text-charcoal/70 text-lg mb-8 max-w-2xl mx-auto">
            Ta kontakt med oss i dag for å bestille time eller for å høre mer om
            våre behandlinger.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#"
              className="bg-charcoal hover:bg-charcoal/90 text-white px-8 py-3 rounded-full font-medium transition-colors"
            >
              Bestill time
            </Link>
            <Link
              href="/kontakt"
              className="bg-white hover:bg-cream text-charcoal px-8 py-3 rounded-full font-medium transition-colors"
            >
              Kontakt oss
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
