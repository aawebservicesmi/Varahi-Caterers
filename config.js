// ============================================================
// BUSINESS CONFIG — VARAHI CATERERS
// ============================================================

const CONFIG = {
  // ----------------------------------------------------------
  // THEME
  // ----------------------------------------------------------
  theme: "restaurant",

  // ----------------------------------------------------------
  // BUSINESS BASICS
  // ----------------------------------------------------------
  business: {
    name: "Varahi Caterers",
    shortName: "Varahi",
    tagline: "Exquisite Catering & Dining Experience",
    description:
      "Varahi Caterers is a premier restaurant and catering service in Troy, Michigan. We specialize in authentic cuisine and exceptional catering for all occasions.",
    type: "restaurant",
    founded: "",
  },

  // ----------------------------------------------------------
  // COLORS & FONTS
  // ----------------------------------------------------------
  branding: {
    primaryColor: "#8B4513",
    secondaryColor: "#C25E00",
    accentColor: "#D4AF37",
    textDark: "#2C1810",
    textLight: "#FAF3E0",
    bgLight: "#FFF8F0",
    fontHeading: "Cinzel",
    fontBody: "Lato",
  },

  // ----------------------------------------------------------
  // CONTACT INFO
  // ----------------------------------------------------------
  contact: {
    phone: "(248) 250-6059",
    phoneRaw: "2482506059",
    email: "info@varahicaterers.com",
    address: {
      street: "3381 Rochester Rd",
      city: "Troy",
      state: "MI",
      zip: "48083",
    },
    website: "",
    mapsEmbed: "",
  },

  // ----------------------------------------------------------
  // HOURS
  // ----------------------------------------------------------
  hours: [
    {
      days: "Monday – Thursday",
      time: "11:30 AM – 2:30 PM, 5:00 PM – 10:00 PM",
    },
    {
      days: "Friday – Saturday",
      time: "11:30 AM – 2:30 PM, 5:00 PM – 10:30 PM",
    },
    { days: "Sunday", time: "11:30 AM – 2:30 PM, 5:00 PM – 10:00 PM" },
  ],

  // ----------------------------------------------------------
  // ASSETS
  // ----------------------------------------------------------
  assets: {
    heroVideo: "",
  },

  // ----------------------------------------------------------
  // PRELOADER
  // ----------------------------------------------------------
  preloader: {
    text: "Preparing your dining experience...",
    logoText: "VC",
  },

  // ----------------------------------------------------------
  // NAVIGATION
  // ----------------------------------------------------------
  navigation: [
    { label: "Home", href: "#home", isAnchor: true },
    { label: "Menu", href: "#menu", isAnchor: true },
    { label: "About", href: "#story", isAnchor: true },
    { label: "Contact", href: "#contact", isAnchor: true },
  ],

  // ----------------------------------------------------------
  // HERO SECTION
  // ----------------------------------------------------------
  hero: {
    taglineWords: ["Authentic", "Flavors", "Unforgettable", "Dining"],
    title: "Varahi Caterers",
    titleEmoji: "🍽️",
    description:
      "Experience the finest in authentic cuisine and professional catering services. From intimate dinners to grand celebrations, we bring flavor to every occasion.",
    stats: [
      { number: 9, label: "Reviews" },
      { number: 4.4, label: "Star Rating" },
    ],
    primaryBtn: {
      label: "Reserve a Table",
      href: "#contact",
    },
    secondaryBtn: {
      label: "View Menu",
      href: "#menu",
    },
    scrollText: "Scroll to discover",
  },

  // ----------------------------------------------------------
  // FEATURED SERVICES
  // ----------------------------------------------------------
  featured: {
    enabled: true,
    subtitle: "Our Offerings",
    heading: "Culinary Excellence",
    description:
      "From our restaurant to your event, experience the Varahi difference in every dish.",
    ctaLabel: "Order Now →",
    ctaHref: "#contact",

    items: [
      {
        name: "Restaurant Dining",
        description:
          "Enjoy our authentic cuisine in a warm, welcoming atmosphere.",
        badge: "Dine-In",
      },
      {
        name: "Catering Services",
        description:
          "Professional catering for weddings, corporate events, and private parties.",
        badge: "Events",
      },
      {
        name: "Takeout & Delivery",
        description:
          "Your favorite dishes, ready when you are. Order online or call ahead.",
        badge: "Convenient",
      },
    ],
  },

  // ----------------------------------------------------------
  // EXPERIENCE / PROCESS SECTION
  // ----------------------------------------------------------
  experience: {
    enabled: true,
    subtitle: "Our Promise",
    heading: "The Varahi Difference",
    badgeNumber: "01",
    badgeText: "Quality First",
    imageAlt: "Delicious dish from Varahi Caterers",

    features: [
      {
        icon: "🥘",
        title: "Authentic Recipes",
        description:
          "Traditional recipes passed down through generations, prepared with care.",
      },
      {
        icon: "🌿",
        title: "Fresh Ingredients",
        description:
          "We source the freshest local and imported ingredients for every dish.",
      },
      {
        icon: "👨‍🍳",
        title: "Expert Chefs",
        description:
          "Our skilled chefs bring decades of culinary expertise to your table.",
      },
      {
        icon: "🎉",
        title: "Event Specialists",
        description:
          "From setup to service, we handle every detail of your event.",
      },
    ],
  },

  // ----------------------------------------------------------
  // STORY / ABOUT SECTION
  // ----------------------------------------------------------
  story: {
    enabled: true,
    subtitle: "Our Story",
    heading: "A Tradition of Excellence",

    paragraphs: [
      "Varahi Caterers has been serving the Troy community with authentic cuisine and exceptional catering services. Our passion for food and dedication to quality has made us a local favorite.",
      "Whether you're dining in our restaurant or hiring us for your next event, our commitment to excellence remains the same. We believe in creating memorable experiences through food.",
    ],

    quote: '"Food is not just about taste—it\'s about creating memories."',

    quoteTranslation: "Every dish tells a story of tradition and passion.",

    pullQuote:
      "We don't just serve food; we create experiences that bring people together.",

    pullQuoteAuthor: "Varahi Caterers Team",

    ctaLabel: "Book Your Event",
    ctaHref: "#contact",
  },

  // ----------------------------------------------------------
  // OFFERINGS / CTA CARDS
  // ----------------------------------------------------------
  offerings: {
    enabled: true,
    subtitle: "What We Offer",
    heading: "Services & Experiences",

    cards: [
      {
        emoji: "🍴",
        title: "Dine-In Experience",
        body: "Enjoy our full menu in our warm and inviting restaurant atmosphere.",
        ctaLabel: "View Menu →",
        ctaHref: "#contact",
      },

      {
        emoji: "🎊",
        title: "Event Catering",
        body: "Full-service catering for weddings, corporate events, and celebrations.",
        ctaLabel: "Plan Your Event →",
        ctaHref: "#contact",
      },

      {
        emoji: "📦",
        title: "Takeout",
        body: "Order your favorites for pickup or delivery. Fresh and ready when you are.",
        ctaLabel: "Order Now →",
        ctaHref: "#contact",
      },
    ],
  },

  // ----------------------------------------------------------
  // REVIEW BANNER
  // ----------------------------------------------------------
  pressQuote: {
    enabled: true,
    quote:
      "Delicious food, excellent service, and a warm atmosphere. Highly recommended!",
    source: "Satisfied Customer",
    stars: 5,
  },

  // ----------------------------------------------------------
  // SPECIALS / PROMOS
  // ----------------------------------------------------------
  specials: {
    enabled: true,
    emoji: "🎉",

    items: [
      {
        label: "Lunch Special",
        detail: "Mon-Fri 11:30 AM - 2:30 PM",
      },
      {
        label: "Catering Packages",
        detail: "Custom quotes available",
      },
    ],
  },

  // ----------------------------------------------------------
  // FOOTER
  // ----------------------------------------------------------
  footer: {
    tagline: "Varahi Caterers — Authentic Cuisine & Professional Catering",
    copyright: "All rights reserved.",

    links: [
      { label: "Home", href: "index.html" },
      { label: "Menu", href: "#menu" },
      { label: "About", href: "#story" },
      { label: "Contact", href: "#contact" },
    ],
  },
};
