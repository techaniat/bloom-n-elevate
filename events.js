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
  email: "bloomnelevate@gmail.com",
  waitlistUrl: ""                   // optional Google Form / Tally link; empty = email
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
    theme: "rose",         // card colour: blush | rose | berry | cream | lilac
    short: { en: "Pilates & Snow Globes", fr: "Pilates et boules à neige" },
    title: { en: "The First Gathering: Pilates & Snow Globes", fr: "La première rencontre : Pilates et boules à neige" },
    tagline: { en: "Your new side quest starts here.", fr: "Ta nouvelle quête secondaire commence ici." },
    movement: { en: "Pilates", fr: "Pilates" },
    creative: { en: "Snow globe making", fr: "Création de boules à neige" },
    description: {
      en: "Our very first Bloom N Elevate gathering. We open with a Pilates class led by a professional instructor, then slow down with hot chocolate and make our own snow globes to take home. Come alone or bring a friend. Either way, you'll leave happy, with new people in your corner.",
      fr: "Notre toute première rencontre Bloom N Elevate. On commence par un cours de Pilates animé par une personne instructrice professionnelle, puis on ralentit avec un chocolat chaud pour créer nos propres boules à neige à rapporter. Viens seule ou avec une amie : tu repartiras heureuse, avec de nouvelles personnes dans ton entourage."
    },
    included: {
      en: ["Pilates class with a professional instructor", "Snow globe making, all materials included", "Hot chocolate stand", "Snacks", "A goodie bag to take home", "Meet new people and join the family"],
      fr: ["Cours de Pilates avec une personne instructrice professionnelle", "Création de boules à neige, tout le matériel inclus", "Bar à chocolat chaud", "Collations", "Un sac-cadeau à rapporter", "De nouvelles rencontres et une nouvelle famille"]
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
  }

  /* Next event: copy the whole { ... } block above, paste it here (put a comma
     between blocks), give it a new id, and change the details. */
];
