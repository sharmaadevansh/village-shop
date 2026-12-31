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
    terms: ["सजावट", "सजावटी", "मिनी", "झूला", "उपहार", "mini", "decor", "jhula", "swing", "cradle"],
    score: (p) => p.category === "सजावटी व झूला"
  },
  {
    terms: ["लोहा", "लोहे", "आयरन", "iron", "loha"],
    score: (p) =>
      p.material.toLowerCase().includes("आयरन") ||
      p.name.toLowerCase().includes("लोहे") ||
      (p.en?.material.toLowerCase().includes("iron") ?? false)
  },
  {
    terms: ["स्टील", "202", "steel", "stainless"],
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
      ? ["Special Palang", "Steel Khat", "Mini & Jhula", "Showroom locations"]
      : ["स्पेशल पलंग", "स्टील की खाट", "सजावटी व झूला", "शोरूम लोकेशन"];

  if (!query) {
    return {
      text:
        lang === "en"
          ? "Please type or speak what you are looking for — like a palang, khat, khatola, pida, or demo showroom address."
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
    "लोकेशन", "पता", "शोरूम", "दुकान", "कहां", "मैप", "शाखा", "उत्तरी", "दक्षिणी",
    "location", "address", "where", "map", "showroom", "branch", "north", "south", "direction"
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

  if ((wantsLocation || wantsContact) && matched.length === 0) {
    if (lang === "en") {
      return {
        text: "Demo branches for Chaupal Khat Ghar: North Branch (Demo) — 98000-00001, and South Branch (Demo) — 98000-00002. You can open the sample Google Maps links below.",
        speechText:
          "Chaupal Khat Ghar has two demo branches. North branch, 9 8 0 0 0, 0 0 0 0 1. And South branch, 9 8 0 0 0, 0 0 0 0 2.",
        products: [],
        showLocations: true,
        showContacts: true,
        suggestions: ["Show Special Palangs", "Steel Khatola", "Mini & Jhula"]
      };
    }
    return {
      text: "चौपाल खाट घर के दो डेमो शोरूम हैं: उत्तरी शाखा — 98000-00001, और दक्षिणी शाखा — 98000-00002। नीचे से डेमो मैप या WhatsApp प्रीव्यू खोलें।",
      speechText:
        "चौपाल खाट घर के दो डेमो शोरूम हैं। उत्तरी शाखा, नंबर 98000 00001। और दक्षिणी शाखा, नंबर 98000 00002।",
      products: [],
      showLocations: true,
      showContacts: true,
      suggestions: ["स्पेशल पलंग", "स्टील का खटोला", "सजावटी व झूला"]
    };
  }

  if (wantsPriceOrPolicy && matched.length === 0) {
    const featured = products.filter((p) => p.featured).slice(0, 3);
    if (lang === "en") {
      return {
        text: "Shown prices and warranty notes are sample showcase figures. Pick any model below to inspect specifications and preview the enquiry flow:",
        speechText:
          "Shown prices and warranty notes are sample showcase figures. You can pick any model below to inspect its details.",
        products: featured,
        showContacts: true,
        suggestions: ["Iron Special Palang", "Special Golden Palang", "Showroom locations"]
      };
    }
    return {
      text: "दिखाई गई कीमतें और वारंटी केवल पोर्टफोलियो डेमो सैंपल हैं। जानकारी देखने के लिए नीचे से कोई भी मॉडल चुनें:",
      speechText:
        "दिखाई गई कीमतें और वारंटी केवल डेमो सैंपल हैं। आप नीचे से कोई भी मॉडल चुनकर विवरण देख सकते हैं।",
      products: featured,
      showContacts: true,
      suggestions: ["लोहे का स्पेशल पलंग", "स्पेशल Golden पलंग", "शोरूम लोकेशन"]
    };
  }

  const wantsAll = ["सभी", "सब", "प्रोडक्ट", "मॉडल", "दिखाओ", "all", "products", "models", "show", "catalog"].some(
    (t) => q.includes(t)
  );
  if (matched.length === 0 && wantsAll) {
    const top = products.slice(0, 4);
    const speechSummary = top.map((p) => summarizeProductForSpeech(p, lang)).join(" ");
    if (lang === "en") {
      return {
        text: `We have ${products.length} showcase models across Special Palang, Khat, Khatola, Pida, and Mini & Jhula items. Here are 4 highlights:`,
        speechText: `We have ${products.length} showcase models. Here are the top picks: ${speechSummary}`,
        products: top,
        suggestions: ["Lightweight Khat or Khatola", "Mini & Jhula", "Showroom locations"]
      };
    }
    return {
      text: `हमारे पास कुल ${products.length} डेमो मॉडल उपलब्ध हैं — स्पेशल पलंग, खाट, खटोला, पीढ़ा और सजावटी झूले। प्रमुख मॉडल नीचे देखें:`,
      speechText: `हमारे पास कुल ${products.length} मॉडल हैं। प्रमुख मॉडल हैं: ${speechSummary}`,
      products: top,
      suggestions: ["हल्की खाट या खटोला", "सजावटी व झूला", "शोरूम लोकेशन"]
    };
  }

  if (matched.length > 0) {
    const topMatches = matched.slice(0, 4);
    const firstSpeech = summarizeProductForSpeech(topMatches[0], lang);
    const extraPriceNote =
      wantsPriceOrPolicy
        ? lang === "en"
          ? " Open a card to see sample price and specs."
          : " सैंपल कीमत और विवरण देखने के लिए कार्ड खोलें।"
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

  if (lang === "en") {
    return {
      text: `I could not find an exact match for "${query}". Try searching by type (palang, khat, khatola, pida, jhula) or pick an option below:`,
      speechText: "I could not find an exact match. Please pick a product category or ask for demo showroom locations.",
      products: products.filter((p) => p.featured).slice(0, 2),
      suggestions: defaultSuggestions
    };
  }

  return {
    text: `"${query}" से मिलता-जुलता सीधा परिणाम नहीं मिला। कृपया पलंग, खाट, खटोला, पीढ़ा या झूला लिखकर या बोलकर पूछें:`,
    speechText: "सीधा परिणाम नहीं मिला। कृपया पलंग, खाट, खटोला, पीढ़ा या शोरूम लोकेशन के बारे में पूछें।",
    products: products.filter((p) => p.featured).slice(0, 2),
    suggestions: defaultSuggestions
  };
}
