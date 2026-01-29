export interface Treatment {
  id: string;
  name: string;
  description: string;
  longDescription?: string;
  image: string;
  badge?: string;
}

export const treatments: Treatment[] = [
  {
    id: "permanent-makeup",
    name: "Permanent Makeup",
    description:
      "Våkn opp med perfekt makeup hver dag. Vi har over 7 års erfaring med permanent makeup for bryn, lepper og eyeliner.",
    longDescription:
      "Med permanent makeup slipper du den daglige rutinen med å legge makeup. Vi bruker avanserte teknikker for å skape naturlige, vakre resultater som holder i årevis. Våre terapeuter har over 7 års erfaring og holder seg oppdatert på de nyeste teknikkene og trendene.",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80",
    badge: "7+ års erfaring",
  },
  {
    id: "vippe-extension",
    name: "Vippe Extension",
    description:
      "Få fyldige, vakre vipper som fremhever blikket ditt. Vi holder også kurs for de som ønsker å lære teknikken.",
    longDescription:
      "Våre vippe extensions gir deg et naturlig, men dramatisk utseende som varer i uker. Vi tilbyr ulike stiler fra naturlig til glamourøst, og tilpasser alltid behandlingen til dine ønsker og øyeform. Vi holder også profesjonelle kurs for de som ønsker å lære teknikken.",
    image:
      "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=600&q=80",
    badge: "Holder kurs",
  },
  {
    id: "spraytan",
    name: "Spraytan",
    description:
      "Få en naturlig, solbrun glød uten solen. Hver 5. spraytan er gratis hos oss!",
    longDescription:
      "Vår spraytan gir deg en jevn, naturlig farge som matcher din hudtone perfekt. Produktene vi bruker er hudvennlige og gir en varig farge uten den oransje undertonen. Som fast kunde får du hver 5. spraytan gratis!",
    image:
      "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=600&q=80",
    badge: "Hver 5. gratis",
  },
  {
    id: "negler",
    name: "Negler og hender",
    description:
      "Fra Shellac til gelenegler - vi tilbyr et bredt utvalg av neglbehandlinger for enhver smak.",
    longDescription:
      "Vårt neglstudio tilbyr alt fra klassisk manikyr til avanserte gelenegler. Vi bruker produkter av høyeste kvalitet som er skånsomme mot neglene dine. Våre dyktige neglteknikere skaper alt fra naturlig eleganse til kreativ nail art.",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80",
  },
  {
    id: "brow-lamination",
    name: "Brow Lamination",
    description:
      "Oppnå fyldige, perfekt formede bryn som holder i opptil 8 uker med vår brow lamination-behandling.",
    longDescription:
      "Brow lamination er den perfekte løsningen for å oppnå trendy, fyldige bryn. Behandlingen løfter og setter brynhårene i ønsket retning, og gir et naturlig, børstet utseende som varer i opptil 8 uker.",
    image:
      "https://images.unsplash.com/photo-1594492189459-c3f6a1c6e07d?w=600&q=80",
  },
  {
    id: "vippeboy",
    name: "Vippebøy",
    description:
      "Få naturlig bøyde vipper som åpner opp blikket - helt uten daglig krølling.",
    longDescription:
      "Vippebøy gir dine naturlige vipper en vakker kurve som varer i flere uker. Behandlingen er skånsom og gir et åpent, våkent blikk uten behov for vippetang eller sminke.",
    image:
      "https://images.unsplash.com/photo-1522337094846-8a818192de1f?w=600&q=80",
  },
  {
    id: "bryn-vipper",
    name: "Bryn og vipper",
    description:
      "Farging og forming av bryn og vipper for et naturlig, definert utseende.",
    longDescription:
      "Vi tilbyr farging og forming av både bryn og vipper. Våre terapeuter hjelper deg med å finne den perfekte formen som fremhever ansiktet ditt, og velger farger som matcher din naturlige tone.",
    image:
      "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&q=80",
  },
  {
    id: "voksing",
    name: "Voksing",
    description:
      "Effektiv og skånsom hårfjerning med langvarige resultater for alle kroppsdeler.",
    longDescription:
      "Vår voksingbehandling gir glatt hud som varer i uker. Vi bruker høykvalitetsvoks som er skånsom mot huden, og våre terapeuter er erfarne i å gjøre behandlingen så komfortabel som mulig.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80",
  },
  {
    id: "massasje",
    name: "Massasje",
    description:
      "Gi kroppen din den avslappingen den fortjener med våre velværende massasjebehandlinger.",
    longDescription:
      "Våre massasjebehandlinger er designet for å løse opp spenninger, forbedre blodsirkulasjonen og gi deg dyp avslapning. Vi tilbyr ulike typer massasje tilpasset dine behov.",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80",
  },
  {
    id: "hull-i-orene",
    name: "Hull i ørene",
    description:
      "Trygg og hygienisk ørepiercing med et stort utvalg av smykker å velge mellom.",
    longDescription:
      "Vi tilbyr profesjonell ørepiercing utført med sterilt utstyr og høy fokus på hygiene. Velg blant vårt store utvalg av vakre smykker, og få veiledning om riktig stell etterpå.",
    image:
      "https://images.unsplash.com/photo-1535556116002-6281ff3e9f36?w=600&q=80",
  },
  {
    id: "areola-tatovering",
    name: "Areola Tatovering",
    description:
      "Spesialisert medisinsk tatovering for rekonstruksjon etter brystkirurgi.",
    longDescription:
      "Vi tilbyr areola tatovering som en del av brystrekonstruksjon. Denne behandlingen krever høy kompetanse og empati, og vi er stolte av å kunne hjelpe kvinner med å føle seg hele igjen etter operasjoner.",
    image:
      "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&q=80",
  },
  {
    id: "arrkorrigering",
    name: "Arrkorrigering",
    description:
      "Kamuflering og korrigering av arr med avanserte teknikker for et jevnere utseende.",
    longDescription:
      "Vår arrkorrigeringsbehandling bruker spesialiserte teknikker for å redusere synligheten av arr. Vi tilbyr både kamuflering med pigmentering og andre metoder for å gi huden et jevnere utseende.",
    image:
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&q=80",
  },
  {
    id: "airbrush-brows",
    name: "Airbrush Brows",
    description:
      "Semi-permanent brynsløsning som gir naturlige, fyldige bryn med en myk, pudret finish.",
    longDescription:
      "Airbrush Brows er en semi-permanent teknikk som gir brynen en naturlig, pudret effekt - som om du har lagt perfekt brynpudder. Resultatet er mykt og naturlig, og varer i opptil 2 år.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80",
  },
];

export const featuredTreatments = treatments.slice(0, 6);
