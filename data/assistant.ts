import { Language, Product, getLocalizedProduct, products } from "@/data/products";

export type AssistantResponse = {
  text: string;
  speechText: string;
  products: Product[];
  showLocations?: boolean;
  showContacts?: boolean;
  suggestions: string[];
};

type KeywordGroup = {
  terms: string[];
  score: (p: Product) => boolean;
};

const GROUPS: KeywordGroup[] = [
  {
    terms: ["पलंग", "बेड", "palang", "bed", "golden", "गोल्डन", "304"],
    score: (p) => p.category === "स्पेशल पलंग" || p.slug.includes("palang")
  },
  {
    terms: ["खाट", "खटिया", "चारपाई", "khat", "charpai", "cot"],
    score: (p) => p.category === "खाट"
  },
  {
    terms: ["खटोला", "खटौला", "khatola"],
    score: (p) => p.category === "खटोला" || p.slug.includes("khatola")
  },
  {
    terms: ["पीढ़ा", "पीढा", "स्टूल", "pida", "peetha", "stool", "बैठने"],
    score: (p) => p.category === "पीढ़ा"
  },
  {
    terms: ["लड्डू", "गोपाल", "कान्हा", "कृष्ण", "झूला", "laddu", "gopal", "jhula", "swing", "cradle"],
    score: (p) => p.category === "लड्डू गोपाल जी"
  },
  {
    terms: ["लोहा", "लोहे", "आयरन", "iron", "loha"],
    score: (p) => p.material.toLowerCase().includes("लोहा") || (p.en?.material.toLowerCase().includes("iron") ?? false)
  },
  {
    terms: ["स्टील", "जिंदल", "202", "steel", "jindal"],
    score: (p) =>
      p.material.toLowerCase().includes("स्टील") || (p.en?.material.toLowerCase().includes("steel") ?? false)
  }
];

function summarizeProductForSpeech(product: Product, lang: Language): string {
  const loc = getLocalizedProduct(product, lang);
  if (lang === "en") {
    const parts = [loc.name];
    if (loc.size) parts.push(`size ${loc.size}`);
    if (product.weight) parts.push(`weight ${product.weight}`);
    parts.push(`material ${loc.material}`);
    return parts.join(", ") + ".";
  }
  const parts = [loc.name];
  if (loc.size) parts.push(`साइज ${loc.size}`);
  if (product.weight) parts.push(`वजन ${product.weight}`);
  parts.push(`मटेरियल ${loc.material}`);
  return parts.join(", ") + "।";
}

export function buildAssistantReply(rawQuery: string, lang: Language): AssistantResponse {
  const query = rawQuery.trim();
  const q = query.toLowerCase();

  const defaultSuggestions =
    lang === "en"
      ? ["Special Palang", "Steel Khat", "Laddu Gopal Ji", "Showroom locations"]
      : ["स्पेशल पलंग", "स्टील की खाट", "लड्डू गोपाल जी", "शोरूम लोकेशन"];

  if (!query) {
    return {
      text:
        lang === "en"
          ? "Please type or speak what you are looking for — like a palang, khat, khatola, pida, or showroom address."
          : "कृपया लिखें या बोलें कि आप क्या ढूंढ रहे हैं — जैसे पलंग, खाट, खटोला, पीढ़ा या शोरूम का पता।",
      speechText:
        lang === "en"
          ? "Please tell me what product or showroom detail you are looking for."
          : "कृपया बताएं कि आपको कौन-सा प्रोडक्ट या जानकारी चाहिए।",
      products: [],
      suggestions: defaultSuggestions
    };
  }

  const wantsLocation = [
    "लोकेशन", "पता", "शोरूम", "दुकान", "कहां", "मैप", "रोहतक", "हिसार", "डाटा",
    "location", "address", "where", "map", "showroom", "rohtak", "hisar", "data", "direction"
  ].some((t) => q.includes(t));

  const wantsContact = [
    "नंबर", "फोन", "कॉल", "संपर्क", "व्हाट्सएप", "ऑर्डर", "बात",
    "number", "phone", "call", "contact", "whatsapp", "order"
  ].some((t) => q.includes(t));

  const wantsPriceOrPolicy = [
    "कीमत", "दाम", "रेट", "प्राइस", "कितने", "वारंटी", "गारंटी", "डिलीवरी",
    "price", "cost", "rate", "how much", "warranty", "guarantee", "delivery"
  ].some((t) => q.includes(t));

  const wantsLight = ["हल्का", "हल्की", "छोटा", "छोटी", "कम वजन", "light", "lightweight", "small", "compact"].some(
    (t) => q.includes(t)
  );
  const wantsHeavy = ["भारी", "मजबूत", "बड़ा", "बड़ी", "heavy", "strong", "big", "large"].some((t) =>
    q.includes(t)
  );

  // Score products by matching keyword groups and direct text tokens.
  const scored = products.map((product) => {
    let score = 0;
    for (const group of GROUPS) {
      if (group.terms.some((term) => q.includes(term)) && group.score(product)) {
        score += 3;
      }
    }
    const haystack = [
      product.name,
      product.category,
      product.material,
      product.size ?? "",
      product.weight ?? "",
      product.en?.name ?? "",
      product.en?.category ?? "",
      product.en?.material ?? "",
      product.en?.size ?? ""
    ]
      .join(" ")
      .toLowerCase();

    for (const token of q.split(/\s+/).filter((w) => w.length >= 2)) {
      if (haystack.includes(token)) {
        score += 2;
      }
    }

    if (wantsLight && (product.weightKg ?? 99) <= 14) score += 2;
    if (wantsHeavy && (product.weightKg ?? 0) >= 20) score += 2;

    return { product, score };
  });

  let matched = scored
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.product);

  // Numeric weight match (e.g., "24", "14 kg")
  const weightNumMatch = q.match(/\b(\d{1,2}(?:\.\d+)?)\s*(?:kg|किलो)?\b/);
  if (matched.length === 0 && weightNumMatch) {
    const targetKg = Number.parseFloat(weightNumMatch[1]);
    if (!Number.isNaN(targetKg)) {
      matched = [...products]
        .sort((a, b) => Math.abs((a.weightKg ?? 0) - targetKg) - Math.abs((b.weightKg ?? 0) - targetKg))
        .slice(0, 3);
    }
  }

  if (wantsLight && matched.length > 0) {
    matched = [...matched].sort((a, b) => (a.weightKg ?? 99) - (b.weightKg ?? 99));
  } else if (wantsHeavy && matched.length > 0) {
    matched = [...matched].sort((a, b) => (b.weightKg ?? 0) - (a.weightKg ?? 0));
  }

  // Location / Contact intent with no specific product requested
  if ((wantsLocation || wantsContact) && matched.length === 0) {
    if (lang === "en") {
      return {
        text: "Dada Laai has two showrooms: Data (Hisar) — call 99923-42590, and Rohtak — call 83978-19191. You can open Google Maps or message directly on WhatsApp.",
        speechText:
          "Dada Laai has two showrooms. Data Hisar, phone 9 9 9 2 3, 4 2 5 9 0. And Rohtak, phone 8 3 9 7 8, 1 9 1 9 1.",
        products: [],
        showLocations: true,
        showContacts: true,
        suggestions: ["Show Special Palangs", "Steel Khatola", "Laddu Gopal Ji"]
      };
    }
    return {
      text: "दादा लाई के दो शोरूम हैं: डाटा (हिसार) — 99923-42590, और रोहतक — 83978-19191। आप नीचे से सीधे Google Maps खोल सकते हैं या WhatsApp पर बात कर सकते हैं।",
      speechText:
        "दादा लाई के दो शोरूम हैं। डाटा हिसार, नंबर 99923 42590। और रोहतक, नंबर 83978 19191।",
      products: [],
      showLocations: true,
      showContacts: true,
      suggestions: ["स्पेशल पलंग", "स्टील का खटोला", "लड्डू गोपाल जी"]
    };
  }

  // Price / Warranty / Delivery intent
  if (wantsPriceOrPolicy && matched.length === 0) {
    const featured = products.filter((p) => p.featured).slice(0, 3);
    if (lang === "en") {
      return {
        text: "Current prices, warranty, and delivery details are confirmed directly by phone or WhatsApp according to your chosen model and city. Here are our popular models — open any item to enquire:",
        speechText:
          "Current prices, warranty, and delivery details are confirmed directly on phone or WhatsApp. You can pick any model below to ask directly.",
        products: featured,
        showContacts: true,
        suggestions: ["Iron Special Palang", "Special Golden Palang", "Showroom locations"]
      };
    }
    return {
      text: "मौजूदा कीमत, वारंटी और डिलीवरी की सही जानकारी मॉडल और आपके शहर के हिसाब से फोन या WhatsApp पर दी जाती है। हमारे कुछ मुख्य मॉडल नीचे देखें:",
      speechText:
        "कीमत, वारंटी और डिलीवरी की सही जानकारी फोन या व्हाट्सएप पर सीधे बताई जाती है। आप नीचे से कोई भी मॉडल चुनकर पूछ सकते हैं।",
      products: featured,
      showContacts: true,
      suggestions: ["लोहे का स्पेशल पलंग", "स्पेशल Golden पलंग", "शोरूम लोकेशन"]
    };
  }

  // Generic "show all products" intent
  const wantsAll = ["सभी", "सब", "प्रोडक्ट", "मॉडल", "दिखाओ", "all", "products", "models", "show", "catalog"].some(
    (t) => q.includes(t)
  );
  if (matched.length === 0 && wantsAll) {
    const top = products.slice(0, 4);
    const speechSummary = top.map((p) => summarizeProductForSpeech(p, lang)).join(" ");
    if (lang === "en") {
      return {
        text: `We have ${products.length} products across Special Palang, Khat, Khatola, Pida, and Laddu Gopal Ji items. Here are 4 highlights:`,
        speechText: `We have ${products.length} products. Here are the top picks: ${speechSummary}`,
        products: top,
        suggestions: ["Lightweight Khat or Khatola", "Laddu Gopal Ji items", "Showroom locations"]
      };
    }
    return {
      text: `हमारे पास कुल ${products.length} प्रोडक्ट उपलब्ध हैं — स्पेशल पलंग, खाट, खटोला, पीढ़ा और लड्डू गोपाल जी के झूले। इनमें से प्रमुख मॉडल ये हैं:`,
      speechText: `हमारे पास कुल ${products.length} प्रोडक्ट हैं। प्रमुख मॉडल हैं: ${speechSummary}`,
      products: top,
      suggestions: ["हल्की खाट या खटोला", "लड्डू गोपाल जी", "शोरूम लोकेशन"]
    };
  }

  // Matched products found
  if (matched.length > 0) {
    const topMatches = matched.slice(0, 4);
    const firstSpeech = summarizeProductForSpeech(topMatches[0], lang);
    const extraPriceNote =
      wantsPriceOrPolicy
        ? lang === "en"
          ? " Tap WhatsApp or call to confirm current price."
          : " कीमत जानने के लिए WhatsApp या कॉल करें।"
        : "";

    if (lang === "en") {
      return {
        text: `Found ${matched.length} matching model${matched.length > 1 ? "s" : ""} for "${query}":${extraPriceNote}`,
        speechText: `Found ${matched.length} matching ${matched.length > 1 ? "models" : "model"}. Top match: ${firstSpeech}${extraPriceNote}`,
        products: topMatches,
        showLocations: wantsLocation,
        showContacts: wantsContact || wantsPriceOrPolicy,
        suggestions: defaultSuggestions
      };
    }

    return {
      text: `"${query}" के लिए ${matched.length} प्रोडक्ट मिले:${extraPriceNote}`,
      speechText: `आपके लिए ${matched.length} प्रोडक्ट मिले हैं। सबसे सटीक मॉडल है ${firstSpeech}${extraPriceNote}`,
      products: topMatches,
      showLocations: wantsLocation,
      showContacts: wantsContact || wantsPriceOrPolicy,
      suggestions: defaultSuggestions
    };
  }

  // Fallback
  if (lang === "en") {
    return {
      text: `I could not find an exact match for "${query}". Try searching by type (palang, khat, khatola, pida, Laddu Gopal Ji) or pick an option below:`,
      speechText: "I could not find an exact match. Please pick a product category or ask for our showroom locations.",
      products: products.filter((p) => p.featured).slice(0, 2),
      suggestions: defaultSuggestions
    };
  }

  return {
    text: `"${query}" से मिलता-जुलता सीधा परिणाम नहीं मिला। कृपया पलंग, खाट, खटोला, पीढ़ा या लड्डू गोपाल जी लिखकर या बोलकर पूछें:`,
    speechText: "सीधा परिणाम नहीं मिला। कृपया पलंग, खाट, खटोला, पीढ़ा या शोरूम लोकेशन के बारे में पूछें।",
    products: products.filter((p) => p.featured).slice(0, 2),
    suggestions: defaultSuggestions
  };
}
