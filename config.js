/* =========================================================================
   LIGHTNING FITNESS — CONCEPT SITE CONFIG
   -------------------------------------------------------------------------
   Design concept prepared by The Switchboard Company.
   Every editable value lives here. The booking buttons currently open an
   in-page preview scheduler; going live means dropping in the real booking
   URL and nothing else on the site has to change.
   ========================================================================= */

window.SITE_CONFIG = {

  brand: {
    name: "Lightning Fitness",
    shortName: "LF",
    tagline: "New England's Strongest Gym",
  },

  contact: {
    venueName: "Lightning Fitness",
    address: "85 Nutmeg Rd S, South Windsor, CT 06074",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lightning+Fitness+South+Windsor+CT",
    phone: "(860) 289-5446",
    phoneHref: "tel:+18602895446",
    email: "LightningFitness@gmail.com",
  },

  booking: {
    court: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.lightning-fitness.example/schedule",
      title: "Ask About Membership",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free day pass", "meta": "Come try it"}, {"name": "Tour the gym", "meta": "15 min \u00b7 walkthrough"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "LightningFitness@gmail.com",
        subject: "Ask About Membership",
        body: "Hi Lightning Fitness,\n\nI'd like to book. Here are my details:\n\n- Name:\n- Adult or junior:\n- Level:\n- Preferred days & times:\n\nThank you!",
      },
    },

    power: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.lightning-fitness.example/schedule",
      title: "Powerlifting",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free day pass", "meta": "Come try it"}, {"name": "Tour the gym", "meta": "15 min \u00b7 walkthrough"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "LightningFitness@gmail.com",
        subject: "Powerlifting",
        body: "Hi,\n\nI'd like to register for Powerlifting.\n\nThank you!",
      },
    },

    bb: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.lightning-fitness.example/schedule",
      title: "The Gym",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free day pass", "meta": "Come try it"}, {"name": "Tour the gym", "meta": "15 min \u00b7 walkthrough"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "LightningFitness@gmail.com",
        subject: "The Gym",
        body: "Hi,\n\nI'd like to register for The Gym.\n\nThank you!",
      },
    },

    events: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.lightning-fitness.example/schedule",
      title: "Events",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free day pass", "meta": "Come try it"}, {"name": "Tour the gym", "meta": "15 min \u00b7 walkthrough"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "LightningFitness@gmail.com",
        subject: "Events",
        body: "Hi,\n\nI'd like to register for Events.\n\nThank you!",
      },
    },

    secondary: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.lightning-fitness.example/schedule",
      title: "Under One Roof",
      subtitle: "Physical therapy and a dog rescue share the building, which tells you the kind of place it is.",
      services: [{"name": "Free day pass", "meta": "Come try it"}, {"name": "Tour the gym", "meta": "15 min \u00b7 walkthrough"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "LightningFitness@gmail.com",
        subject: "Under One Roof",
        body: "Hi Lightning Fitness,\n\nI'm interested in Under One Roof.\n\nThank you!",
      },
    },
  },
};
