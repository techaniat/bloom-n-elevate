/* Bloom N Elevate: site logic. Events and settings live in events.js. */
(function () {
  "use strict";

  const SITE = window.SITE || {};
  // index.html = "home", about.html = "about", events.html = "events" (set on <body data-page>)
  const PAGE = document.body.dataset.page || "home";
  // "Who we are" and the events used to be sections of the home page: send old links to their pages
  if (PAGE === "home") {
    const moved = { "#about": "about.html", "#how": "about.html", "#events": "events.html" }[location.hash];
    if (moved) { location.replace(moved); return; }
  }
  const ALL = (window.EVENTS || []).filter((e) => SITE.showSampleEvents || !e.sample);

  /* ------------------------------------------------------------------ text */
  const I18N = {
    en: {
      "nav.skip": "Skip to content", "nav.events": "Events", "nav.how": "Who we are",
      "nav.faq": "FAQ", "nav.ideas": "Ideas", "nav.contact": "Contact", "nav.book": "Book a spot",
      "title.home": "Bloom N Elevate · Wellness & creative club in Montréal", "title.about": "Who we are · Bloom N Elevate", "title.events": "Events · Bloom N Elevate",
      "title.vision": "Your 2027 vision board · Bloom N Elevate",
      "presents": "Bloom N Elevate presents", "m.tickets": "Tickets",
      "tier.now": "Now", "tier.ended": "Ended", "tier.later": "Later", "tier.from": "From {d}", "tier.until": "Until {d}", "price.then": "then {p}",
      "vb.eyebrow": "Bloom N Elevate · Vision board preferences", "vb.title": "Your 2027 Vision ♡",
      "vb.lead": "We'd love to make your vision board feel personal to you!",
      "vb.sub": "For our Pilates, Vision Boards & Cocoa gathering. This form is completely optional: we'll have plenty of inspiration and materials prepared, so absolutely no pressure.",
      "vb.name": "Your name", "vb.email": "Email (the one you booked with)",
      "vb.q1": "What are some things you'd like to focus on in 2027?", "vb.q1h": "Select as many as you'd like.",
      "vb.focus": ["Personal growth & self-love", "Fitness & wellness", "School & academics", "Career & finances", "Faith & spirituality", "Travel & experiences", "Friendships & relationships", "Confidence & mindset", "Lifestyle & new hobbies"],
      "vb.other": "Other", "vb.otherPh": "Tell us what",
      "vb.q2": "Are there any specific goals, dreams or intentions you'd like represented on your board?",
      "vb.q2ph": "For example: become more consistent at the gym, travel somewhere new, improve my grades…",
      "vb.q3": "What aesthetic would you like your vision board to have?", "vb.q3h": "Pick one or more.",
      "vb.looks": ["Neutral & minimal", "Feminine & soft", "Colourful & creative", "Luxury & lifestyle"],
      "vb.q4": "Would you like to add inspiration pictures?", "vb.q4h": "Optional · add as many as you like (up to 10), like Pinterest screenshots or photos from your camera roll. You can pick several at once.",
      "vb.add": "Add pictures", "vb.remove": "Remove this picture", "vb.max": "You can add up to 10 pictures.",
      "vb.q5": "Anything else you'd like us to know?", "vb.q5ph": "Anything else you'd like included…",
      "vb.send": "Send my preferences", "vb.sending": "Sending…",
      "vb.big": "These pictures are too big to send together. Please remove one or two.",
      "vb.private": "Your answers and pictures are emailed to the Bloom N Elevate team and only used to prepare your board.",
      "vb.thanks": "Thank you! ♡", "vb.thanksp": "We got your preferences. We can't wait to see your board come to life. See you at the gathering!",
      "vb.back": "Back to the events",
      "hero.eyebrow": "Movement · Wellness · Creativity · Montréal",
      "hero.title1": "More than a", "hero.title2": "wellness club.", "hero.script": "Move. Connect. Elevate.",
      "hero.cta1": "See upcoming events", "hero.cta2": "Who we are",
      "strip": ["Pilates", "Dance", "Spin", "Snow globes", "Bento cakes", "Bouquets", "Goodie bags", "New friends", "And much more"],
      "how.eyebrow": "Who we are", "how.title": "Stretch your body, expand your mind",
      "about.p": "Our purpose is to help you girls take care of not only your body, but your mind too. You deserve an escape every couple of weeks from your problems, and you leaving happy is guaranteed.",
      "how.1t": "Move", "how.1p": "A different workout every time: Pilates, dance, spin and much more, so you take care of your body while having fun.",
      "how.2t": "Create", "how.2p": "After each workout, we relax and socialize over a creative activity: snow globes, bento cake decorating, bouquet making and much more, picked from what most of you love.",
      "how.3t": "Connect", "how.3p": "A room full of new friends, good conversations and that post-workout glow. This is the part everyone stays for.",
      "more": "See more",
      "events.eyebrow": "Our gatherings", "events.title": "Upcoming & past events",
      "events.sub": "Spots are limited at every venue. Reserve ahead to secure yours.",
      "tab.all": "All", "tab.upcoming": "Upcoming", "tab.calendar": "Calendar", "tab.past": "Past",
      "sample": "Example", "date.tba": "Date revealed soon", "date.soon": "Soon", "price.tba": "Price TBA",
      "venue.soon": "Venue revealed soon", "venue.note": "The exact address is sent to ticket holders before the event.",
      "instructor.default": "Professional instructor", "instructor.note": "Announced on Instagram before the event.",
      "spots.soldout": "Sold out", "spots.soon": "Booking opens soon", "spots.low": "Only {n} spots left",
      "spots.open": "{n} spots left", "spots.booking": "Booking open", "spots.ended": "This event has ended",
      "btn.reserve": "Reserve", "btn.details": "Details", "btn.waitlist": "Waitlist", "btn.recap": "See recap",
      "btn.follow": "Follow on Instagram", "btn.notify": "Get notified first",
      "empty.upcoming": "No dates announced yet. New dates drop on Instagram first.",
      "empty.past": "Our story is just beginning. Photos and recaps from every gathering will live here.",
      "cal.prev": "Previous month", "cal.next": "Next month", "cal.none": "No dated events this month.",
      "cal.tba": "Date to be announced", "cal.month": "This month",
      "next.label": "Next gathering", "next.none": "New dates coming soon",
      "next.tba": "Date and venue drop on Instagram first. Turn on post notifications.",
      "cd.days": "days", "cd.hrs": "hrs", "cd.min": "min",
      "m.when": "When", "m.where": "Where", "m.who": "Instructor", "m.price": "Price",
      "m.included": "What's included", "m.recap": "Recap", "m.photos": "Photos", "m.gallery_empty": "Photos coming soon.",
      "m.agree": "I agree to the cancellation policy and participant waiver.", "m.policy": "Read the policy",
      "m.secure": "Secure checkout by Square · choose how many spots at checkout", "m.paywith": "Pay with", "m.alsoEb": "Also on {link}, with Eventbrite's service fee added.",
      "m.reserveFor": "Reserve my spot · {p}",
      "m.soon": "Booking opens soon. Join the list and you'll hear first, before it's announced publicly.",
      "m.soldout": "This one is sold out. Join the waitlist and we'll reach out if a spot opens up.",
      "m.addcal": "Add to calendar", "m.share": "Share", "m.close": "Close",
      "policy.cancel": "Cancellation: no refunds. You can transfer your ticket to a friend, or get half of your ticket's value toward a future event of your choice. Exceptions may apply. For more info, email or DM us!",
      "policy.waiver": "Waiver: movement sessions involve physical activity. By booking, you confirm you're able to participate, will tell the instructor about any injury or pregnancy, and take part at your own risk.",
      "toast.copied": "Link copied", "toast.agree": "Please accept the policy first",
      "toast.preview": "Preview only: this works once the site is live on its own address.",
      "demo.checkout": "This is an example event. Paste a Stripe Payment Link into events.js to take real bookings.",
      "thanks.title": "You're in!",
      "thanks.body": "Your receipt is on its way to your inbox. We'll email you the exact venue and what to bring before the event. See you there 💗",
      "thanks.cta": "Follow along on Instagram",
      "act.pilates": "Pilates", "act.dance": "Dance", "act.spin": "Spin", "act.globe": "Snow globes",
      "act.bouquet": "Bouquets", "act.candle": "Candles", "act.bento": "Bento cakes",
      "promise.1t": "Professional instructors", "promise.1p": "Every session is led by a certified instructor in that discipline.",
      "promise.2t": "A new venue every time", "promise.2p": "Studios, cafés, lofts and parks across Montréal. Discover the city with us.",
      "promise.3t": "Everything included", "promise.3p": "Materials, snacks, drinks and a goodie bag. Just bring yourself.",
      "promise.4t": "All levels welcome", "promise.4p": "First time trying something new? Perfect. Every workout can be adapted to your level and your body.",
      "faq.eyebrow": "Good to know", "faq.title": "Questions, answered",
      "faq": [
        ["What's included in my ticket?", "The workout, every material for the creative activity, snacks, drinks and a goodie bag. Whatever you make goes home with you. Each event page lists exactly what's included."],
        ["Where do events happen?", "Somewhere new every time: studios, cafés, lofts and parks around Montréal. The venue is on the event page, or emailed to ticket holders before the event when it's a surprise."],
        ["I'm a total beginner. Can I come?", "Yes! Our instructors offer modifications for every level. Let us know about injuries or pregnancy when you book, and tell your instructor when you arrive."],
        ["What should I bring?", "Comfy clothes you can move in and a water bottle. All materials are provided. If there's anything to bring, the event page will say."],
        ["Can I come alone?", "Of course! The whole point is meeting new people. We start every gathering with a quick icebreaker so nobody stays a stranger for long."],
        ["What's the cancellation policy?", "No refunds. You can transfer your ticket to a friend, or get half of your ticket's value toward a future event of your choice. Exceptions may apply. For more info, email or DM us!"],
        ["Can I book for friends or give a spot as a gift?", "Yes. Choose how many spots you want at checkout. For gifts, send us a message and we'll help."],
        ["Are events in English or French?", "Both. Everyone is welcome, and our hosts are happy to switch languages."]
      ],
      "idea.eyebrow": "Idea box", "idea.title": "What should our next gathering be?",
      "idea.p": "A sport you'd love to try, a creative activity, a venue we should know about… We plan our gatherings around what most of you like.",
      "idea.label": "Your idea", "idea.ph": "I'd love a dance class followed by…", "idea.name": "Name (optional)", "idea.send": "Send my idea",
      "contact.eyebrow": "Say hi", "contact.title": "Join the list, host us, or teach with us",
      "contact.p": "Get first dibs on new dates (spots are limited), or tell us about your venue, studio or craft. We're always looking for partners in Montréal.",
      "contact.venues": "Venues: studios, cafés, lofts, rooftops",
      "contact.instr": "Instructors: the sport changes each time, but it'll mostly be Pilates. Teach a sport you think people would love? Contact us!",
      "contact.makers": "Makers: we run most of the creative activities ourselves, but we're open to ideas. Want to help out or join the team? Get in touch!",
      "form.name": "Name", "form.email": "Email", "form.type": "I'm interested in…",
      "form.t1": "Getting first dibs on events", "form.t2": "Hosting an event at my venue",
      "form.t3": "Teaching a class or workshop", "form.t4": "A brand partnership or sponsorship", "form.t5": "Volunteering / helping out",
      "form.msg": "Message (optional)", "form.consent": "Yes, email me new event dates and announcements. I can unsubscribe anytime.",
      "form.send": "Send", "form.ok": "Thank you! We'll be in touch 💗",
      "form.mail": "Your email app is opening with your message. Just press send 💌",
      "form.fail": "That didn't go through. Please DM us on Instagram instead.",
      "mail.contact": "Message from the website", "mail.idea": "Idea for a future gathering",
      "mail.name": "Name", "mail.email": "Email", "mail.type": "Interested in", "mail.msg": "Message", "mail.consent": "OK to email me event dates", "mail.yes": "Yes", "mail.no": "No",
      "footer.tag": "Make ordinary days feel extraordinary.", "footer.rights": "All rights reserved.", "footer.powered": "Powered by Mobicom technology"
    },
    fr: {
      "nav.skip": "Aller au contenu", "nav.events": "Événements", "nav.how": "Qui on est",
      "nav.faq": "FAQ", "nav.ideas": "Idées", "nav.contact": "Contact", "nav.book": "Réserver",
      "title.home": "Bloom N Elevate · Club bien-être et créatif à Montréal", "title.about": "Qui on est · Bloom N Elevate", "title.events": "Événements · Bloom N Elevate",
      "title.vision": "Ton tableau de vision 2027 · Bloom N Elevate",
      "presents": "Bloom N Elevate présente", "m.tickets": "Billets",
      "tier.now": "En ce moment", "tier.ended": "Terminé", "tier.later": "Ensuite", "tier.from": "Dès le {d}", "tier.until": "Jusqu'au {d}", "price.then": "ensuite {p}",
      "vb.eyebrow": "Bloom N Elevate · Préférences pour ton tableau de vision", "vb.title": "Ta vision 2027 ♡",
      "vb.lead": "On aimerait que ton tableau de vision te ressemble !",
      "vb.sub": "Pour notre rencontre Pilates, tableaux de vision et chocolat chaud. Ce formulaire est complètement facultatif : on aura plein d'inspiration et de matériel, alors aucune pression.",
      "vb.name": "Ton nom", "vb.email": "Courriel (celui utilisé pour réserver)",
      "vb.q1": "Sur quoi aimerais-tu te concentrer en 2027 ?", "vb.q1h": "Choisis-en autant que tu veux.",
      "vb.focus": ["Croissance personnelle et amour de soi", "Forme physique et bien-être", "École et études", "Carrière et finances", "Foi et spiritualité", "Voyages et expériences", "Amitiés et relations", "Confiance et état d'esprit", "Style de vie et nouveaux passe-temps"],
      "vb.other": "Autre", "vb.otherPh": "Précise",
      "vb.q2": "Y a-t-il des objectifs, des rêves ou des intentions précises que tu aimerais voir sur ton tableau ?",
      "vb.q2ph": "Par exemple : être plus constante au gym, voyager dans un nouvel endroit, améliorer mes notes…",
      "vb.q3": "Quel style aimerais-tu pour ton tableau de vision ?", "vb.q3h": "Choisis-en un ou plusieurs.",
      "vb.looks": ["Neutre et minimaliste", "Féminin et doux", "Coloré et créatif", "Luxe et style de vie"],
      "vb.q4": "Veux-tu ajouter des images d'inspiration ?", "vb.q4h": "Facultatif · ajoutes-en autant que tu veux (jusqu'à 10), comme des captures d'écran Pinterest ou des photos de ta galerie. Tu peux en choisir plusieurs à la fois.",
      "vb.add": "Ajouter des images", "vb.remove": "Retirer cette image", "vb.max": "Tu peux ajouter jusqu'à 10 images.",
      "vb.q5": "Autre chose que tu aimerais nous dire ?", "vb.q5ph": "Autre chose que tu aimerais voir sur ton tableau…",
      "vb.send": "Envoyer mes préférences", "vb.sending": "Envoi en cours…",
      "vb.big": "Ces images sont trop lourdes pour être envoyées ensemble. Retire-en une ou deux.",
      "vb.private": "Tes réponses et tes images sont envoyées par courriel à l'équipe Bloom N Elevate, seulement pour préparer ton tableau.",
      "vb.thanks": "Merci ! ♡", "vb.thanksp": "On a bien reçu tes préférences. On a hâte de voir ton tableau prendre vie. À très bientôt à la rencontre !",
      "vb.back": "Retour aux événements",
      "hero.eyebrow": "Mouvement · Bien-être · Créativité · Montréal",
      "hero.title1": "Plus qu'un", "hero.title2": "club bien-être.", "hero.script": "Bouger. Connecter. S'élever.",
      "hero.cta1": "Voir les événements", "hero.cta2": "Qui on est",
      "strip": ["Pilates", "Danse", "Spinning", "Boules à neige", "Gâteaux bento", "Bouquets", "Sacs-cadeaux", "Nouvelles amitiés", "Et bien plus"],
      "how.eyebrow": "Qui on est", "how.title": "Étire ton corps, ouvre ton esprit",
      "about.p": "Notre mission : t'aider à prendre soin non seulement de ton corps, mais aussi de ton esprit. Tu mérites de t'évader de tes soucis toutes les deux ou trois semaines, et tu repartiras heureuse, c'est garanti.",
      "how.1t": "Bouger", "how.1p": "Une activité physique différente chaque fois : Pilates, danse, spinning et bien plus, pour prendre soin de ton corps tout en t'amusant.",
      "how.2t": "Créer", "how.2p": "Après chaque entraînement, on se détend et on socialise autour d'une activité créative : boules à neige, décoration de gâteaux bento, confection de bouquets et bien plus, choisie selon ce que la majorité d'entre vous préfère.",
      "how.3t": "Connecter", "how.3p": "Une salle remplie de nouvelles amies, de belles conversations et l'effet « glow » d'après l'entraînement. C'est la partie pour laquelle tout le monde reste.",
      "more": "Voir la suite",
      "events.eyebrow": "Nos rencontres", "events.title": "Événements à venir et passés",
      "events.sub": "Les places sont limitées à chaque lieu. Réserve à l'avance pour garantir la tienne.",
      "tab.all": "Tout", "tab.upcoming": "À venir", "tab.calendar": "Calendrier", "tab.past": "Passés",
      "sample": "Exemple", "date.tba": "Date dévoilée bientôt", "date.soon": "Bientôt", "price.tba": "Prix à venir",
      "venue.soon": "Lieu dévoilé bientôt", "venue.note": "L'adresse exacte est envoyée aux personnes inscrites avant l'événement.",
      "instructor.default": "Personne instructrice professionnelle", "instructor.note": "Annoncée sur Instagram avant l'événement.",
      "spots.soldout": "Complet", "spots.soon": "Réservations bientôt ouvertes", "spots.low": "Plus que {n} places",
      "spots.open": "{n} places restantes", "spots.booking": "Réservations ouvertes", "spots.ended": "Cet événement est terminé",
      "btn.reserve": "Réserver", "btn.details": "Détails", "btn.waitlist": "Liste d'attente", "btn.recap": "Voir le récap",
      "btn.follow": "Suivre sur Instagram", "btn.notify": "Être avisée en premier",
      "empty.upcoming": "Aucune date annoncée pour l'instant. Les nouvelles dates sont annoncées d'abord sur Instagram.",
      "empty.past": "Notre histoire ne fait que commencer. Les photos et récaps de chaque rencontre vivront ici.",
      "cal.prev": "Mois précédent", "cal.next": "Mois suivant", "cal.none": "Aucun événement daté ce mois-ci.",
      "cal.tba": "Date à confirmer", "cal.month": "Ce mois-ci",
      "next.label": "Prochaine rencontre", "next.none": "Nouvelles dates bientôt",
      "next.tba": "La date et le lieu sont annoncés d'abord sur Instagram. Active les notifications.",
      "cd.days": "jours", "cd.hrs": "h", "cd.min": "min",
      "m.when": "Quand", "m.where": "Où", "m.who": "Instructeur·rice", "m.price": "Prix",
      "m.included": "Ce qui est inclus", "m.recap": "Récap", "m.photos": "Photos", "m.gallery_empty": "Photos à venir.",
      "m.agree": "J'accepte la politique d'annulation et la décharge de responsabilité.", "m.policy": "Lire la politique",
      "m.secure": "Paiement sécurisé par Square · choisis le nombre de places au paiement", "m.paywith": "Paie avec", "m.alsoEb": "Aussi sur {link}, avec les frais de service d'Eventbrite en plus.",
      "m.reserveFor": "Réserver ma place · {p}",
      "m.soon": "Les réservations ouvrent bientôt. Inscris-toi à la liste pour l'apprendre en premier, avant l'annonce publique.",
      "m.soldout": "Cet événement est complet. Inscris-toi à la liste d'attente et on te contactera si une place se libère.",
      "m.addcal": "Ajouter au calendrier", "m.share": "Partager", "m.close": "Fermer",
      "policy.cancel": "Annulation : aucun remboursement. Tu peux transférer ton billet à une amie, ou obtenir la moitié de sa valeur pour un prochain événement de ton choix. Des exceptions peuvent s'appliquer. Pour plus d'infos, écris-nous par courriel ou en DM !",
      "policy.waiver": "Décharge : les séances comportent de l'activité physique. En réservant, tu confirmes être apte à participer, tu informeras l'instructeur·rice de toute blessure ou grossesse, et tu participes à tes propres risques.",
      "toast.copied": "Lien copié", "toast.agree": "Merci d'accepter la politique d'abord",
      "toast.preview": "Aperçu seulement : ceci fonctionnera une fois le site en ligne à sa propre adresse.",
      "demo.checkout": "Ceci est un exemple. Colle un lien de paiement Stripe dans events.js pour prendre de vraies réservations.",
      "thanks.title": "C'est confirmé !",
      "thanks.body": "Ton reçu est en route vers ta boîte courriel. On t'enverra l'adresse exacte et quoi apporter avant l'événement. À très bientôt 💗",
      "thanks.cta": "Suivre sur Instagram",
      "act.pilates": "Pilates", "act.dance": "Danse", "act.spin": "Spinning", "act.globe": "Boules à neige",
      "act.bouquet": "Bouquets", "act.candle": "Bougies", "act.bento": "Gâteaux bento",
      "promise.1t": "Des pros qualifiés", "promise.1p": "Chaque séance est animée par une personne certifiée dans sa discipline.",
      "promise.2t": "Un nouveau lieu chaque fois", "promise.2p": "Studios, cafés, lofts et parcs partout à Montréal. Découvre la ville avec nous.",
      "promise.3t": "Tout est inclus", "promise.3p": "Le matériel, les collations, les boissons et un sac-cadeau. Tu n'as qu'à venir.",
      "promise.4t": "Tous niveaux", "promise.4p": "Première fois que tu essaies quelque chose de nouveau ? Parfait. Chaque entraînement s'adapte à ton niveau et à ton corps.",
      "faq.eyebrow": "Bon à savoir", "faq.title": "Tes questions, nos réponses",
      "faq": [
        ["Qu'est-ce qui est inclus dans mon billet ?", "L'entraînement, tout le matériel de l'activité créative, les collations, les boissons et un sac-cadeau. Ta création repart avec toi. Chaque page d'événement détaille ce qui est inclus."],
        ["Où ont lieu les événements ?", "Dans un nouvel endroit chaque fois : studios, cafés, lofts et parcs de Montréal. Le lieu est indiqué sur la page de l'événement, ou envoyé par courriel aux personnes inscrites quand c'est une surprise."],
        ["Je suis débutante. Est-ce que je peux venir ?", "Oui ! Nos instructeur·rice·s proposent des variantes pour tous les niveaux. Indique-nous toute blessure ou grossesse en réservant, et parles-en à ton instructeur·rice à ton arrivée."],
        ["Qu'est-ce que j'apporte ?", "Des vêtements confortables et une bouteille d'eau. Tout le matériel est fourni. S'il y a quelque chose à apporter, la page de l'événement l'indiquera."],
        ["Est-ce que je peux venir seule ?", "Bien sûr ! Le but est justement de rencontrer du monde. Chaque rencontre commence par un petit brise-glace pour que personne ne reste une inconnue longtemps."],
        ["Quelle est la politique d'annulation ?", "Aucun remboursement. Tu peux transférer ton billet à une amie, ou obtenir la moitié de sa valeur pour un prochain événement de ton choix. Des exceptions peuvent s'appliquer. Pour plus d'infos, écris-nous par courriel ou en DM !"],
        ["Puis-je réserver pour des amies ou offrir une place ?", "Oui. Choisis le nombre de places au paiement. Pour un cadeau, écris-nous et on t'aidera."],
        ["Les événements sont-ils en anglais ou en français ?", "Les deux. Tout le monde est bienvenu, et nos hôtes passent volontiers d'une langue à l'autre."]
      ],
      "idea.eyebrow": "Boîte à idées", "idea.title": "Quelle devrait être notre prochaine rencontre ?",
      "idea.p": "Un sport que tu aimerais essayer, une activité créative, un lieu qu'on devrait découvrir… On planifie nos rencontres selon ce que la majorité d'entre vous aime.",
      "idea.label": "Ton idée", "idea.ph": "J'adorerais un cours de danse suivi de…", "idea.name": "Nom (facultatif)", "idea.send": "Envoyer mon idée",
      "contact.eyebrow": "Écris-nous", "contact.title": "Rejoins la liste, accueille-nous ou enseigne avec nous",
      "contact.p": "Sois parmi les premières avisées des nouvelles dates (les places sont limitées), ou parle-nous de ton lieu, de ton studio ou de ton savoir-faire. On cherche toujours des partenaires à Montréal.",
      "contact.venues": "Lieux : studios, cafés, lofts, terrasses",
      "contact.instr": "Instructrices et instructeurs : le sport change chaque fois, mais ce sera surtout du Pilates. Tu enseignes un sport qui plairait à notre communauté ? Écris-nous !",
      "contact.makers": "Créatrices et créateurs : on anime nous-mêmes la plupart des activités créatives, mais on est ouvertes aux idées. Envie de donner un coup de main ou de rejoindre l'équipe ? Écris-nous !",
      "form.name": "Nom", "form.email": "Courriel", "form.type": "Je suis intéressée par…",
      "form.t1": "Être avisée en premier des événements", "form.t2": "Accueillir un événement dans mon lieu",
      "form.t3": "Animer un cours ou un atelier", "form.t4": "Un partenariat ou une commandite", "form.t5": "Faire du bénévolat / donner un coup de main",
      "form.msg": "Message (facultatif)", "form.consent": "Oui, envoyez-moi les nouvelles dates et annonces par courriel. Je peux me désabonner en tout temps.",
      "form.send": "Envoyer", "form.ok": "Merci ! On te revient très vite 💗",
      "form.mail": "Ton application courriel s'ouvre avec ton message. Tu n'as qu'à l'envoyer 💌",
      "form.fail": "L'envoi n'a pas fonctionné. Écris-nous plutôt sur Instagram.",
      "mail.contact": "Message du site Web", "mail.idea": "Idée pour une prochaine rencontre",
      "mail.name": "Nom", "mail.email": "Courriel", "mail.type": "Intéressée par", "mail.msg": "Message", "mail.consent": "J'accepte de recevoir les dates par courriel", "mail.yes": "Oui", "mail.no": "Non",
      "footer.tag": "Rends tes journées ordinaires extraordinaires.", "footer.rights": "Tous droits réservés.", "footer.powered": "Propulsé par la technologie Mobicom"
    }
  };

  /* ----------------------------------------------------------------- icons */
  const P = {
    bow: '<svg class="bow-svg" viewBox="16 15 168 114"><path fill-rule="evenodd" d="M99 47C84 28 52 11 31 17C14 22 13 44 33 52C52 60 79 59 99 57Z M89 49.5C75 35.5 53 25 39.5 28.5C29 31.5 29 42.5 40.5 46.5C55 51.5 73 52.5 89 52.5Z"/><path d="M96 58C91 77 81 98 64 120L76.5 116L81.5 129C94 108 102 85 105 60Z"/><g transform="translate(200 0) scale(-1 1)"><path fill-rule="evenodd" d="M99 47C84 28 52 11 31 17C14 22 13 44 33 52C52 60 79 59 99 57Z M89 49.5C75 35.5 53 25 39.5 28.5C29 31.5 29 42.5 40.5 46.5C55 51.5 73 52.5 89 52.5Z"/><path d="M96 58C91 77 81 98 64 120L76.5 116L81.5 129C94 108 102 85 105 60Z"/></g><path d="M90.5 43.5C94.5 39.5 105.5 39.5 109.5 43.5C112.5 47.5 112.5 56.5 109.5 60.5C105.5 64.5 94.5 64.5 90.5 60.5C87.5 56.5 87.5 47.5 90.5 43.5Z"/></svg>',
    pilates: '<svg viewBox="0 0 24 24"><circle cx="17.5" cy="7" r="2"/><path d="M3 20h18"/><path d="M5 17.5h9l3-6"/><path d="M14 17.5l-2.5-4.5L6 10"/></svg>',
    run: '<svg viewBox="0 0 24 24"><circle cx="15" cy="4.5" r="2"/><path d="M8 21l3-6 3 2v4"/><path d="M11 15l1.5-6-3.5 1.5L7 13"/><path d="M12.5 9l2.5 3h3.5"/></svg>',
    bike: '<svg viewBox="0 0 24 24"><circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5L9 9h6l3.5 7.5"/><path d="M9 9l3 7.5h-6.5"/><path d="M14 6h3"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z"/></svg>',
    flower: '<svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="2"/><path d="M12 5c0-2 2-3 3-2s0 3-1 3.5M12 5c0-2-2-3-3-2s0 3 1 3.5M14 7.5c2 .5 2.5 2.5 1.5 3s-2.5 0-3.5-1.5M10 7.5c-2 .5-2.5 2.5-1.5 3s2.5 0 3.5-1.5"/><path d="M12 11v10"/><path d="M12 16c-2-2-5-2-6-1 2 2 4 2 6 1zM12 14c2-2 5-2 6-1-2 2-4 2-6 1z"/></svg>',
    globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="10" r="7"/><path d="M5.5 21h13l-1.6-4H7.1z"/><path d="M12 7v5M9.8 8.3l4.4 2.4M14.2 8.3l-4.4 2.4"/></svg>',
    candle: '<svg viewBox="0 0 24 24"><rect x="7.5" y="10" width="9" height="11" rx="2"/><path d="M12 10V8"/><path d="M12 2.5c1.6 2 2 3.2 0 5.2-2-2-1.6-3.2 0-5.2z"/><path d="M7.5 14h9"/></svg>',
    cake: '<svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="9" rx="2.5"/><path d="M4 15c1.5 1.2 3 1.2 4 0s3-1.2 4 0 3 1.2 4 0 2.5-1.2 4 0"/><path d="M12 11V8"/><path d="M12 4c.9 1.1.9 2.2 0 3.2-.9-1-.9-2.1 0-3.2z"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6"/><path d="M17.5 4.5l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5z"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>',
    gift: '<svg viewBox="0 0 24 24"><rect x="4" y="9" width="16" height="4" rx="1"/><path d="M5.5 13v7h13v-7M12 9v11"/><path d="M12 9c-1.5-3-5-4-5.5-2S9 9 12 9zM12 9c1.5-3 5-4 5.5-2S15 9 12 9z"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    cal: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    ticket: '<svg viewBox="0 0 24 24"><path d="M3.5 8.5V6h17v2.5a2.5 2.5 0 0 0 0 5V16h-17v-2.5a2.5 2.5 0 0 0 0-5z" transform="translate(0 1)"/><path d="M14 7v12" stroke-dasharray="2 2"/></svg>',
    share: '<svg viewBox="0 0 24 24"><path d="M12 15V3.5M7.5 8L12 3.5 16.5 8"/><path d="M5 12.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-6.5"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    instagram: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24"><path d="M14 3.5v11.2a3.8 3.8 0 1 1-3.3-3.8"/><path d="M14 3.5c.5 2.8 2.4 4.5 5 4.7"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="M4 7l8 6 8-6"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    chevL: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    chevR: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
    chevD: '<svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7"/></svg>'
  };
  const icon = (n) => `<span class="ic ic-${n}" aria-hidden="true">${P[n] || ""}</span>`;

  /* --------------------------------------------------------------- helpers */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // storage and URL rewriting can be blocked (private browsing, embedded previews): never let that break the page
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* not saved */ } },
  };
  const setUrl = (u) => { try { history.replaceState(null, "", u); } catch { /* URL left as is */ } };
  // shown inside another page (e.g. a preview link): downloads, sharing and the form only work on the real site
  const PREVIEW = (() => { try { return window.self !== window.top; } catch { return true; } })();
  // the contact form is handled by Netlify, so it can't send from a test address such as *.github.io
  const FORM_LIVE = !PREVIEW && !/\.github\.io$/i.test(location.hostname);
  let lang = store.get("bne-lang") || ((navigator.language || "").toLowerCase().startsWith("fr") ? "fr" : "en");
  let view = "all", calMonth = null, countdownTimer = null, openId = null;

  // French typography: keep the space before : ; ! ? from breaking onto a new line
  const nb = (s) => (lang === "fr" && typeof s === "string" ? s.replace(/ ([:;!?])/g, " $1") : s);
  const nbAll = (v) => (Array.isArray(v) ? v.map(nbAll) : nb(v));
  const t = (k) => nbAll(I18N[lang] && I18N[lang][k] != null ? I18N[lang][k] : I18N.en[k] != null ? I18N.en[k] : k);
  const L = (v) => nbAll(v == null ? "" : typeof v === "string" || Array.isArray(v) ? v : v[lang] != null ? v[lang] : v.en || "");
  const locale = () => (lang === "fr" ? "fr-CA" : "en-CA");
  const fmt = (opts, d) => new Intl.DateTimeFormat(locale(), opts).format(d);

  function when(e, which) {
    if (!e.date) return null;
    const [y, m, d] = e.date.split("-").map(Number);
    const time = which === "end" ? e.end || "23:59" : e.start || "00:00";
    const [hh, mm] = time.split(":").map(Number);
    return new Date(y, m - 1, d, hh, mm);
  }
  const isPast = (e) => { const end = when(e, "end"); return !!end && end < new Date(); };
  const fmtDate = (e) => (e.date ? fmt({ weekday: "long", month: "long", day: "numeric", year: "numeric" }, when(e)) : t("date.tba"));
  function fmtTime(e) {
    if (!e.start) return "";
    const f = (s) => { const [h, m] = s.split(":").map(Number); return fmt({ hour: "numeric", minute: "2-digit" }, new Date(2000, 0, 1, h, m)); };
    return e.end ? `${f(e.start)} – ${f(e.end)}` : f(e.start);
  }
  // price stages (early bird, second stage, final): priceTiers + priceStage in events.js
  const tiers = (e) => (Array.isArray(e.priceTiers) && e.priceTiers.length ? e.priceTiers : null);
  // Today's date in Montréal, as "YYYY-MM-DD"
  const todayMtl = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    return `${p.year}-${p.month}-${p.day}`;
  };
  // The stage on sale now: by the tiers' "from" dates when they have them, otherwise by priceStage
  const stage = (e) => {
    const list = tiers(e);
    if (list.some((x) => x.from)) {
      const d = todayMtl();
      let s = 0;
      list.forEach((x, i) => { if (!x.from || x.from <= d) s = i; });
      return s;
    }
    return Math.min(Math.max(Number(e.priceStage) || 0, 0), list.length - 1);
  };
  // "2027-01-01" -> "Jan 1" / "1er janv."; dayBefore gives the day before (the last day of the previous price)
  const tierDay = (iso, dayBefore) => {
    const dt = new Date(iso + "T12:00:00Z");
    if (dayBefore) dt.setUTCDate(dt.getUTCDate() - 1);
    if (lang === "fr") {
      const day = dt.getUTCDate();
      return `${day === 1 ? "1er" : day} ${new Intl.DateTimeFormat("fr-CA", { month: "short", timeZone: "UTC" }).format(dt)}`;
    }
    return new Intl.DateTimeFormat("en-CA", { month: "short", day: "numeric", timeZone: "UTC" }).format(dt);
  };
  const tierNow = (e) => (tiers(e) ? tiers(e)[stage(e)] : null);
  const money = (n, e) => new Intl.NumberFormat(locale(), { style: "currency", currency: e.currency || "CAD", minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(n);
  function fmtPrice(e) {
    const price = tierNow(e) ? tierNow(e).price : e.price;
    if (price == null) return t("price.tba");
    return money(price, e);
  }
  // "Early bird · $55 (then $60 · $65)"
  function priceSummary(e) {
    const now = tierNow(e);
    if (!now) return fmtPrice(e);
    const later = tiers(e).slice(stage(e) + 1).map((x) => money(x.price, e)).join(" · ");
    return `${L(now.label)} · ${fmtPrice(e)}${later ? ` (${t("price.then").replace("{p}", later)})` : ""}`;
  }
  function tierState(e, x, i, st) {
    if (i < st) return t("tier.ended");
    const next = tiers(e)[i + 1];
    if (i === st) return next && next.from ? t("tier.until").replace("{d}", tierDay(next.from, true)) : t("tier.now");
    return x.from ? t("tier.from").replace("{d}", tierDay(x.from)) : t("tier.later");
  }
  function tiersHtml(e) {
    if (!tiers(e)) return "";
    const st = stage(e);
    return `<h4>${esc(t("m.tickets"))}</h4><ul class="tiers">${tiers(e).map((x, i) =>
      `<li class="${i < st ? "is-ended" : i === st ? "is-now" : "is-later"}"><span class="tier-name">${esc(L(x.label))}</span><span class="tier-price">${esc(money(x.price, e))}</span><span class="tier-state">${esc(tierState(e, x, i, st))}</span></li>`).join("")}</ul>`;
  }
  // included items written "Title — details": the title shows in bold
  const inclParts = (s) => { const i = String(s).indexOf(" — "); return i < 0 ? [String(s), ""] : [s.slice(0, i), s.slice(i + 3)]; };
  const inclHtml = (s) => { const [a, b] = inclParts(s); return b ? `<strong>${esc(a)}</strong> ${esc(b)}` : esc(a); };
  function upcomingList() {
    return ALL.filter((e) => !isPast(e)).sort((a, b) => {
      const da = when(a), db = when(b);
      if (!da && !db) return 0;
      if (!da) return -1;
      if (!db) return 1;
      return da - db;
    });
  }
  const pastList = () => ALL.filter(isPast).sort((a, b) => when(b) - when(a));

  // the payment link for the price on sale now (bookingOpen: false keeps bookings closed)
  const bookUrl = (e) => (e.bookingOpen === false ? "" : (tierNow(e) && tierNow(e).bookingUrl) || e.bookingUrl || "");

  function availability(e) {
    if (isPast(e)) return { key: "ended", label: t("spots.ended") };
    if (e.soldOut || e.spotsLeft === 0) return { key: "soldout", label: t("spots.soldout") };
    if (!bookUrl(e)) return { key: "soon", label: t("spots.soon") };
    if (e.spotsLeft != null && e.spotsLeft <= 5) return { key: "low", label: t("spots.low").replace("{n}", e.spotsLeft) };
    if (e.spotsLeft != null) return { key: "open", label: t("spots.open").replace("{n}", e.spotsLeft) };
    return { key: "open", label: t("spots.booking") };
  }
  const venueName = (e) => (e.venue && e.venue.name ? e.venue.name : t("venue.soon"));
  const venueLine = (e) => venueName(e) + (e.venue && e.venue.area ? ` · ${e.venue.area}` : "");

  const toastEl = $("#toast");
  function toast(msg) {
    // an open <dialog> sits above the whole page, so show the toast inside it
    const el = toastEl;
    const host = dlg().open ? dlg() : document.body;
    if (el.parentNode !== host) host.appendChild(el);
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 4200);
  }

  /* --------------------------------------------------------- static text */
  function applyText() {
    document.documentElement.lang = lang === "fr" ? "fr-CA" : "en";
    $$("[data-i18n]").forEach((el) => { const v = t(el.dataset.i18n); if (typeof v === "string") el.textContent = v; });
    $$("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    $$("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    const lt = $("#langToggle");
    lt.textContent = lang === "fr" ? "EN" : "FR";
    lt.setAttribute("aria-label", lang === "fr" ? "English" : "Français");
    document.title = t("title." + PAGE);
    const strip = $("#strip");
    if (strip) { const row = t("strip").map((s) => `<span>${esc(s)}</span><i>✿</i>`).join(""); strip.innerHTML = row + row; }
    const faq = $("#faqList");
    if (faq) faq.innerHTML = t("faq").map(([q, a], i) =>
      `<details class="faq-item"${i === 0 ? " open" : ""}><summary><span>${esc(q)}</span><b aria-hidden="true"></b></summary><p>${esc(a)}</p></details>`).join("");
  }

  function hydrateIcons(root = document) {
    $$("i[data-icon]", root).forEach((el) => { if (!el.dataset.done) { el.innerHTML = P[el.dataset.icon] || ""; el.classList.add("ic"); el.dataset.done = "1"; } });
  }

  /* --------------------------------------------------------- next event */
  function renderNext() {
    const ups = upcomingList();
    const e = ups.find((x) => !x.sample) || ups[0];
    const el = $("#nextEvent");
    clearInterval(countdownTimer);
    if (!el) return;
    if (!e) {
      el.innerHTML = `<p class="nc-label">${esc(t("next.label"))}</p><h3 class="nc-title">${esc(t("next.none"))}</h3>
        <a class="btn btn-block" href="${esc(SITE.instagram)}" target="_blank" rel="noopener">${esc(t("btn.follow"))}</a>`;
      return;
    }
    const a = availability(e);
    const cta = a.key === "soldout" ? t("btn.waitlist") : a.key === "soon" ? t("btn.notify") : t("btn.reserve") + " · " + fmtPrice(e);
    el.className = `next-card theme-${e.theme || "blush"}`;
    el.innerHTML = `
      ${e.image ? `<img class="nc-cover" src="${esc(e.image)}" alt="" width="1200" height="720">` : ""}
      <p class="nc-label">${icon("sparkle")}${esc(t("next.label"))}${e.sample ? ` <span class="tag tag-sample">${esc(t("sample"))}</span>` : ""}</p>
      <h3 class="nc-title" id="promoTitle">${esc(L(e.title))}</h3>
      <p class="nc-tagline script">${esc(L(e.tagline))}</p>
      <p class="nc-date">${icon("cal")}<span>${esc(fmtDate(e))}${e.start ? " · " + esc(fmtTime(e)) : ""}</span></p>
      <p class="nc-date">${icon("pin")}<span>${esc(venueLine(e))}</span></p>
      ${tiers(e) ? `<p class="nc-date">${icon("ticket")}<span>${esc(priceSummary(e))}</span></p>` : ""}
      ${e.date ? `<div class="countdown" id="countdown"></div>` : `<p class="nc-soon">${esc(t("next.tba"))}</p>`}
      <ul class="nc-incl">${L(e.included).slice(0, 6).map((i) => `<li>${icon("check")}<span>${esc(inclParts(i)[0])}</span></li>`).join("")}</ul>
      <button class="btn btn-block" type="button" data-open="${esc(e.id)}">${esc(cta)}</button>`;
    if (e.date) {
      const tick = () => {
        const cd = $("#countdown");
        if (!cd) return;
        let ms = Math.max(0, when(e) - new Date());
        const d = Math.floor(ms / 864e5); ms -= d * 864e5;
        const h = Math.floor(ms / 36e5); ms -= h * 36e5;
        const m = Math.floor(ms / 6e4);
        cd.innerHTML = [[d, "cd.days"], [h, "cd.hrs"], [m, "cd.min"]].map(([n, k]) => `<div><b>${n}</b><span>${esc(t(k))}</span></div>`).join("");
      };
      tick();
      countdownTimer = setInterval(tick, 30000);
    }
  }

  /* ------------------------------------------------------------- events */
  function dateBadge(e) {
    const d = when(e);
    if (!d) return `<div class="date-badge tba"><span class="db-m">${esc(t("date.soon"))}</span><span class="db-d">${icon("sparkle")}</span></div>`;
    const clean = (s) => s.replace(/\./g, "");
    return `<div class="date-badge"><span class="db-m">${esc(clean(fmt({ month: "short" }, d)))}</span><span class="db-d">${d.getDate()}</span><span class="db-w">${esc(clean(fmt({ weekday: "short" }, d)))}</span></div>`;
  }
  const tagsHtml = (e) => (e.sample ? `<span class="tag tag-sample">${esc(t("sample"))}</span>` : "");

  function card(e) {
    const past = isPast(e), a = availability(e);
    const pct = e.capacity && e.spotsLeft != null ? Math.round((100 * (e.capacity - e.spotsLeft)) / e.capacity) : null;
    const btn = past ? t("btn.recap") : a.key === "soldout" ? t("btn.waitlist") : a.key === "soon" ? t("btn.details") : t("btn.reserve");
    const thumbs = past && e.gallery && e.gallery.length
      ? `<div class="ec-thumbs">${e.gallery.slice(0, 3).map((src) => `<img src="${esc(src)}" alt="" loading="lazy">`).join("")}</div>` : "";
    return `<article class="event-card theme-${esc(e.theme || "blush")}${past ? " is-past" : ""}">
      ${e.image ? `<img class="ec-cover" src="${esc(e.image)}" alt="" width="1200" height="720" loading="lazy">` : ""}
      <div class="ec-top">${dateBadge(e)}<div class="ec-tags">${tagsHtml(e)}</div></div>
      ${e.presents ? `<p class="presents">${esc(t("presents"))}</p>` : ""}
      <h3 class="ec-title"><button type="button" class="ec-link" data-open="${esc(e.id)}">${esc(L(e.title))}</button></h3>
      <p class="ec-tagline">${esc(L(e.tagline))}</p>
      <ul class="ec-meta">
        <li>${icon("pilates")}<span>${esc(L(e.movement))}</span></li>
        <li>${icon("flower")}<span>${esc(L(e.creative))}</span></li>
        <li>${icon("pin")}<span>${esc(venueLine(e))}</span></li>
        ${e.start ? `<li>${icon("clock")}<span>${esc(fmtTime(e))}</span></li>` : ""}
      </ul>
      ${past ? (e.recap ? `<p class="ec-recap">“${esc(L(e.recap))}”</p>` : "") + thumbs
        : `<div class="spots">${pct != null ? `<div class="spots-bar"><span style="width:${pct}%"></span></div>` : ""}<span class="spots-label spots-${a.key}">${esc(a.label)}</span></div>`}
      <div class="ec-foot">
        ${past ? `<span class="ec-price muted">${esc(fmt({ month: "long", year: "numeric" }, when(e)))}</span>` : `<span class="ec-price">${esc(fmtPrice(e))}${tierNow(e) ? `<small>${esc(L(tierNow(e).label))}</small>` : ""}</span>`}
        <button class="btn btn-sm${past || a.key === "soon" ? " btn-ghost" : ""}" type="button" data-open="${esc(e.id)}">${esc(btn)}</button>
      </div>
    </article>`;
  }

  function rowItem(e) {
    const d = when(e);
    const date = d ? fmt({ weekday: "short", month: "short", day: "numeric" }, d) : t("date.soon");
    return `<button type="button" class="row-item theme-${esc(e.theme || "blush")}" data-open="${esc(e.id)}">
      <span class="ri-dot"></span><span class="ri-date">${esc(date)}</span><span class="ri-title">${esc(L(e.title))}</span>${icon("chevR")}</button>`;
  }

  function renderCalendar() {
    const list = ALL;
    if (!calMonth) {
      const nxt = upcomingList().find((e) => e.date);
      const base = nxt ? when(nxt) : new Date();
      calMonth = new Date(base.getFullYear(), base.getMonth(), 1);
    }
    const y = calMonth.getFullYear(), m = calMonth.getMonth();
    const startDow = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
    const dows = Array.from({ length: 7 }, (_, i) => fmt({ weekday: "short" }, new Date(2023, 0, 1 + i)).replace(/\./g, ""));
    const today = new Date();
    let cells = "";
    for (let i = 0; i < startDow; i++) cells += `<div class="cal-cell blank"></div>`;
    for (let d = 1; d <= days; d++) {
      const key = `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const evs = list.filter((e) => e.date === key);
      const isToday = today.getFullYear() === y && today.getMonth() === m && today.getDate() === d;
      cells += `<div class="cal-cell${evs.length ? " has" : ""}${isToday ? " today" : ""}"><span class="cal-d">${d}</span>${evs.map((e) =>
        `<button type="button" class="cal-pill theme-${esc(e.theme || "blush")}${isPast(e) ? " past" : ""}" data-open="${esc(e.id)}" title="${esc(L(e.title))}"><span>${esc(L(e.short) || L(e.title))}</span></button>`).join("")}</div>`;
    }
    const monthEvents = list.filter((e) => e.date && when(e).getFullYear() === y && when(e).getMonth() === m).sort((a, b) => when(a) - when(b));
    const tba = list.filter((e) => !e.date);
    return `<div class="cal">
      <div class="cal-head">
        <button type="button" class="icon-btn" data-cal="-1" aria-label="${esc(t("cal.prev"))}">${icon("chevL")}</button>
        <h3>${esc(fmt({ month: "long", year: "numeric" }, new Date(y, m, 1)))}</h3>
        <button type="button" class="icon-btn" data-cal="1" aria-label="${esc(t("cal.next"))}">${icon("chevR")}</button>
      </div>
      <div class="cal-grid">${dows.map((w) => `<div class="cal-dow">${esc(w)}</div>`).join("")}${cells}</div>
      <div class="cal-below">
        <div><h4>${esc(t("cal.month"))}</h4>${monthEvents.length ? monthEvents.map(rowItem).join("") : `<p class="muted">${esc(t("cal.none"))}</p>`}</div>
        ${tba.length ? `<div><h4>${esc(t("cal.tba"))}</h4>${tba.map(rowItem).join("")}</div>` : ""}
      </div>
    </div>`;
  }

  function renderEvents() {
    const host = $("#eventsView");
    if (!host) return;
    $$(".tabs [role=tab]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.view === view)));
    // the calendar view is kept for later: add a tab with data-view="calendar" in index.html to show it again
    if (view === "calendar") { host.innerHTML = renderCalendar(); return; }
    const list = view === "past" ? pastList() : view === "upcoming" ? upcomingList() : upcomingList().concat(pastList());
    host.innerHTML = list.length
      ? `<div class="event-grid">${list.map(card).join("")}</div>`
      : `<div class="empty">${icon(view === "past" ? "heart" : "sparkle")}<p>${esc(t(view === "past" ? "empty.past" : "empty.upcoming"))}</p>
         <a class="btn btn-ghost btn-sm" href="${esc(SITE.instagram)}" target="_blank" rel="noopener">${esc(t("btn.follow"))}</a></div>`;
  }

  /* -------------------------------------------------------------- modal */
  const dlg = () => $("#eventModal");

  function bookingBlock(e) {
    const a = availability(e);
    if (a.key === "soldout") {
      const href = SITE.waitlistUrl || `mailto:${SITE.email}?subject=${encodeURIComponent("Waitlist: " + L(e.title))}`;
      return `<div class="book book-muted"><p>${esc(t("m.soldout"))}</p><a class="btn btn-block" href="${esc(href)}" target="_blank" rel="noopener">${esc(t("btn.waitlist"))}</a></div>`;
    }
    if (a.key === "soon") {
      return `<div class="book book-muted"><p>${esc(t("m.soon"))}</p>
        <div class="book-row"><a class="btn" href="${PAGE === "home" ? "" : "./"}#contact" data-notify>${esc(t("btn.notify"))}</a>
        <a class="btn btn-ghost" href="${esc(SITE.instagram)}" target="_blank" rel="noopener">${icon("instagram")}${esc(t("btn.follow"))}</a></div></div>`;
    }
    return `<div class="book">
      <details class="policy"><summary>${esc(t("m.policy"))}</summary><p>${esc(t("policy.cancel"))}</p><p>${esc(t("policy.waiver"))}</p></details>
      <label class="check"><input type="checkbox" id="agree"><span>${esc(t("m.agree"))}</span></label>
      <button class="btn btn-block btn-lg" type="button" id="reserveBtn" data-book="${esc(e.id)}" aria-disabled="true">${esc(t("m.reserveFor").replace("{p}", fmtPrice(e)))}</button>
      <div class="paywith"><span class="paywith-label">${esc(t("m.paywith"))}</span><img class="pay-mark" src="assets/pay/apple-pay-mark.svg" alt="Apple Pay" width="50" height="32"><img class="pay-mark" src="assets/pay/google-pay-mark.svg" alt="Google Pay" width="60" height="32"><span class="pay-card"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/></svg>${esc(lang === "fr" ? "Carte" : "Card")}</span></div>
      <p class="book-note">${icon("ticket")}${esc(t("m.secure"))}</p>
      ${e.eventbriteUrl ? `<p class="book-alt">${esc(t("m.alsoEb")).replace("{link}", `<a href="${esc(e.eventbriteUrl)}" target="_blank" rel="noopener">Eventbrite</a>`)}</p>` : ""}
    </div>`;
  }

  // optional box in the event details (e.g. the vision board form)
  function noteHtml(n) {
    const paras = [].concat(L(n.text) || []).map((x) => `<p>${esc(x)}</p>`).join("");
    return `<div class="ev-note"><p class="ev-note-title">${esc(L(n.title))}</p>${paras}${n.url ? `<a class="btn btn-ghost" href="${esc(n.url)}">${icon("sparkle")}${esc(L(n.button))}</a>` : ""}</div>`;
  }

  function openEvent(id) {
    const e = ALL.find((x) => x.id === id);
    if (!e) return;
    const past = isPast(e), a = availability(e);
    const instr = e.instructor && e.instructor.name ? e.instructor.name : t("instructor.default");
    const instrNote = e.instructor && L(e.instructor.bio) ? L(e.instructor.bio) : t("instructor.note");
    const addr = e.venue && e.venue.address ? e.venue.address : t("venue.note");
    const map = e.venue && e.venue.mapUrl ? ` <a href="${esc(e.venue.mapUrl)}" target="_blank" rel="noopener">Map ↗</a>` : "";
    const gallery = past ? `<h4>${esc(t("m.photos"))}</h4>${e.gallery && e.gallery.length
      ? `<div class="gallery">${e.gallery.map((src) => `<img src="${esc(src)}" alt="" loading="lazy">`).join("")}</div>`
      : `<p class="muted">${esc(t("m.gallery_empty"))}</p>`}` : "";
    dlg().innerHTML = `
      <div class="modal-inner theme-${esc(e.theme || "blush")}">
        <button class="modal-close" type="button" data-close aria-label="${esc(t("m.close"))}">${icon("close")}</button>
        ${e.image ? `<img class="modal-cover" src="${esc(e.image)}" alt="" width="1200" height="720">` : ""}
        <header class="modal-hero">
          <div class="ec-tags">${tagsHtml(e)}</div>
          ${e.presents ? `<p class="presents">${esc(t("presents"))}</p>` : ""}
          <h3 id="modalTitle">${esc(L(e.title))}</h3>
          <p class="script">${esc(L(e.tagline))}</p>
        </header>
        <div class="modal-body">
          <ul class="facts">
            <li>${icon("cal")}<div><small>${esc(t("m.when"))}</small><strong>${esc(fmtDate(e))}</strong>${e.start ? `<span>${esc(fmtTime(e))}</span>` : ""}</div></li>
            <li>${icon("pin")}<div><small>${esc(t("m.where"))}</small><strong>${esc(venueLine(e))}</strong><span>${esc(addr)}${map}</span></div></li>
            <li>${icon("user")}<div><small>${esc(t("m.who"))}</small><strong>${esc(instr)}</strong><span>${esc(instrNote)}</span></div></li>
            <li>${icon("ticket")}<div><small>${esc(t("m.price"))}</small><strong>${esc(fmtPrice(e))}${tierNow(e) ? ` · ${esc(L(tierNow(e).label))}` : ""}</strong><span class="spots-${a.key}">${esc(a.label)}</span></div></li>
          </ul>
          ${past && e.recap ? `<h4>${esc(t("m.recap"))}</h4><p class="desc">${esc(L(e.recap))}</p>` : ""}
          <p class="desc">${esc(L(e.description))}</p>
          <h4>${esc(t("m.included"))}</h4>
          <ul class="included${L(e.included).some((i) => inclParts(i)[1]) ? " included-long" : ""}">${L(e.included).map((i) => `<li>${icon("check")}<span>${inclHtml(i)}</span></li>`).join("")}</ul>
          ${e.note && !past ? noteHtml(e.note) : ""}
          ${past ? "" : tiersHtml(e)}
          ${past ? gallery : bookingBlock(e)}
          <div class="modal-links">
            ${e.date && !past ? `<button type="button" class="link-btn" data-ics="${esc(e.id)}">${icon("cal")}${esc(t("m.addcal"))}</button>` : ""}
            <button type="button" class="link-btn" data-share="${esc(e.id)}">${icon("share")}${esc(t("m.share"))}</button>
          </div>
        </div>
      </div>`;
    if (!dlg().open) dlg().showModal();
    dlg().scrollTop = 0;
    openId = id;
    setUrl("#event=" + encodeURIComponent(id));
  }

  function showThanks() {
    dlg().innerHTML = `
      <div class="modal-inner theme-rose thanks">
        <button class="modal-close" type="button" data-close aria-label="${esc(t("m.close"))}">${icon("close")}</button>
        <div class="thanks-body">
          <i data-icon="bow" class="thanks-bow"></i>
          <h3>${esc(t("thanks.title"))}</h3>
          <p>${esc(t("thanks.body"))}</p>
          <a class="btn" href="${esc(SITE.instagram)}" target="_blank" rel="noopener">${icon("instagram")}${esc(t("thanks.cta"))}</a>
        </div>
      </div>`;
    hydrateIcons(dlg());
    dlg().showModal();
  }

  function closeModal() {
    if (dlg().open) dlg().close();
  }

  function downloadIcs(e) {
    if (PREVIEW) { toast(t("toast.preview")); return; }
    const pad = (n) => String(n).padStart(2, "0");
    const stampOf = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
    const dt = (d) => `${stampOf(d)}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
    const x = (s) => String(s || "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
    const s = when(e);
    let start, end;
    if (e.start) {
      start = `DTSTART:${dt(s)}`;
      end = `DTEND:${dt(e.end ? when(e, "end") : new Date(s.getTime() + 3 * 36e5))}`;
    } else {
      const next = new Date(s.getFullYear(), s.getMonth(), s.getDate() + 1);
      start = `DTSTART;VALUE=DATE:${stampOf(s)}`;
      end = `DTEND;VALUE=DATE:${stampOf(next)}`;
    }
    const url = location.href.split("#")[0] + "#event=" + e.id;
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Bloom N Elevate//Events//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
      `UID:${e.id}@bloomnelevate`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}`, start, end,
      `SUMMARY:${x("Bloom N Elevate · " + L(e.title))}`,
      `LOCATION:${x((e.venue && (e.venue.address || e.venue.name)) || "Montréal")}`,
      `DESCRIPTION:${x(L(e.description) + "\n\n" + url)}`, `URL:${url}`, "END:VEVENT", "END:VCALENDAR"];
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${e.id}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  async function share(e) {
    if (PREVIEW) { toast(t("toast.preview")); return; }
    const url = location.href.split("#")[0] + "#event=" + e.id;
    if (navigator.share) {
      try { await navigator.share({ title: "Bloom N Elevate · " + L(e.title), url }); return; } catch (err) { if (err && err.name === "AbortError") return; }
    }
    try { await navigator.clipboard.writeText(url); toast(t("toast.copied")); } catch { toast(url); }
  }

  /* ------------------------------------------------------------- events */
  document.addEventListener("click", (ev) => {
    const el = ev.target.closest("[data-open],[data-close],[data-promo-close],[data-cal],[data-ics],[data-share],[data-book],[data-notify],[data-view]");
    if (!el) return;
    const ds = el.dataset;
    if (ds.open) { if (promo() && promo().open) promo().close(); openEvent(ds.open); return; }
    if ("promoClose" in ds) { promo().close(); return; }
    if ("close" in ds) { closeModal(); return; }
    if (ds.cal) { calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() + Number(ds.cal), 1); renderEvents(); return; }
    if (ds.ics) { downloadIcs(ALL.find((e) => e.id === ds.ics)); return; }
    if (ds.share) { share(ALL.find((e) => e.id === ds.share)); return; }
    if (ds.view) { view = ds.view; renderEvents(); return; }
    if ("notify" in ds) { closeModal(); const ft = $("#formType"); if (ft) ft.value = "updates"; return; }
    if (ds.book) {
      const e = ALL.find((x) => x.id === ds.book);
      if (!$("#agree").checked) { toast(t("toast.agree")); $("#agree").focus(); return; }
      if (bookUrl(e).startsWith("#demo")) { toast(t("demo.checkout")); return; }
      window.location.href = bookUrl(e);
    }
  });

  document.addEventListener("change", (ev) => {
    if (ev.target.id === "agree") $("#reserveBtn").setAttribute("aria-disabled", String(!ev.target.checked));
  });

  /* ---------------------------------------------------- next-event pop-up */
  // shown once per visit when there's an upcoming gathering; closes with ✕, Esc or a tap outside
  const promo = () => $("#promo");
  const promoSeen = {
    get: () => { try { return sessionStorage.getItem("bne-promo"); } catch { return "1"; } },
    set: () => { try { sessionStorage.setItem("bne-promo", "1"); } catch { /* not saved */ } },
  };
  function maybeShowPromo() {
    if (!promo() || promoSeen.get() || !upcomingList().length || typeof promo().showModal !== "function") return;
    setTimeout(() => { if (!dlg().open && !promo().open) promo().showModal(); }, 1200);
  }
  if (promo()) {
    promo().addEventListener("close", () => promoSeen.set());
    promo().addEventListener("click", (ev) => { if (ev.target === ev.currentTarget) promo().close(); });
  }

  // close the dialog by clicking the backdrop
  $("#eventModal").addEventListener("click", (ev) => { if (ev.target === ev.currentTarget) closeModal(); });
  $("#eventModal").addEventListener("close", () => {
    openId = null;
    if (location.hash.startsWith("#event=")) setUrl(location.pathname + location.search);
  });

  $("#langToggle").addEventListener("click", () => {
    lang = lang === "fr" ? "en" : "fr";
    store.set("bne-lang", lang);
    renderAll();
    if (dlg().open && openId) openEvent(openId);
  });

  const menuBtn = $("#menuToggle");
  const setMenu = (open) => { document.body.classList.toggle("menu-open", open); menuBtn.setAttribute("aria-expanded", String(open)); };
  menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  $$("#navLinks a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && document.body.classList.contains("menu-open")) { setMenu(false); menuBtn.focus(); } });
  // the phone menu is not needed once the screen is wide enough to show the links
  matchMedia("(min-width: 960px)").addEventListener?.("change", (m) => { if (m.matches) setMenu(false); });

  window.addEventListener("scroll", () => $("#nav").classList.toggle("scrolled", window.scrollY > 10), { passive: true });

  /* -------------------------------------------------------------- forms */
  // On Netlify the forms post to Netlify Forms. Anywhere else (or if that fails) they open the
  // visitor's email app with the message already written to the club's address.
  const clubEmail = () => SITE.email || "bloomnelevate@gmail.com";
  function openMail(subject, lines) {
    const body = lines.filter(Boolean).join("\n");
    window.location.href = `mailto:${clubEmail()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  async function sendForm(form, subject, lines) {
    if (FORM_LIVE) {
      try {
        const r = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(new FormData(form)).toString() });
        if (!r.ok) throw new Error(String(r.status));
        form.reset();
        toast(t("form.ok"));
        return;
      } catch { /* not on Netlify: use email instead */ }
    }
    openMail(subject, lines);
    toast(t("form.mail"));
  }

  if ($("#contactForm")) $("#contactForm").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const f = ev.currentTarget, d = new FormData(f), sel = $("#formType");
    const type = sel.options[sel.selectedIndex].text;
    sendForm(f, `Bloom N Elevate · ${t("mail.contact")} · ${type}`, [
      `${t("mail.name")}: ${d.get("name")}`,
      `${t("mail.email")}: ${d.get("email")}`,
      `${t("mail.type")}: ${type}`,
      d.get("message") ? `\n${t("mail.msg")}:\n${d.get("message")}` : "",
      `\n${t("mail.consent")}: ${d.get("consent") ? t("mail.yes") : t("mail.no")}`,
    ]);
  });

  if ($("#ideaForm")) $("#ideaForm").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const f = ev.currentTarget, d = new FormData(f);
    sendForm(f, `Bloom N Elevate · ${t("mail.idea")}`, [String(d.get("idea") || ""), d.get("name") ? `\n— ${d.get("name")}` : ""]);
  });

  /* ---------------------------------------------------------- reveal fx */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal").forEach((el) => io.observe(el));
  } else {
    $$(".reveal").forEach((el) => el.classList.add("in"));
  }

  /* ------------------------------------------------- vision board form */
  // vision-board.html: the answers and pictures are sent by FormSubmit to the club's email.
  // Ticked boxes are joined into one line, and pictures are made smaller before sending
  // (FormSubmit takes at most 10 MB per message).
  const VB_MAX = 10, VB_LIMIT = 9.5e6;
  let vbFiles = [];
  const vbForm = () => $("#vbForm");
  const canSwapFiles = (() => { try { new DataTransfer(); return true; } catch { return false; } })();

  function renderVision() {
    const form = vbForm();
    if (!form) return;
    const box = (group, i, label) => `<label class="vb-check"><input type="checkbox" data-group="${group}" value="${i}"><span class="vb-box" aria-hidden="true">${icon("check")}</span><span>${esc(label)}</span></label>`;
    const focus = $("#vbFocus"), looks = $("#vbLooks");
    const keep = $$("input[type=checkbox][data-group]", form).filter((c) => c.checked).map((c) => c.dataset.group + c.value);
    focus.innerHTML = t("vb.focus").map((x, i) => box("focus", i, x)).join("") + box("focus", "other", t("vb.other"));
    looks.innerHTML = t("vb.looks").map((x, i) =>
      `<label class="vb-look vb-look-${i}"><input type="checkbox" data-group="look" value="${i}"><span class="vb-mood" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span class="vb-look-name"><span class="vb-box" aria-hidden="true">${icon("check")}</span>${esc(x)}</span></label>`).join("");
    $$("input[type=checkbox][data-group]", form).forEach((c) => { c.checked = keep.includes(c.dataset.group + c.value); });
    $("#vbOther").hidden = !keep.includes("focusother");
    renderThumbs();
    if (new URLSearchParams(location.search).get("sent")) { form.hidden = true; $("#vbThanks").hidden = false; }
  }

  function renderThumbs() {
    const list = canSwapFiles ? vbFiles : Array.from($("#vbFiles").files || []);
    $$("#vbThumbs img").forEach((im) => URL.revokeObjectURL(im.src));
    $("#vbThumbs").innerHTML = list.map((f, i) => `<li><img src="${URL.createObjectURL(f)}" alt="">${canSwapFiles
      ? `<button type="button" class="vb-thumb-x" data-vb-remove="${i}" aria-label="${esc(t("vb.remove"))}">${icon("close")}</button>` : ""}</li>`).join("");
    $("#vbAdd").hidden = canSwapFiles && vbFiles.length >= VB_MAX;
  }

  // smaller JPEG (longest side 1600 px); if anything goes wrong, the original picture is sent
  async function shrink(file) {
    if (!/^image\/(jpeg|png|webp|heic|heif)$/i.test(file.type)) return file;
    let url;
    try {
      url = URL.createObjectURL(file);
      const img = await new Promise((ok, fail) => { const i = new Image(); i.onload = () => ok(i); i.onerror = fail; i.src = url; });
      const scale = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement("canvas");
      c.width = Math.round(img.naturalWidth * scale); c.height = Math.round(img.naturalHeight * scale);
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      const blob = await new Promise((ok) => c.toBlob(ok, "image/jpeg", 0.82));
      if (!blob || blob.size >= file.size) return file;
      return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
    } catch { return file; } finally { if (url) URL.revokeObjectURL(url); }
  }

  if (vbForm()) {
    const form = vbForm(), input = $("#vbFiles");
    if (!canSwapFiles) { input.name = "Inspiration"; } // very old browsers: send the pictures as picked
    $("#vbAdd").addEventListener("click", () => input.click());
    input.addEventListener("change", () => {
      if (canSwapFiles) {
        const picked = Array.from(input.files || []).filter((f) => /^image\//.test(f.type) || /\.(heic|heif)$/i.test(f.name));
        if (vbFiles.length + picked.length > VB_MAX) toast(t("vb.max"));
        vbFiles = vbFiles.concat(picked).slice(0, VB_MAX);
        input.value = "";
      }
      renderThumbs();
    });
    form.addEventListener("click", (ev) => {
      const x = ev.target.closest("[data-vb-remove]");
      if (x) { vbFiles.splice(Number(x.dataset.vbRemove), 1); renderThumbs(); }
    });
    form.addEventListener("change", (ev) => {
      if (ev.target.dataset.group === "focus" && ev.target.value === "other") {
        $("#vbOther").hidden = !ev.target.checked;
        if (ev.target.checked) $("#vbOther").focus();
      }
    });
    form.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const btn = $("#vbSend");
      if (btn.disabled) return;
      const picked = (g, list) => $$(`input[data-group=${g}]`, form).filter((c) => c.checked && c.value !== "other").map((c) => list[Number(c.value)]);
      // the email always lists the answers in English, whatever language the form was filled in
      const focus = picked("focus", I18N.en["vb.focus"]);
      if ($("#vbFocus input[value=other]").checked) focus.push("Other");
      $("#vbFocusOut").value = focus.join(", ");
      $("#vbLookOut").value = picked("look", I18N.en["vb.looks"]).join(", ");
      $("#vbLang").value = lang === "fr" ? "Français" : "English";
      form.elements._subject.value = `Vision board preferences · ${form.elements.Name.value.trim()}`;
      form.elements._next.value = location.origin + location.pathname + "?sent=1";
      btn.disabled = true;
      btn.textContent = t("vb.sending");
      try {
        $("#vbSlots").innerHTML = "";
        if (canSwapFiles && vbFiles.length) {
          const small = await Promise.all(vbFiles.map(shrink));
          if (small.reduce((n, f) => n + f.size, 0) > VB_LIMIT) throw new Error("big");
          small.forEach((f, i) => {
            const slot = document.createElement("input");
            slot.type = "file"; slot.name = `Inspiration ${i + 1}`; slot.hidden = true;
            const dt = new DataTransfer(); dt.items.add(f); slot.files = dt.files;
            $("#vbSlots").appendChild(slot);
          });
        }
        HTMLFormElement.prototype.submit.call(form);
      } catch (err) {
        btn.disabled = false;
        btn.textContent = t("vb.send");
        toast(err && err.message === "big" ? t("vb.big") : t("form.fail"));
      }
    });
    // coming back with the browser's back button: let them send again
    window.addEventListener("pageshow", () => { const b = $("#vbSend"); if (b) { b.disabled = false; b.textContent = t("vb.send"); } });
  }

  /* ------------------------------------------------------------- start */
  function renderAll() {
    applyText();
    renderNext();
    renderEvents();
    renderVision();
    hydrateIcons();
  }

  $("#footIg").href = SITE.instagram || "#";
  $("#footIgHandle").textContent = SITE.instagramHandle || "Instagram";
  if (SITE.tiktok) { $("#footTt").href = SITE.tiktok; $("#footTt").hidden = false; }
  $("#footMail").href = "mailto:" + SITE.email;
  $("#footMailText").textContent = SITE.email;
  $("#year").textContent = new Date().getFullYear();

  renderAll();

  const params = new URLSearchParams(location.search);
  if (params.get("booked")) {
    setUrl(location.pathname);
    showThanks();
  } else if (location.hash.startsWith("#event=")) {
    openEvent(decodeURIComponent(location.hash.slice(7)));
  } else {
    maybeShowPromo();
  }
})();
