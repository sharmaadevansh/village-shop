import type { Language } from "@/data/products";

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/dadalaai/",
  facebook:
    "https://www.facebook.com/people/Dada-Laai/61550481463796/?mibextid=wwXIfr&rdid=9o1j6CKGMJNd6Kvr&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1AFDUKdD94%2F%3Fmibextid%3DwwXIfr",
  youtube: "https://www.youtube.com/@DadaLaaiofficial"
} as const;

export type ShowroomLocation = {
  id: "data-hisar" | "rohtak";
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
    id: "data-hisar",
    lat: 29.263542,
    lng: 75.9986824,
    phoneHref: "tel:+919992342590",
    phoneDisplay: "99923-42590",
    mapUrl:
      "https://www.google.com/maps/place/Dadalaai/@29.263542,75.9986824,17z/data=!3m1!4b1!4m6!3m5!1s0x391223a32b367c59:0x806eb45cedb93df9!8m2!3d29.263542!4d75.9986824!16s%2Fg%2F11krmfpwyp?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    embedUrl: "https://maps.google.com/maps?q=29.263542,75.9986824&z=15&output=embed",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=29.263542,75.9986824",
    name: { hi: "दादा लाई — डाटा", en: "Dada Laai — Data" },
    region: { hi: "डाटा (हिसार), हरियाणा", en: "Data (Hisar), Haryana" }
  },
  {
    id: "rohtak",
    lat: 28.9122727,
    lng: 76.5686224,
    phoneHref: "tel:+918397819191",
    phoneDisplay: "83978-19191",
    mapUrl:
      "https://www.google.com/maps/place/Dadalaai+Rohtak/@28.9122727,76.5660475,17z/data=!3m1!4b1!4m6!3m5!1s0x390d8522aca8b93b:0x832b7e8009aeaaf2!8m2!3d28.9122727!4d76.5686224!16s%2Fg%2F11vpqp06zt?entry=tts&g_ep=EgoyMDI1MTIwOS4wIPu8ASoASAFQAw%3D%3D&skid=bd2e52f1-62ed-4b30-95ea-4fb156738e31",
    embedUrl: "https://maps.google.com/maps?q=28.9122727,76.5686224&z=15&output=embed",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=28.9122727,76.5686224",
    name: { hi: "दादा लाई — रोहतक", en: "Dada Laai — Rohtak" },
    region: { hi: "रोहतक, हरियाणा", en: "Rohtak, Haryana" }
  }
];

export const SITE_TITLES: Record<Language, string> = {
  hi: "दादा लाई | स्पेशल पलंग, खाट, खटोले और पीढ़े",
  en: "Dada Laai | Special Palang, Khat, Khatola & Pida"
};

export const uiCopy = {
  hi: {
    skipLink: "मुख्य सामग्री पर जाएं",
    brandMark: "दादा",
    brandName: "दादा लाई",
    brandTagline: "परंपरा और मजबूती",
    brandAria: "दादा लाई होम",
    nav: {
      home: "होम",
      collections: "कलेक्शन",
      about: "हमारे बारे में",
      locations: "लोकेशन",
      contact: "संपर्क"
    },
    headerCtaShort: "WhatsApp",
    headerCtaTail: " पर बात करें",
    headerWhatsappMsg: "नमस्ते दादा लाई, मुझे आपके प्रोडक्ट्स की जानकारी चाहिए।",
    floatingWhatsappAria: "WhatsApp पर संपर्क करें",
    floatingWhatsappMsg: "नमस्ते दादा लाई, मुझे जानकारी चाहिए।",
    menuOpen: "मेनू खोलें",
    menuClose: "मेनू बंद करें",
    langGroupAria: "भाषा चुनें",
    langShortHi: "हिं",
    langFullHi: "हिंदी",
    langEn: "EN",
    callShort: "डाटा: 99923-42590",
    callRohtakShort: "रोहतक: 83978-19191",
    askWhatsapp: "WhatsApp पर पूछें ↗",
    hero: {
      kicker: "गांव की पहचान, आज के अंदाज़ में",
      titleLine1: "दादा के ज़माने की मजबूती,",
      titleLine2: "आज के ज़माने का फ़ैशन।",
      subtitle: "स्पेशल पलंग, खाट, खटोला, पीढ़ा और लड्डू गोपाल जी के झूले-खटोले — अपनी पसंद का मॉडल चुनें और सीधे बात करें।",
      primaryCta: "कलेक्शन देखें",
      secondaryCta: "सीधे बात करें",
      secondaryWhatsappMsg: "नमस्ते दादा लाई, मुझे प्रोडक्ट्स की जानकारी चाहिए।",
      trust: "सही कीमत, उपलब्धता और ऑर्डर सहायता फोन पर",
      imageAlt: "दादा लाई स्पेशल पलंग और खाट कलेक्शन",
      stampTitle: "दादा लाई",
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
      { num: "03", label: "लड्डू गोपाल जी", category: "लड्डू गोपाल जी" },
      { num: "04", label: "पीढ़ा", category: "पीढ़ा" }
    ],
    intro: {
      symbol: "दादा लाई",
      eyebrow: "राम राम जी 🙏",
      heading: "आपका स्वागत है दादा लाई में",
      body: "परंपरा से जुड़ा अंदाज़ और रोज़मर्रा के इस्तेमाल के लिए बने फर्नीचर मॉडल। अपनी ज़रूरत के हिसाब से प्रोडक्ट चुनें और सही जानकारी के लिए हमारी टीम से संपर्क करें।"
    },
    featured: {
      eyebrow: "लोकप्रिय पसंद",
      heading: "दादा लाई के खास प्रोडक्ट",
      subtitle: "कुछ पसंदीदा मॉडल — पूरी जानकारी के लिए प्रोडक्ट खोलें।",
      link: "सभी प्रोडक्ट देखें ↗"
    },
    catalog: {
      eyebrow: "दादा लाई कलेक्शन",
      heading: "अपनी पसंद का सामान चुनें",
      subtitle: "हर मॉडल का साइज, वजन और मटेरियल एक जगह देखें।",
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
      note: "नोट: हर मॉडल का साइज और वजन प्रोडक्ट फोटो के अनुसार दिया गया है। मौजूदा कीमत, रंग और डिलीवरी की पुष्टि ऑर्डर से पहले फोन या WhatsApp पर करें।"
    },
    card: {
      askPrice: "कीमत पूछें",
      enquire: "पूछताछ करें ↗",
      whatsappAria: (name: string) => `${name} के बारे में WhatsApp पर पूछें`,
      whatsappMsg: (name: string) => `नमस्ते दादा लाई, मुझे "${name}" के बारे में जानकारी चाहिए।`
    },
    why: {
      eyebrow: "क्यों चुनें दादा लाई?",
      headingLine1: "खरीदने से पहले",
      headingLine2: "पूरी जानकारी पाएं।",
      subtitle: "हम चाहते हैं कि आप सही मॉडल, साइज और बजट चुनें। इसलिए किसी भी प्रोडक्ट के बारे में सीधे बात कर सकते हैं।",
      points: [
        { num: "01", title: "मॉडल की साफ जानकारी", body: "मटेरियल, वजन और साइज जैसी जानकारी देखें।" },
        { num: "02", title: "सीधी बातचीत", body: "फोन या WhatsApp पर सवाल पूछें।" },
        { num: "03", title: "खरीद से पहले पुष्टि", body: "कीमत, वारंटी और डिलीवरी की जानकारी पहले लें।" }
      ]
    },
    locations: {
      eyebrow: "हमारी लोकेशन",
      heading: "नज़दीकी दादा लाई शोरूम ढूंढें",
      subtitle: "दोनों में से किसी भी मैप पर टैप करके सीधे Google Maps लोकेशन या रास्ता देखें।",
      detectBtn: "मेरा नज़दीकी शोरूम पता करें",
      detectingBtn: "लोकेशन देखी जा रही है...",
      nearestBadge: "सबसे नज़दीक",
      distanceAway: (km: number) => `लगभग ${km} km दूर`,
      detectedMsg: (name: string, km: number) => `आपकी लोकेशन से सबसे नज़दीक: ${name} (लगभग ${km} km दूर)।`,
      errorDenied: "लोकेशन अनुमति नहीं मिली — नीचे दोनों शोरूम के Google Maps दिए गए हैं।",
      errorUnavailable: "इस डिवाइस/ब्राउज़र पर लोकेशन पता नहीं चल सकी — नीचे से शोरूम चुनें।",
      openMaps: "Google Maps खोलें ↗",
      directions: "रास्ता देखें ↗",
      reviewTitle: "पहले से हमारे ग्राहक हैं? Google पर रिव्यू दें",
      reviewSubtitle: "अपने नज़दीकी शोरूम के लिए अपना अनुभव साझा करें।",
      reviewDataBtn: "डाटा (हिसार) रिव्यू ↗",
      reviewRohtakBtn: "रोहतक रिव्यू ↗"
    },
    contact: {
      eyebrow: "संपर्क करें",
      heading: "आपको कौन-सा मॉडल पसंद आया?",
      subtitle: "प्रोडक्ट का नाम बताएं — हम आपको उसकी जानकारी देने में मदद करेंगे।",
      dataBranch: "डाटा (हिसार)",
      rohtakBranch: "रोहतक",
      whatsappCta: "WhatsApp पर ऑर्डर पूछें ↗",
      whatsappMsg: "नमस्ते दादा लाई, मुझे ऑर्डर करना है।",
      socialHeading: "सोशल मीडिया पर जुड़ें"
    },
    footer: {
      brand: "दादा लाई",
      tagline: "परंपरा और मजबूती",
      locations: "डाटा (हिसार) · रोहतक",
      copyright: (year: number) => `© ${year} Dada Laai. सभी अधिकार सुरक्षित।`
    },
    detail: {
      back: "← सभी प्रोडक्ट",
      material: "मटेरियल",
      size: "साइज",
      weight: "वजन",
      warranty: "वारंटी",
      askOnPhone: "फोन पर पूछें",
      whatsappCta: "इस प्रोडक्ट के लिए WhatsApp करें ↗",
      callCta: "डाटा (हिसार) · 99923-42590",
      callRohtakCta: "रोहतक · 83978-19191",
      shareBtn: "लिंक शेयर / कॉपी करें",
      copiedBtn: "लिंक कॉपी हो गया ✓",
      galleryAria: "प्रोडक्ट फोटो चुनें",
      relatedEyebrow: "और विकल्प देखें",
      relatedHeading: "अन्य प्रोडक्ट भी देखें",
      cityLabel: "आपका गांव / शहर (वैकल्पिक)",
      cityPlaceholder: "जैसे: हिसार, रोहतक, हांसी...",
      whatsappMsg: (name: string, city?: string) => {
        const cleanCity = city?.trim();
        return cleanCity
          ? `नमस्ते दादा लाई, मुझे "${name}" की कीमत और उपलब्धता जाननी है। शहर/गांव: ${cleanCity}`
          : `नमस्ते दादा लाई, मुझे "${name}" की कीमत और उपलब्धता जाननी है।`;
      },
      disclaimer: "कीमत, स्टॉक, स्पेसिफिकेशन, वारंटी और डिलीवरी की पुष्टि ऑर्डर से पहले विक्रेता से करें।"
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
      title: "दादा लाई सहायक",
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
      welcome: "नमस्ते जी! मैं दादा लाई का प्रोडक्ट सहायक हूँ। आप पलंग, खाट, खटोला, पीढ़ा, लड्डू गोपाल जी के झूले या शोरूम लोकेशन के बारे में लिखकर या माइक दबाकर पूछ सकते हैं।",
      welcomeSpeech: "नमस्ते जी! मैं दादा लाई का प्रोडक्ट सहायक हूँ। आप पलंग, खाट, खटोला, पीढ़ा या लड्डू गोपाल जी के झूले के बारे में बोलकर या लिखकर पूछ सकते हैं।",
      quickChips: [
        "स्पेशल पलंग दिखाओ",
        "हल्की खाट या खटोला",
        "लड्डू गोपाल जी का झूला",
        "शोरूम लोकेशन और नंबर"
      ]
    }
  },
  en: {
    skipLink: "Skip to main content",
    brandMark: "Dada",
    brandName: "Dada Laai",
    brandTagline: "Tradition & Strength",
    brandAria: "Dada Laai home",
    nav: {
      home: "Home",
      collections: "Collections",
      about: "About Us",
      locations: "Locations",
      contact: "Contact"
    },
    headerCtaShort: "WhatsApp",
    headerCtaTail: " Chat",
    headerWhatsappMsg: "Hello Dada Laai, I would like information about your products.",
    floatingWhatsappAria: "Contact on WhatsApp",
    floatingWhatsappMsg: "Hello Dada Laai, I need some information.",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    langGroupAria: "Select language",
    langShortHi: "हिं",
    langFullHi: "हिंदी",
    langEn: "EN",
    callShort: "Data: 99923-42590",
    callRohtakShort: "Rohtak: 83978-19191",
    askWhatsapp: "Ask on WhatsApp ↗",
    hero: {
      kicker: "Village roots, modern craftsmanship",
      titleLine1: "Strength from Dada's era,",
      titleLine2: "style for today's home.",
      subtitle: "Special palangs, khats, khatolas, pidas, and Laddu Gopal Ji cradles & khatolas — pick a model and talk to us directly.",
      primaryCta: "Explore Collection",
      secondaryCta: "Talk to Us",
      secondaryWhatsappMsg: "Hello Dada Laai, I would like details about your products.",
      trust: "Current pricing, availability and order help over phone",
      imageAlt: "Dada Laai special palang and khat collection",
      stampTitle: "Dada Laai",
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
      { num: "03", label: "Laddu Gopal Ji", category: "लड्डू गोपाल जी" },
      { num: "04", label: "Pida", category: "पीढ़ा" }
    ],
    intro: {
      symbol: "Dada Laai",
      eyebrow: "Ram Ram Ji 🙏",
      heading: "Welcome to Dada Laai",
      body: "Traditional style paired with everyday durability. Browse furniture models suited to your needs and reach out directly to our team for verified details."
    },
    featured: {
      eyebrow: "Popular Picks",
      heading: "Featured Dada Laai Products",
      subtitle: "Selected customer-favourite models — open any item for full details.",
      link: "View all products ↗"
    },
    catalog: {
      eyebrow: "Dada Laai Collection",
      heading: "Browse Our Collection",
      subtitle: "Dimensions, weight, and material details for every model in one place.",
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
      note: "Note: Size and weight details match each product photo. Confirm current pricing, colour options, and delivery over phone or WhatsApp before ordering."
    },
    card: {
      askPrice: "Ask for Price",
      enquire: "Enquire ↗",
      whatsappAria: (name: string) => `Ask about ${name} on WhatsApp`,
      whatsappMsg: (name: string) => `Hello Dada Laai, I would like details about "${name}".`
    },
    why: {
      eyebrow: "Why Choose Dada Laai?",
      headingLine1: "Get complete clarity",
      headingLine2: "before you buy.",
      subtitle: "We want you to choose the right model, size, and budget — so you can speak with us directly about any item.",
      points: [
        { num: "01", title: "Clear Model Details", body: "View material, weight, and size specifications at a glance." },
        { num: "02", title: "Direct Conversation", body: "Ask questions directly on phone or WhatsApp." },
        { num: "03", title: "Verify Before Ordering", body: "Confirm pricing, warranty, and delivery details upfront." }
      ]
    },
    locations: {
      eyebrow: "Our Locations",
      heading: "Find Your Nearest Dada Laai Showroom",
      subtitle: "Tap either map card to open exact Google Maps location or turn-by-turn directions.",
      detectBtn: "Detect Nearest Showroom",
      detectingBtn: "Detecting your location...",
      nearestBadge: "Nearest",
      distanceAway: (km: number) => `~${km} km away`,
      detectedMsg: (name: string, km: number) => `Closest showroom to you: ${name} (~${km} km away).`,
      errorDenied: "Location access was denied — choose either showroom map below.",
      errorUnavailable: "Could not detect location on this device/browser — choose a showroom below.",
      openMaps: "Open in Google Maps ↗",
      directions: "Directions ↗",
      reviewTitle: "Already visited us? Review Dada Laai on Google",
      reviewSubtitle: "Share your feedback for your nearest showroom.",
      reviewDataBtn: "Review Data (Hisar) ↗",
      reviewRohtakBtn: "Review Rohtak ↗"
    },
    contact: {
      eyebrow: "Contact Us",
      heading: "Which model caught your eye?",
      subtitle: "Tell us the product name — we will help you with full details.",
      dataBranch: "Data (Hisar)",
      rohtakBranch: "Rohtak",
      whatsappCta: "Enquire on WhatsApp ↗",
      whatsappMsg: "Hello Dada Laai, I would like to place an order.",
      socialHeading: "Follow us on social"
    },
    footer: {
      brand: "Dada Laai",
      tagline: "Tradition & Strength",
      locations: "Data (Hisar) · Rohtak",
      copyright: (year: number) => `© ${year} Dada Laai. All rights reserved.`
    },
    detail: {
      back: "← All Products",
      material: "Material",
      size: "Size",
      weight: "Weight",
      warranty: "Warranty",
      askOnPhone: "Ask over phone",
      whatsappCta: "Enquire for this Product on WhatsApp ↗",
      callCta: "Data (Hisar) · 99923-42590",
      callRohtakCta: "Rohtak · 83978-19191",
      shareBtn: "Share / Copy Link",
      copiedBtn: "Link Copied ✓",
      galleryAria: "Select product image",
      relatedEyebrow: "Explore More",
      relatedHeading: "More Products to Explore",
      cityLabel: "Your village / city (optional)",
      cityPlaceholder: "e.g., Hisar, Rohtak, Hansi...",
      whatsappMsg: (name: string, city?: string) => {
        const cleanCity = city?.trim();
        return cleanCity
          ? `Hello Dada Laai, I want to enquire about price and availability for "${name}". Village/City: ${cleanCity}`
          : `Hello Dada Laai, I want to enquire about price and availability for "${name}".`;
      },
      disclaimer: "Confirm price, stock, specifications, warranty, and delivery terms with the seller before ordering."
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
      title: "Dada Laai Assistant",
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
      welcome: "Namaste! I am the Dada Laai product assistant. Ask by voice or text about palangs, khats, khatolas, pidas, Laddu Gopal Ji items, or showroom locations.",
      welcomeSpeech: "Namaste! I am the Dada Laai product assistant. Ask by voice or text about our beds, khats, khatolas, or showroom locations.",
      quickChips: [
        "Show Special Palangs",
        "Lightweight Khat or Khatola",
        "Laddu Gopal Ji items",
        "Showroom locations & phone"
      ]
    }
  }
} as const;
