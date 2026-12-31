import type { Language } from "@/data/products";

export const DEMO_DOMAIN = "https://chaupalkhat.example.com";

export const DEMO_CONTACT = {
  whatsappNumber: "919800000001",
  primaryDisplay: "98000-00001",
  primaryTel: "tel:+919800000001",
  secondaryDisplay: "98000-00002",
  secondaryTel: "tel:+919800000002"
} as const;

export const buildWhatsAppHref = (message: string) =>
  `https://wa.me/${DEMO_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const SOCIAL_LINKS = {
  instagram: "https://example.com/chaupal-khat-instagram",
  facebook: "https://example.com/chaupal-khat-facebook",
  youtube: "https://example.com/chaupal-khat-youtube"
} as const;

export type ShowroomLocation = {
  id: "north-demo" | "south-demo";
  lat: number;
  lng: number;
  phoneHref: string;
  phoneDisplay: string;
  mapUrl: string;
  embedUrl: string;
  directionsUrl: string;
  name: Record<Language, string>;
  region: Record<Language, string>;
};

export const SHOWROOM_LOCATIONS: ShowroomLocation[] = [
  {
    id: "north-demo",
    lat: 28.6139,
    lng: 77.209,
    phoneHref: DEMO_CONTACT.primaryTel,
    phoneDisplay: DEMO_CONTACT.primaryDisplay,
    mapUrl: "https://maps.google.com/?q=28.6139,77.2090",
    embedUrl: "https://maps.google.com/maps?q=28.6139,77.2090&z=13&output=embed",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=28.6139,77.2090",
    name: { hi: "चौपाल खाट — उत्तरी शाखा (डेमो)", en: "Chaupal Khat — North Branch (Demo)" },
    region: { hi: "सेक्टर 12 रोड, मॉडल टाउन (डेमो शहर)", en: "Sector 12 Road, Model Town (Demo City)" }
  },
  {
    id: "south-demo",
    lat: 26.9124,
    lng: 75.7873,
    phoneHref: DEMO_CONTACT.secondaryTel,
    phoneDisplay: DEMO_CONTACT.secondaryDisplay,
    mapUrl: "https://maps.google.com/?q=26.9124,75.7873",
    embedUrl: "https://maps.google.com/maps?q=26.9124,75.7873&z=13&output=embed",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=26.9124,75.7873",
    name: { hi: "चौपाल खाट — दक्षिणी शाखा (डेमो)", en: "Chaupal Khat — South Branch (Demo)" },
    region: { hi: "स्टेशन मार्केट, चौपाल चौक (डेमो टाउन)", en: "Station Market, Chaupal Chowk (Demo Town)" }
  }
];

export const SITE_TITLES: Record<Language, string> = {
  hi: "चौपाल खाट घर | स्पेशल पलंग, खाट, खटोले और पीढ़े (डेमो)",
  en: "Chaupal Khat Ghar | Special Palang, Khat, Khatola & Pida (Demo)"
};

export const uiCopy = {
  hi: {
    skipLink: "मुख्य सामग्री पर जाएं",
    brandMark: "चौपाल",
    brandName: "चौपाल खाट घर",
    brandTagline: "परंपरा और मजबूती",
    brandAria: "चौपाल खाट घर होम",
    nav: {
      home: "होम",
      collections: "कलेक्शन",
      about: "हमारे बारे में",
      locations: "लोकेशन",
      contact: "संपर्क"
    },
    headerCtaShort: "WhatsApp",
    headerCtaTail: " पर बात करें",
    headerWhatsappMsg: "नमस्ते चौपाल खाट घर, मुझे आपके डेमो प्रोडक्ट्स के बारे में जानकारी चाहिए।",
    floatingWhatsappAria: "WhatsApp पर संपर्क करें",
    floatingWhatsappMsg: "नमस्ते चौपाल खाट घर, मुझे जानकारी चाहिए।",
    menuOpen: "मेनू खोलें",
    menuClose: "मेनू बंद करें",
    langGroupAria: "भाषा चुनें",
    langShortHi: "हिं",
    langFullHi: "हिंदी",
    langEn: "EN",
    callShort: "उत्तरी शाखा: 98000-00001",
    callBranch2Short: "दक्षिणी शाखा: 98000-00002",
    askWhatsapp: "WhatsApp पर पूछें ↗",
    hero: {
      kicker: "गांव की पहचान, आधुनिक अंदाज़ में",
      titleLine1: "देसी कारीगरी की मजबूती,",
      titleLine2: "आज के ज़माने का फ़ैशन।",
      subtitle: "स्पेशल पलंग, खाट, खटोला, पीढ़ा और सजावटी झूले — अपनी पसंद का मॉडल चुनें और सीधे बात करें।",
      primaryCta: "कलेक्शन देखें",
      secondaryCta: "सीधे बात करें",
      secondaryWhatsappMsg: "नमस्ते चौपाल खाट घर, मुझे प्रोडक्ट्स की जानकारी चाहिए।",
      trust: "सही कीमत, साइज और ऑर्डर सहायता (डेमो शोकेस)",
      imageAlt: "चौपाल खाट घर स्पेशल पलंग और खाट कलेक्शन",
      stampTitle: "चौपाल",
      stampSub: "मजबूती और भरोसा",
      captionTitle: "घर की शान",
      captionSub: "आपकी पसंद का डिज़ाइन",
      slideshowAria: "सभी प्रोडक्ट्स की झलक",
      prevSlide: "पिछला प्रोडक्ट",
      nextSlide: "अगला प्रोडक्ट",
      viewProduct: "प्रोडक्ट देखें",
      slideOf: (current: number, total: number) => `${current} / ${total}`,
      goToSlide: (name: string) => `${name} देखें`
    },
    quickStripAria: "मुख्य श्रेणियां",
    quickStrip: [
      { num: "01", label: "स्पेशल पलंग", category: "स्पेशल पलंग" },
      { num: "02", label: "खाट और खटोला", category: "खाट और खटोला" },
      { num: "03", label: "सजावटी व झूला", category: "सजावटी व झूला" },
      { num: "04", label: "पीढ़ा", category: "पीढ़ा" }
    ],
    intro: {
      symbol: "चौपाल",
      eyebrow: "राम राम जी 🙏",
      heading: "आपका स्वागत है चौपाल खाट घर में",
      body: "परंपरा से जुड़ा अंदाज़ और रोज़मर्रा के इस्तेमाल के लिए बने हैंडक्राफ़्टेड फर्नीचर मॉडल। अपनी ज़रूरत के हिसाब से प्रोडक्ट चुनें और जानकारी के लिए डेमो संपर्क देखें।"
    },
    featured: {
      eyebrow: "लोकप्रिय पसंद",
      heading: "खास चुनिंदा प्रोडक्ट",
      subtitle: "कुछ पसंदीदा मॉडल — पूरी जानकारी के लिए प्रोडक्ट खोलें।",
      link: "सभी प्रोडक्ट देखें ↗"
    },
    catalog: {
      eyebrow: "हमारा कलेक्शन",
      heading: "अपनी पसंद का सामान चुनें",
      subtitle: "हर मॉडल की कीमत, साइज, वजन और मटेरियल एक जगह देखें।",
      searchPlaceholder: "प्रोडक्ट खोजें...",
      searchAria: "प्रोडक्ट खोजें",
      searchClearAria: "खोज साफ़ करें",
      categoriesAria: "प्रोडक्ट श्रेणियां",
      sortLabel: "क्रम बदलें",
      sortFeatured: "लोकप्रिय पहले",
      sortWeightAsc: "वजन: हल्का से भारी",
      sortWeightDesc: "वजन: भारी से हल्का",
      showingCount: (visible: number, total: number) =>
        visible === total ? `${total} प्रोडक्ट` : `${visible} / ${total} प्रोडक्ट`,
      activeCombinedFilter: "दिखाया जा रहा: खाट और खटोला",
      clearCombinedFilter: "सभी दिखाएं",
      liveCount: (count: number) => `${count} प्रोडक्ट दिख रहे हैं`,
      emptyMessage: "इस खोज में कोई प्रोडक्ट नहीं मिला। दूसरी कैटेगरी या नाम से खोजें।",
      resetButton: "सभी प्रोडक्ट दिखाएं",
      note: "नोट: यह एक पोर्टफोलियो डेमो वेबसाइट है। इसमें दिखाए गए प्रोडक्ट मूल्य, नंबर और लोकेशन केवल डिज़ाइन प्रस्तुति के लिए सैंपल डेटा हैं।"
    },
    card: {
      askPrice: "कीमत पूछें",
      enquire: "पूछताछ करें ↗",
      whatsappAria: (name: string) => `${name} के बारे में WhatsApp पर पूछें`,
      whatsappMsg: (name: string) => `नमस्ते चौपाल खाट घर, मुझे "${name}" के बारे में जानकारी चाहिए।`
    },
    why: {
      eyebrow: "क्यों चुनें यह डिज़ाइन?",
      headingLine1: "खरीदने से पहले",
      headingLine2: "पूरी जानकारी पाएं।",
      subtitle: "यह पोर्टफोलियो कॉन्सेप्ट दिखाता है कि ग्रामीण व स्थानीय व्यापार कैसे आसान हिंदी-प्रथम वेबसाइट से ग्राहक अनुभव बेहतर बना सकते हैं।",
      points: [
        { num: "01", title: "मॉडल की साफ जानकारी", body: "मटेरियल, वजन और साइज जैसी जानकारी अलग-अलग पढ़ें।" },
        { num: "02", title: "सीधी बातचीत व आवाज़ सहायता", body: "फोन, WhatsApp या बोलकर प्रोडक्ट खोजें।" },
        { num: "03", title: "मोबाइल-प्रथम अनुभव", body: "हर स्क्रीन साइज पर साफ और तेज़ लोड होने वाला लेआउट।" }
      ]
    },
    locations: {
      eyebrow: "डेमो लोकेशन",
      heading: "नज़दीकी शोरूम ढूंढें (डेमो)",
      subtitle: "किसी भी सैंपल मैप पर टैप करके रास्ता या GPS दूरी डिटेक्टर का डेमो देखें।",
      detectBtn: "मेरा नज़दीकी शोरूम पता करें",
      detectingBtn: "लोकेशन देखी जा रही है...",
      nearestBadge: "सबसे नज़दीक",
      distanceAway: (km: number) => `लगभग ${km} km दूर`,
      detectedMsg: (name: string, km: number) => `आपकी लोकेशन से सबसे नज़दीक: ${name} (लगभग ${km} km दूर)।`,
      errorDenied: "लोकेशन अनुमति नहीं मिली — नीचे दोनों डेमो शोरूम के मैप दिए गए हैं।",
      errorUnavailable: "इस डिवाइस/ब्राउज़र पर लोकेशन पता नहीं चल सकी — नीचे से सैंपल शोरूम चुनें।",
      openMaps: "Google Maps खोलें ↗",
      directions: "रास्ता देखें ↗",
      reviewTitle: "ग्राहक अनुभव सेक्शन (डेमो)",
      reviewSubtitle: "असली वेबसाइट में यहाँ से सीधे Google Review लिंक खुलते हैं।",
      reviewBranch1Btn: "उत्तरी शाखा मैप ↗",
      reviewBranch2Btn: "दक्षिणी शाखा मैप ↗"
    },
    contact: {
      eyebrow: "डेमो संपर्क",
      heading: "आपको कौन-सा मॉडल पसंद आया?",
      subtitle: "प्रोडक्ट का नाम चुनें — नीचे दिए गए सभी नंबर, मैप और सोशल लिंक पोर्टफोलियो डेमो प्लेसहोल्डर हैं।",
      branch1: "उत्तरी शाखा (डेमो)",
      branch2: "दक्षिणी शाखा (डेमो)",
      whatsappCta: "WhatsApp डेमो प्रीव्यू ↗",
      whatsappMsg: "नमस्ते चौपाल खाट घर, मुझे प्रोडक्ट के बारे में जानना है।",
      socialHeading: "डेमो सोशल लिंक",
      igHandle: "@chaupalkhat.demo",
      fbLabel: "Chaupal Khat Demo",
      ytHandle: "@ChaupalKhatDemo"
    },
    footer: {
      brand: "चौपाल खाट घर",
      tagline: "परंपरा और मजबूती",
      locations: "उत्तरी शाखा · दक्षिणी शाखा (डेमो शोकेस)",
      copyright: (year: number) => `© ${year} Chaupal Khat Ghar · Portfolio Showcase Concept.`
    },
    detail: {
      back: "← सभी प्रोडक्ट",
      material: "मटेरियल",
      size: "साइज",
      weight: "वजन",
      warranty: "वारंटी",
      askOnPhone: "फोन पर पूछें",
      whatsappCta: "इस प्रोडक्ट के लिए WhatsApp करें ↗",
      callCta: "उत्तरी शाखा · 98000-00001",
      callBranch2Cta: "दक्षिणी शाखा · 98000-00002",
      shareBtn: "लिंक शेयर / कॉपी करें",
      copiedBtn: "लिंक कॉपी हो गया ✓",
      galleryAria: "प्रोडक्ट फोटो चुनें",
      relatedEyebrow: "और विकल्प देखें",
      relatedHeading: "अन्य प्रोडक्ट भी देखें",
      cityLabel: "आपका गांव / शहर (वैकल्पिक)",
      cityPlaceholder: "जैसे: जयपुर, करनाल, लखनऊ...",
      whatsappMsg: (name: string, city?: string) => {
        const cleanCity = city?.trim();
        return cleanCity
          ? `नमस्ते चौपाल खाट घर, मुझे "${name}" की जानकारी चाहिए। शहर/गांव: ${cleanCity}`
          : `नमस्ते चौपाल खाट घर, मुझे "${name}" की जानकारी चाहिए।`;
      },
      disclaimer: "नोट: यह एक पोर्टफोलियो डेमो है। यहाँ दी गई कीमतें, नंबर और स्पेसिफिकेशन केवल सैंपल हैं।"
    },
    notFound: {
      heading: "प्रोडक्ट नहीं मिला",
      body: "शायद यह प्रोडक्ट अब उपलब्ध नहीं है।",
      backHome: "होम पर वापस जाएं"
    },
    assistant: {
      triggerLabel: "बोलकर पूछें",
      triggerAria: "प्रोडक्ट सहायक और बोलकर खोज खोलें",
      callout: "सही मॉडल ढूंढें · यहाँ बोलकर पूछें!",
      dismissCallout: "सूचना हटाएं",
      title: "चौपाल सहायक",
      subtitle: "बोलकर या लिखकर सही प्रोडक्ट ढूंढें",
      closeAria: "सहायक बंद करें",
      voiceOn: "आवाज़ चालू",
      voiceOff: "आवाज़ बंद",
      listenBtn: "सुनें",
      stopBtn: "रोकें",
      micStartAria: "बोलकर पूछें",
      micStopAria: "सुनना बंद करें",
      listeningHint: "सुन रहा हूँ... अब बोलें",
      micDeniedHint: "माइक की अनुमति नहीं मिली — कृपया नीचे टाइप करें या सुझाव चुनें।",
      inputPlaceholder: "जैसे: स्पेशल पलंग, हल्की खाट, 14 kg...",
      inputAria: "प्रोडक्ट या जानकारी के बारे में पूछें",
      sendAria: "भेजें",
      viewDetails: "विवरण देखें",
      whatsappBtn: "WhatsApp ↗",
      welcome: "नमस्ते जी! मैं चौपाल खाट घर का प्रोडक्ट सहायक हूँ। आप पलंग, खाट, खटोला, पीढ़ा, सजावटी झूले या डेमो लोकेशन के बारे में लिखकर या माइक दबाकर पूछ सकते हैं।",
      welcomeSpeech: "नमस्ते जी! मैं चौपाल खाट घर का प्रोडक्ट सहायक हूँ। आप पलंग, खाट, खटोला, पीढ़ा या सजावटी झूले के बारे में बोलकर या लिखकर पूछ सकते हैं।",
      quickChips: [
        "स्पेशल पलंग दिखाओ",
        "हल्की खाट या खटोला",
        "सजावटी व झूला",
        "शोरूम लोकेशन और नंबर"
      ]
    }
  },
  en: {
    skipLink: "Skip to main content",
    brandMark: "Chaupal",
    brandName: "Chaupal Khat Ghar",
    brandTagline: "Tradition & Strength",
    brandAria: "Chaupal Khat Ghar home",
    nav: {
      home: "Home",
      collections: "Collections",
      about: "About Us",
      locations: "Locations",
      contact: "Contact"
    },
    headerCtaShort: "WhatsApp",
    headerCtaTail: " Chat",
    headerWhatsappMsg: "Hello Chaupal Khat Ghar, I would like information about your demo products.",
    floatingWhatsappAria: "Contact on WhatsApp",
    floatingWhatsappMsg: "Hello Chaupal Khat Ghar, I need some information.",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    langGroupAria: "Select language",
    langShortHi: "हिं",
    langFullHi: "हिंदी",
    langEn: "EN",
    callShort: "North: 98000-00001",
    callBranch2Short: "South: 98000-00002",
    askWhatsapp: "Ask on WhatsApp ↗",
    hero: {
      kicker: "Village roots, modern craft",
      titleLine1: "Traditional strength,",
      titleLine2: "crafted for today's home.",
      subtitle: "Special palangs, khats, khatolas, pidas, and handcrafted decorative swings — pick a model and explore full details.",
      primaryCta: "Explore Collection",
      secondaryCta: "Talk to Us",
      secondaryWhatsappMsg: "Hello Chaupal Khat Ghar, I would like details about your products.",
      trust: "Clear dimensions, weights, and instant enquiry flow (demo)",
      imageAlt: "Chaupal Khat Ghar special palang and khat collection",
      stampTitle: "Chaupal",
      stampSub: "Strength & Trust",
      captionTitle: "Pride of Home",
      captionSub: "Crafted to your taste",
      slideshowAria: "All products showcase",
      prevSlide: "Previous product",
      nextSlide: "Next product",
      viewProduct: "View product",
      slideOf: (current: number, total: number) => `${current} / ${total}`,
      goToSlide: (name: string) => `Show ${name}`
    },
    quickStripAria: "Main categories",
    quickStrip: [
      { num: "01", label: "Special Palang", category: "स्पेशल पलंग" },
      { num: "02", label: "Khat & Khatola", category: "खाट और खटोला" },
      { num: "03", label: "Mini & Jhula", category: "सजावटी व झूला" },
      { num: "04", label: "Pida", category: "पीढ़ा" }
    ],
    intro: {
      symbol: "Chaupal",
      eyebrow: "Ram Ram Ji 🙏",
      heading: "Welcome to Chaupal Khat Ghar",
      body: "Traditional style paired with everyday durability. Browse handcrafted furniture models in Hindi or English and try the voice assistant or showroom finder."
    },
    featured: {
      eyebrow: "Popular Picks",
      heading: "Featured Collection",
      subtitle: "Selected showcase models — open any item for full details.",
      link: "View all products ↗"
    },
    catalog: {
      eyebrow: "Our Collection",
      heading: "Browse Our Collection",
      subtitle: "Sample pricing, dimensions, weight, and material details in one place.",
      searchPlaceholder: "Search products...",
      searchAria: "Search products",
      searchClearAria: "Clear search",
      categoriesAria: "Product categories",
      sortLabel: "Sort by",
      sortFeatured: "Featured First",
      sortWeightAsc: "Weight: Light to Heavy",
      sortWeightDesc: "Weight: Heavy to Light",
      showingCount: (visible: number, total: number) =>
        visible === total ? `${total} products` : `${visible} / ${total} products`,
      activeCombinedFilter: "Showing: Khat & Khatola",
      clearCombinedFilter: "Show all",
      liveCount: (count: number) => `Showing ${count} products`,
      emptyMessage: "No products matched your search. Try another category or keyword.",
      resetButton: "Show all products",
      note: "Note: This is a generic portfolio showcase. All prices, phone numbers, branches, and social links shown here are sample placeholder data."
    },
    card: {
      askPrice: "Ask for Price",
      enquire: "Enquire ↗",
      whatsappAria: (name: string) => `Ask about ${name} on WhatsApp`,
      whatsappMsg: (name: string) => `Hello Chaupal Khat Ghar, I would like details about "${name}".`
    },
    why: {
      eyebrow: "Design Highlights",
      headingLine1: "Get complete clarity",
      headingLine2: "before you buy.",
      subtitle: "Built as a mobile-first bilingual storefront concept designed around clarity, voice accessibility, and direct enquiry.",
      points: [
        { num: "01", title: "Searchable Specifications", body: "Filter by category, material, size, or weight in seconds." },
        { num: "02", title: "Voice & Chat Assistant", body: "Speak or type in Hindi or English and hear spoken replies." },
        { num: "03", title: "Cross-Device Responsive", body: "Clean layout tuned for budget phones, tablets, and desktops." }
      ]
    },
    locations: {
      eyebrow: "Demo Locations",
      heading: "Find Nearest Showroom (Demo)",
      subtitle: "Tap either sample map card to open directions or test the GPS distance detector.",
      detectBtn: "Detect Nearest Showroom",
      detectingBtn: "Detecting your location...",
      nearestBadge: "Nearest",
      distanceAway: (km: number) => `~${km} km away`,
      detectedMsg: (name: string, km: number) => `Closest demo showroom to you: ${name} (~${km} km away).`,
      errorDenied: "Location access was denied — choose either sample showroom map below.",
      errorUnavailable: "Could not detect location on this device/browser — choose a sample showroom below.",
      openMaps: "Open in Google Maps ↗",
      directions: "Directions ↗",
      reviewTitle: "Customer Review Prompt (Demo)",
      reviewSubtitle: "In production, these buttons open the business's verified map review links.",
      reviewBranch1Btn: "North Branch Map ↗",
      reviewBranch2Btn: "South Branch Map ↗"
    },
    contact: {
      eyebrow: "Demo Contact",
      heading: "Which model caught your eye?",
      subtitle: "All phone numbers, maps, and social handles below are fictional sample placeholders for demonstration.",
      branch1: "North Branch (Demo)",
      branch2: "South Branch (Demo)",
      whatsappCta: "Preview WhatsApp Enquiry ↗",
      whatsappMsg: "Hello Chaupal Khat Ghar, I would like to enquire about a product.",
      socialHeading: "Demo social links",
      igHandle: "@chaupalkhat.demo",
      fbLabel: "Chaupal Khat Demo",
      ytHandle: "@ChaupalKhatDemo"
    },
    footer: {
      brand: "Chaupal Khat Ghar",
      tagline: "Tradition & Strength",
      locations: "North Branch · South Branch (Demo Showcase)",
      copyright: (year: number) => `© ${year} Chaupal Khat Ghar · Portfolio Showcase Concept.`
    },
    detail: {
      back: "← All Products",
      material: "Material",
      size: "Size",
      weight: "Weight",
      warranty: "Warranty",
      askOnPhone: "Ask over phone",
      whatsappCta: "Enquire for this Product on WhatsApp ↗",
      callCta: "North · 98000-00001",
      callBranch2Cta: "South · 98000-00002",
      shareBtn: "Share / Copy Link",
      copiedBtn: "Link Copied ✓",
      galleryAria: "Select product image",
      relatedEyebrow: "Explore More",
      relatedHeading: "More Products to Explore",
      cityLabel: "Your village / city (optional)",
      cityPlaceholder: "e.g., Model Town, Jaipur, Karnal...",
      whatsappMsg: (name: string, city?: string) => {
        const cleanCity = city?.trim();
        return cleanCity
          ? `Hello Chaupal Khat Ghar, I want to enquire about "${name}". Village/City: ${cleanCity}`
          : `Hello Chaupal Khat Ghar, I want to enquire about "${name}".`;
      },
      disclaimer: "Note: Portfolio demonstration data — prices, warranty labels, and phone numbers are sample placeholders."
    },
    notFound: {
      heading: "Product Not Found",
      body: "This product may no longer be available.",
      backHome: "Back to Home"
    },
    assistant: {
      triggerLabel: "Ask · Voice",
      triggerAria: "Open voice and product assistant",
      callout: "Find a model · Tap to speak!",
      dismissCallout: "Dismiss hint",
      title: "Chaupal Assistant",
      subtitle: "Ask by voice or text to find products",
      closeAria: "Close assistant",
      voiceOn: "Voice On",
      voiceOff: "Voice Off",
      listenBtn: "Listen",
      stopBtn: "Stop",
      micStartAria: "Ask by voice",
      micStopAria: "Stop listening",
      listeningHint: "Listening... please speak now",
      micDeniedHint: "Microphone permission was denied — type your question or tap a suggestion below.",
      inputPlaceholder: "e.g. special palang, steel khat, 14 kg...",
      inputAria: "Ask about products or store details",
      sendAria: "Send",
      viewDetails: "View Details",
      whatsappBtn: "WhatsApp ↗",
      welcome: "Namaste! I am the Chaupal Khat Ghar product assistant. Ask by voice or text about palangs, khats, khatolas, pidas, decorative jhulas, or demo locations.",
      welcomeSpeech: "Namaste! I am the Chaupal Khat Ghar product assistant. Ask by voice or text about our beds, khats, khatolas, or demo showroom locations.",
      quickChips: [
        "Show Special Palangs",
        "Lightweight Khat or Khatola",
        "Mini & Jhula items",
        "Showroom locations & phone"
      ]
    }
  }
} as const;
