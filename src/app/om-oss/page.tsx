import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Om oss | Skjønnhetshuset",
  description:
    "Les om Skjønnhetshuset, grunnlagt av Marthe Kristiansen i 2016. Vi er et team på 12 dedikerte terapeuter i Brumunddal.",
};

export default function OmOssPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-heading text-4xl sm:text-5xl text-charcoal mb-6">
                Historien bak Skjønnhetshuset
              </h1>
              <p className="text-charcoal/70 text-lg leading-relaxed">
                Fra en drøm til virkelighet - dette er historien om hvordan
                Skjønnhetshuset ble til.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] relative rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80"
                  alt="Skjønnhetshuset salon"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl text-charcoal mb-8 text-center">
              Vår reise
            </h2>

            <div className="space-y-8 text-charcoal/70 leading-relaxed">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                    <span className="font-heading text-charcoal font-semibold">
                      2015
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="font-heading text-xl text-charcoal mb-2">
                    Drømmen starter
                  </h3>
                  <p>
                    Marthe Kristiansen, grunnleggeren av Skjønnhetshuset, startet
                    sin karriere innen skjønnhetsbransjen i 2015. Med en lidenskap
                    for å få mennesker til å føle seg vakre og selvsikre, begynte
                    hun å utvikle sin kompetanse innen permanent makeup og andre
                    skjønnhetsbehandlinger.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                    <span className="font-heading text-charcoal font-semibold">
                      2016
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="font-heading text-xl text-charcoal mb-2">
                    Skjønnhetshuset åpner
                  </h3>
                  <p>
                    Etter måneder med planlegging og forberedelser, åpnet
                    Skjønnhetshuset dørene i Brumunddal. Det som startet som en
                    liten salong, har siden vokst til å bli et etablert navn
                    innen skjønnhetsbehandlinger i regionen.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                    <span className="font-heading text-charcoal font-semibold">
                      I dag
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="font-heading text-xl text-charcoal mb-2">
                    Et team på 12
                  </h3>
                  <p>
                    I dag er Skjønnhetshuset et team bestående av 12 dedikerte
                    terapeuter, alle med spesialisering innen ulike områder av
                    skjønnhetsbehandlinger. Sammen jobber vi for å gi deg den
                    beste opplevelsen og de beste resultatene.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24 bg-cream/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl text-charcoal mb-12 text-center">
            Våre verdier
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Kvalitet",
                description:
                  "Vi bruker kun de beste produktene og teknikkene for å sikre at du får resultater du kan være stolt av.",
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
              },
              {
                title: "Omsorg",
                description:
                  "Hver kunde er unik. Vi tar oss tid til å forstå dine ønsker og behov, og tilpasser behandlingen deretter.",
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
              },
              {
                title: "Kompetanse",
                description:
                  "Vårt team holder seg kontinuerlig oppdatert på de nyeste teknikkene og trendene i bransjen.",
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
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                ),
              },
            ].map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-cream rounded-full flex items-center justify-center text-primary-dark">
                  {value.icon}
                </div>
                <h3 className="font-heading text-xl text-charcoal mb-3">
                  {value.title}
                </h3>
                <p className="text-charcoal/70">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl text-charcoal mb-4">
            Møt teamet
          </h2>
          <p className="text-charcoal/70 text-lg max-w-2xl mx-auto mb-12">
            Vårt team på 12 dedikerte terapeuter brenner for å gi deg den beste
            opplevelsen. Hver og en av oss har spesialisert seg på ulike områder
            for å kunne tilby deg et bredt spekter av behandlinger.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[...Array(8)].map((_, index) => (
              <div key={index} className="group">
                <div className="aspect-square relative rounded-2xl overflow-hidden mb-4 bg-cream">
                  <Image
                    src={`https://images.unsplash.com/photo-${
                      [
                        "1580489944761-15a19d654956",
                        "1438761681033-6461ffad8d80",
                        "1472099645785-5658abf4ff4e",
                        "1544005313-94ddf0286df2",
                        "1573496359142-b8d87734a5a2",
                        "1524504388940-b1c1722653e1",
                        "1607746882042-944635dfe10e",
                        "1489424731084-a5d8b219a5bb",
                      ][index]
                    }?w=400&q=80`}
                    alt={`Teammedlem ${index + 1}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-heading text-lg text-charcoal">
                  {
                    [
                      "Marthe K.",
                      "Silje H.",
                      "Emilie T.",
                      "Kristine M.",
                      "Ida N.",
                      "Camilla B.",
                      "Sara L.",
                      "Maren J.",
                    ][index]
                  }
                </h3>
                <p className="text-charcoal/60 text-sm">
                  {
                    [
                      "Grunnlegger & Permanent Makeup",
                      "Vippe Extensions",
                      "Negler",
                      "Spraytan",
                      "Brow Lamination",
                      "Massasje",
                      "Voksing",
                      "Bryn & Vipper",
                    ][index]
                  }
                </p>
              </div>
            ))}
          </div>

          <p className="text-charcoal/60 text-sm mt-8">
            + 4 andre dyktige terapeuter
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl text-charcoal mb-4">
            Bli kjent med oss
          </h2>
          <p className="text-charcoal/70 text-lg mb-8 max-w-2xl mx-auto">
            Vi gleder oss til å møte deg! Ta kontakt for å bestille time eller
            stikk innom for en prat.
          </p>
          <Link
            href="/kontakt"
            className="bg-charcoal hover:bg-charcoal/90 text-white px-8 py-3 rounded-full font-medium transition-colors inline-block"
          >
            Kontakt oss
          </Link>
        </div>
      </section>
    </>
  );
}
