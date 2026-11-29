/* ==========================================================================
   BLOOM N ELEVATE: EVENTS & SETTINGS
   --------------------------------------------------------------------------
   This is the ONLY file you need to edit to add, change or close events.
   Every text field can have an English (en) and a French (fr) version.

   To add an event: copy one { ... } block below, paste it under the others,
   and change the details. Dates are written "YYYY-MM-DD", times "HH:MM" (24h).
   Events move from "Upcoming" to "Past" automatically once their date passes.
   ========================================================================== */

window.SITE = {
  instagram: "https://www.instagram.com/bloomnelevate.club/",
  instagramHandle: "@bloomnelevate.club",
  tiktok: "",                       // e.g. "https://www.tiktok.com/@bloomnelevateclub"
  email: "hello@bloomnelevate.com", // works once the domain + email are set up
  waitlistUrl: "",                  // optional Google Form / Tally link; empty = email
  showSampleEvents: true            // ← set to false before launch to hide the EXAMPLE events
};

window.EVENTS = [
  /* ------------------------------------------------------------------------
     THE REAL FIRST EVENT. Fill in date, time, venue, price, spots and the
     Stripe Payment Link (bookingUrl) as soon as they're confirmed.
     ------------------------------------------------------------------------ */
  {
    id: "first-gathering-pilates-snow-globes",
    image: "images/event-first-gathering.jpg",         // cover photo: a landscape picture in the images folder ("" = no photo)
    sample: false,
    date: null,            // e.g. "2026-12-13"  (null = shows "Date revealed soon")
    start: "",             // e.g. "10:00"
    end: "",               // e.g. "13:00"
    categories: ["move", "create", "connect"],
    theme: "rose",         // card colour: blush | rose | berry | cream | lilac
    short: { en: "Pilates & Snow Globes", fr: "Pilates et boules à neige" },
    title: { en: "The First Gathering: Pilates & Snow Globes", fr: "La première rencontre : Pilates et boules à neige" },
    tagline: { en: "Your new side quest starts here.", fr: "Ta nouvelle quête secondaire commence ici." },
    movement: { en: "Pilates", fr: "Pilates" },
    creative: { en: "Snow globe making", fr: "Création de boules à neige" },
    description: {
      en: "Our very first Bloom N Elevate gathering. We open with a Pilates class led by a professional instructor, then slow down with hot chocolate and make our own snow globes to take home. Come alone or bring a friend. Either way, you'll leave with new people in your corner.",
      fr: "Notre toute première rencontre Bloom N Elevate. On commence par un cours de Pilates animé par une personne instructrice professionnelle, puis on ralentit avec un chocolat chaud pour créer nos propres boules à neige à rapporter. Viens seul·e ou avec quelqu'un : tu repartiras avec de nouvelles personnes dans ton entourage."
    },
    included: {
      en: ["Pilates class with a professional instructor", "Snow globe making, all materials included", "Hot chocolate stand", "Snacks", "Gifts to take home", "Meet new people and join the family"],
      fr: ["Cours de Pilates avec une personne instructrice professionnelle", "Création de boules à neige, tout le matériel inclus", "Bar à chocolat chaud", "Collations", "Cadeaux à rapporter", "De nouvelles rencontres et une nouvelle famille"]
    },
    venue: { name: "", area: "Montréal", address: "", mapUrl: "" }, // empty name = "Venue revealed soon"
    instructor: { name: "", bio: { en: "", fr: "" } },
    price: null,           // e.g. 45  (in dollars; null = "Price TBA")
    currency: "CAD",
    capacity: null,        // e.g. 20
    spotsLeft: null,       // update this as spots sell (0 = sold out)
    soldOut: false,
    bookingUrl: "",        // paste the event's Stripe Payment Link here to open bookings
    gallery: [],           // after the event: ["photos/first-1.jpg", "photos/first-2.jpg", ...]
    recap: null            // after the event: { en: "...", fr: "..." }
  },

  /* ------------------------------------------------------------------------
     EXAMPLE EVENTS (sample: true). They show how the site looks with a full
     calendar. Hidden when SITE.showSampleEvents is false. Delete or replace.
     ------------------------------------------------------------------------ */
  {
    id: "example-spin-candles",
    image: "images/event-spin-candles.jpg",
    sample: true,
    date: "2027-01-16", start: "10:00", end: "13:00",
    categories: ["move", "create"],
    theme: "berry",
    short: { en: "Spin & Candles", fr: "Spinning et bougies" },
    title: { en: "Spin & Candle Pouring", fr: "Spinning et coulage de bougies" },
    tagline: { en: "Ride hard, then pour something cozy.", fr: "On pédale fort, puis on coule quelque chose de cosy." },
    movement: { en: "45-min spin class", fr: "Cours de spinning de 45 min" },
    creative: { en: "Hand-poured soy candles", fr: "Bougies de soya coulées à la main" },
    description: {
      en: "A high-energy ride in a partner studio, then a candle-pouring workshop: choose your scent, pour your wax and design your label.",
      fr: "Un cours énergisant dans un studio partenaire, suivi d'un atelier de bougies : choisis ton parfum, coule ta cire et crée ton étiquette."
    },
    included: {
      en: ["Spin class with a certified instructor", "Bike and shoe rental", "One 8 oz candle to take home", "Smoothies and snacks"],
      fr: ["Cours de spinning avec une personne instructrice certifiée", "Location de vélo et de souliers", "Une bougie de 8 oz à rapporter", "Smoothies et collations"]
    },
    venue: { name: "Partner spin studio", area: "Plateau-Mont-Royal", address: "", mapUrl: "" },
    instructor: { name: "", bio: { en: "", fr: "" } },
    price: 55, currency: "CAD", capacity: 20, spotsLeft: 14, soldOut: false,
    bookingUrl: "#demo", gallery: [], recap: null
  },
  {
    id: "example-galentines-pilates-bouquets",
    image: "images/event-galentines.jpg",
    sample: true,
    date: "2027-02-13", start: "11:00", end: "14:00",
    categories: ["move", "create", "connect"],
    theme: "blush",
    short: { en: "Galentine's Pilates", fr: "Pilates Galentine" },
    title: { en: "Galentine's Pilates & Bouquet Bar", fr: "Pilates Galentine et bar à bouquets" },
    tagline: { en: "Bring your favourite person.", fr: "Amène ta personne préférée." },
    movement: { en: "Mat Pilates", fr: "Pilates sur tapis" },
    creative: { en: "Build-your-own bouquet", fr: "Bouquet à composer soi-même" },
    description: {
      en: "Pilates for two (or for you and twenty new friends), then a florist-led bouquet bar with seasonal stems, wrapping and ribbon.",
      fr: "Du Pilates à deux (ou avec vingt nouvelles personnes), puis un bar à bouquets guidé par un·e fleuriste avec des fleurs de saison, de l'emballage et du ruban."
    },
    included: {
      en: ["Pilates class", "Florist-guided bouquet bar", "Pink lemonade and pastries", "Polaroid photo wall"],
      fr: ["Cours de Pilates", "Bar à bouquets guidé par un·e fleuriste", "Limonade rose et viennoiseries", "Mur photo Polaroid"]
    },
    venue: { name: "Loft venue", area: "Mile End", address: "", mapUrl: "" },
    instructor: { name: "", bio: { en: "", fr: "" } },
    price: 60, currency: "CAD", capacity: 24, spotsLeft: 4, soldOut: false,
    bookingUrl: "#demo", gallery: [], recap: null
  },
  {
    id: "example-run-club-bento",
    image: "images/event-run-bento.jpg",
    sample: true,
    date: "2027-04-17", start: "09:30", end: "12:30",
    categories: ["move", "create"],
    theme: "lilac",
    short: { en: "Run Club & Bento", fr: "Course et bento" },
    title: { en: "Spring Run Club & Bento Cakes", fr: "Club de course printanier et gâteaux bento" },
    tagline: { en: "5K at your pace, then cake.", fr: "5 km à ton rythme, puis du gâteau." },
    movement: { en: "Social 5K (walk / jog / run groups)", fr: "5 km social (groupes marche / jogging / course)" },
    creative: { en: "Bento cake decorating", fr: "Décoration de gâteaux bento" },
    description: {
      en: "A social 5K along the canal with pace groups for everyone, then we warm up indoors and pipe our own mini bento cakes.",
      fr: "Un 5 km social le long du canal avec des groupes pour chaque rythme, puis on se réchauffe à l'intérieur pour décorer nos mini-gâteaux bento."
    },
    included: {
      en: ["Guided run with a run coach", "Bento cake and all decorating supplies", "Coffee and snacks", "Bag check"],
      fr: ["Course guidée avec un·e coach", "Gâteau bento et tout le matériel de décoration", "Café et collations", "Vestiaire"]
    },
    venue: { name: "Café partner", area: "Saint-Henri", address: "", mapUrl: "" },
    instructor: { name: "", bio: { en: "", fr: "" } },
    price: 50, currency: "CAD", capacity: 30, spotsLeft: 30, soldOut: false,
    bookingUrl: "#demo", gallery: [], recap: null
  },
  {
    id: "example-past-recap",
    image: "images/event-past-tulips.jpg",
    sample: true,
    date: "2026-11-14", start: "10:00", end: "12:30",
    categories: ["move", "create"],
    theme: "cream",
    short: { en: "Example recap", fr: "Exemple de récap" },
    title: { en: "Example: Stretch & Bouquet Morning", fr: "Exemple : matinée étirements et bouquets" },
    tagline: { en: "This is how past events will look.", fr: "Voici à quoi ressembleront les événements passés." },
    movement: { en: "Stretch & mobility", fr: "Étirements et mobilité" },
    creative: { en: "Mini bouquets", fr: "Mini-bouquets" },
    description: {
      en: "Past events keep their page, so new people can see what a Bloom N Elevate gathering feels like. Add a short recap and a few photos after each event.",
      fr: "Les événements passés gardent leur page, pour que les nouvelles personnes voient l'ambiance d'une rencontre Bloom N Elevate. Ajoute un court récap et quelques photos après chaque événement."
    },
    included: { en: ["Stretch class", "Mini bouquet", "Coffee"], fr: ["Cours d'étirements", "Mini-bouquet", "Café"] },
    venue: { name: "Studio partner", area: "Griffintown", address: "", mapUrl: "" },
    instructor: { name: "", bio: { en: "", fr: "" } },
    price: 40, currency: "CAD", capacity: 18, spotsLeft: 0, soldOut: true,
    bookingUrl: "", gallery: [],
    recap: {
      en: "18 people, one sunny studio, and a lot of tulips. Thank you for coming!",
      fr: "18 personnes, un studio ensoleillé et beaucoup de tulipes. Merci d'être venu·e·s !"
    }
  }
];
