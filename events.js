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
     PILATES, VISION BOARDS & COCOA · Saturday 9 January 2027
     Tickets are sold with Square payment links (one per price stage, below).
     Optional: the number of spots (capacity / spotsLeft) for the "spots left" bar.
     ------------------------------------------------------------------------ */
  {
    id: "pilates-vision-boards-cocoa",
    image: "images/event-vision-board.jpg", // cover photo: a landscape picture in the images folder ("" = no photo)
    sample: false,
    date: "2027-01-09",
    start: "11:00",
    end: "14:00",
    theme: "rose",         // card colour: blush | rose | berry | cream | lilac
    presents: true,        // shows "Bloom N Elevate presents" above the title
    short: { en: "Pilates & Vision Boards", fr: "Pilates et tableaux de vision" },
    title: { en: "Pilates, Vision Boards & Cocoa", fr: "Pilates, tableaux de vision et chocolat chaud" },
    tagline: { en: "Welcome 2027 with intention.", fr: "Accueille 2027 avec intention." },
    movement: { en: "Pilates", fr: "Pilates" },
    creative: { en: "Your 2027 vision board", fr: "Ton tableau de vision 2027" },
    description: {
      en: "A little winter gathering to move, connect, create and welcome 2027 with intention.",
      fr: "Une petite rencontre d'hiver pour bouger, connecter, créer et accueillir 2027 avec intention."
    },
    // "Title — details": the part before " — " shows in bold (and alone in the pop-up)
    included: {
      en: [
        "Pilates session — An instructor-led Pilates class to move your body, feel good and start the day with positive energy.",
        "Your 2027 vision board — A creative session to visualize your goals, dreams and intentions for the year ahead. We'll provide magazines, printed pictures, supplies and everything you need to create your own board.",
        "Winter snack & hot chocolate station — Winter-inspired treats, snacks and cozy hot chocolate!",
        "A little reminder wall — A wall filled with motivational quotes, positive reminders and little messages to take with you into the new year.",
        "Photo booth corner — A photo wall to take pictures and keep the memories of the day."
      ],
      fr: [
        "Séance de Pilates — Un cours de Pilates guidé par une personne instructrice pour bouger, te sentir bien et commencer la journée avec une énergie positive.",
        "Ton tableau de vision 2027 — Un atelier créatif pour visualiser tes objectifs, tes rêves et tes intentions pour l'année qui s'en vient. On fournit les magazines, les images imprimées, le matériel et tout ce qu'il faut pour créer ton propre tableau.",
        "Collations d'hiver et bar à chocolat chaud — Des gâteries d'hiver, des collations et un bon chocolat chaud réconfortant !",
        "Un petit mur de rappels — Un mur rempli de citations motivantes, de rappels positifs et de petits mots à apporter avec toi dans la nouvelle année.",
        "Coin photobooth — Un mur photo pour prendre des photos et garder des souvenirs de la journée."
      ]
    },
    // optional box in the event details, with a button (here: the vision board form)
    note: {
      title: { en: "A little note about your vision board ♡", fr: "Une petite note sur ton tableau de vision ♡" },
      text: {
        en: [
          "We want your vision board to feel personal to YOU! We'll have a variety of pre-printed pictures, magazines and materials ready for everyone. However, if you already have specific goals, themes or ideas you'd like included, you can fill out our vision board preference form before the event.",
          "You can share your goals, things you'd like to focus on in 2027, or even upload inspiration pictures and aesthetics you'd love to see on your board.",
          "This is completely optional! We'll have plenty of inspiration and materials prepared, so absolutely no pressure."
        ],
        fr: [
          "On veut que ton tableau de vision te ressemble ! On aura une variété d'images imprimées, de magazines et de matériel prêts pour tout le monde. Mais si tu as déjà des objectifs, des thèmes ou des idées précises que tu aimerais y voir, tu peux remplir notre formulaire de préférences avant l'événement.",
          "Tu peux nous partager tes objectifs, ce sur quoi tu veux te concentrer en 2027, ou même ajouter des images d'inspiration et des styles que tu aimerais voir sur ton tableau.",
          "C'est complètement facultatif ! On aura plein d'inspiration et de matériel, alors aucune pression."
        ]
      },
      button: { en: "Fill out the vision board form", fr: "Remplir le formulaire du tableau de vision" },
      url: "vision-board.html"
    },
    venue: { name: "Studio Caravane", area: "", address: "", mapUrl: "" }, // add the street address and a Google Maps link if you want them shown
    instructor: { name: "", bio: { en: "", fr: "" } },
    // Ticket prices in stages, each with its own Square payment link.
    // "from" = the first day (Montréal time) of that price: the site switches by itself
    // on those dates (same dates as Eventbrite's automatic price rules).
    // Without any "from" dates, priceStage says which one is on sale: 0 = early bird, 1 = second, 2 = final.
    priceTiers: [
      { label: { en: "Early bird", fr: "Lève-tôt" }, price: 34.99, bookingUrl: "https://square.link/u/mAxgmyw5" },
      { label: { en: "Second stage", fr: "Deuxième phase" }, price: 49.99, from: "2027-01-01", bookingUrl: "https://square.link/u/Vap4npTX" },
      { label: { en: "Final", fr: "Prix final" }, price: 59.99, from: "2027-01-06", bookingUrl: "https://square.link/u/MblmDhCA" }
    ],
    priceStage: 0,
    // false = the site shows "Booking opens soon" instead of the Book button.
    // Set it to true once Square has verified the account (the links don't open before that).
    bookingOpen: true,
    // Optional second way to buy, shown as a small link under the Book button (Square stays the main one).
    // Delete this line to hide it.
    eventbriteUrl: "https://www.eventbrite.ca/e/pilates-vision-boards-cocoa-tickets-2007895530583",
    currency: "CAD",
    capacity: null,        // e.g. 20
    spotsLeft: null,       // update this as spots sell (0 = sold out)
    soldOut: false,
    bookingUrl: "",        // only for an event with a single price: its payment link
    gallery: [],           // after the event: ["photos/jan-1.jpg", "photos/jan-2.jpg", ...]
    recap: null            // after the event: { en: "...", fr: "..." }
  }

  /* Next event: copy the whole { ... } block above, paste it here (put a comma
     between blocks), give it a new id, and change the details.
     Without price stages, use one price instead:  price: 45,  (and delete
     priceTiers and priceStage).

     Saved for later (not shown on the site): the earlier "Pilates & Snow
     Globes" idea. Its cover photo is images/event-first-gathering.jpg. */
];
