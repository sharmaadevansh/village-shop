export type Language = "hi" | "en";

export type LocalizedProductFields = {
  name: string;
  category: string;
  material: string;
  size?: string;
  warranty?: string;
  description: string;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  material: string;
  price?: number;
  weight?: string;
  weightKg?: number;
  size?: string;
  warranty?: string;
  image: string;
  images?: string[];
  description: string;
  featured?: boolean;
  en?: LocalizedProductFields;
};

export const categories = [
  "सभी उत्पाद",
  "स्पेशल पलंग",
  "खाट",
  "खटोला",
  "सजावटी व झूला",
  "पीढ़ा"
];

export const categoryLabels: Record<string, Record<Language, string>> = {
  "सभी उत्पाद": { hi: "सभी उत्पाद", en: "All Products" },
  "स्पेशल पलंग": { hi: "स्पेशल पलंग", en: "Special Palang" },
  "खाट": { hi: "खाट", en: "Khat" },
  "खटोला": { hi: "खटोला", en: "Khatola" },
  "सजावटी व झूला": { hi: "सजावटी व झूला", en: "Mini & Jhula" },
  "पीढ़ा": { hi: "पीढ़ा", en: "Pida" }
};

export const products: Product[] = [
  {
    slug: "iron-special-palang",
    name: "लोहे का स्पेशल पलंग",
    category: "स्पेशल पलंग",
    material: "पाउडर-कोटेड आयरन",
    price: 18500,
    weight: "24 kg",
    weightKg: 24,
    size: "6 फुट 5 इंच × 3 फुट 5 इंच",
    warranty: "10 साल (डेमो विवरण)",
    image: "/images/products/iron-special-palang.jpg",
    description:
      "मजबूत आयरन फ्रेम, टर्न पाये और पीले-काले ज्यामितीय पैटर्न की बुनाई वाला पारंपरिक स्पेशल पलंग।",
    featured: true,
    en: {
      name: "Iron Special Palang",
      category: "Special Palang",
      material: "Powder-Coated Iron",
      size: "6 ft 5 in × 3 ft 5 in",
      warranty: "10 years (demo spec)",
      description:
        "Special palang featuring a heavy iron frame, turned posts, and traditional yellow-black geometric weave."
    }
  },
  {
    slug: "special-golden-palang",
    name: "स्पेशल Golden पलंग",
    category: "स्पेशल पलंग",
    material: "स्टेनलेस स्टील (304 ग्रेड)",
    price: 24000,
    weight: "28 kg",
    weightKg: 28,
    size: "6 फुट 6 इंच × 3 फुट 6 इंच",
    warranty: "15 साल (डेमो विवरण)",
    image: "/images/products/special-golden-palang.jpg",
    description:
      "गोल्डन फिनिश स्टेनलेस स्टील (304 ग्रेड) फ्रेम और बारीक हाथ की बुनाई वाला प्रीमियम पलंग मॉडल।",
    featured: true,
    en: {
      name: "Special Golden Palang",
      category: "Special Palang",
      material: "Stainless Steel (304 Grade)",
      size: "6 ft 6 in × 3 ft 6 in",
      warranty: "15 years (demo spec)",
      description:
        "Premium golden-finish 304-grade stainless steel palang with turned posts and hand-woven diamond pattern."
    }
  },
  {
    slug: "iron-khat",
    name: "लोहे की खाट",
    category: "खाट",
    material: "आयरन फ्रेम",
    price: 14500,
    weight: "21 kg",
    weightKg: 21,
    size: "6 फुट × 3 फुट",
    warranty: "10 साल (डेमो विवरण)",
    image: "/images/products/iron-khat.jpg",
    description:
      "रोज़मर्रा के इस्तेमाल के लिए मजबूत आयरन फ्रेम और लाल-सुनहरी बुनाई वाली पारंपरिक खाट।",
    featured: true,
    en: {
      name: "Iron Khat",
      category: "Khat",
      material: "Iron Frame",
      size: "6 ft × 3 ft",
      warranty: "10 years (demo spec)",
      description:
        "Traditional everyday khat crafted with a sturdy iron frame and red-gold woven surface."
    }
  },
  {
    slug: "steel-special-khatola",
    name: "स्टील का स्पेशल खटोला",
    category: "खटोला",
    material: "स्टेनलेस स्टील (202 ग्रेड)",
    price: 9800,
    weight: "14 kg",
    weightKg: 14,
    size: "5 फुट × 2 फुट 6 इंच",
    warranty: "10 साल (डेमो विवरण)",
    image: "/images/products/steel-special-khatola.jpg",
    description:
      "चमकदार स्टील फ्रेम और आरामदायक बुनाई के साथ आंगन और बरामदे के लिए उपयोगी स्पेशल खटोला।",
    featured: true,
    en: {
      name: "Steel Special Khatola",
      category: "Khatola",
      material: "Stainless Steel (202 Grade)",
      size: "5 ft × 2 ft 6 in",
      warranty: "10 years (demo spec)",
      description:
        "Special khatola built in polished 202-grade steel with crisp woven pattern for courtyard seating."
    }
  },
  {
    slug: "steel-khat",
    name: "स्टील की खाट",
    category: "खाट",
    material: "स्टेनलेस स्टील (202 ग्रेड)",
    price: 8200,
    weight: "11 kg",
    weightKg: 11,
    size: "5 फुट 10 इंच × 2 फुट 10 इंच",
    warranty: "10 साल (डेमो विवरण)",
    image: "/images/products/steel-khat.jpg",
    description:
      "हल्की और टिकाऊ स्टेनलेस स्टील खाट — कसी हुई बुनाई और आसान रखरखाव के साथ।",
    en: {
      name: "Steel Khat",
      category: "Khat",
      material: "Stainless Steel (202 Grade)",
      size: "5 ft 10 in × 2 ft 10 in",
      warranty: "10 years (demo spec)",
      description:
        "Lightweight and durable 202-grade steel khat with tight weave and low-maintenance finish."
    }
  },
  {
    slug: "steel-khatola",
    name: "स्टील का खटोला",
    category: "खटोला",
    material: "स्टेनलेस स्टील (202 ग्रेड)",
    price: 7500,
    weight: "12.5 kg",
    weightKg: 12.5,
    size: "4 फुट 10 इंच × 2 फुट 5 इंच",
    warranty: "10 साल (डेमो विवरण)",
    image: "/images/products/steel-khatola.jpg",
    description:
      "कॉम्पैक्ट साइज में स्टील का खटोला — कम जगह और रोज़ाना बैठने-आराम के लिए बेहतरीन।",
    en: {
      name: "Steel Khatola",
      category: "Khatola",
      material: "Stainless Steel (202 Grade)",
      size: "4 ft 10 in × 2 ft 5 in",
      warranty: "10 years (demo spec)",
      description:
        "Compact steel khatola ideal for smaller rooms, porches, and everyday household seating."
    }
  },
  {
    slug: "steel-pida",
    name: "स्टील का पीढ़ा",
    category: "पीढ़ा",
    material: "स्टेनलेस स्टील (202 ग्रेड)",
    price: 1400,
    weight: "2.8 kg",
    weightKg: 2.8,
    size: "16 इंच × 8 इंच",
    warranty: "5 साल (डेमो विवरण)",
    image: "/images/products/steel-pida.jpg",
    description:
      "हल्का, मजबूत और पारंपरिक रस्सी बुनाई वाला स्टेनलेस स्टील पीढ़ा।",
    en: {
      name: "Steel Pida",
      category: "Pida",
      material: "Stainless Steel (202 Grade)",
      size: "16 in × 8 in",
      warranty: "5 years (demo spec)",
      description:
        "Traditional woven pida stool crafted on a lightweight, sturdy stainless steel frame."
    }
  },
  {
    slug: "mini-decorative-khatola",
    name: "सजावटी मिनी खटोला",
    category: "सजावटी व झूला",
    material: "मजबूत मेटल फ्रेम",
    price: 950,
    weight: "1.7 kg",
    weightKg: 1.7,
    size: "14 इंच × 8.5 इंच",
    warranty: "डेमो जानकारी",
    image: "/images/products/mini-khatola.jpg",
    description:
      "पूजा घर, उपहार या घर की सजावट के लिए चमकीले रंगों में बुना हुआ छोटा खटोला।",
    en: {
      name: "Mini Decorative Khatola",
      category: "Mini & Jhula",
      material: "Sturdy Metal Frame",
      size: "14 in × 8.5 in",
      warranty: "Demo spec",
      description:
        "Handcrafted miniature woven khatola in bright colours for home altars, gifting, and decor."
    }
  },
  {
    slug: "decorative-jhula-stand",
    name: "हस्तनिर्मित मिनी झूला",
    category: "सजावटी व झूला",
    material: "मजबूत मेटल फ्रेम",
    price: 2200,
    weight: "4.4 kg",
    weightKg: 4.4,
    size: "10 इंच × 13 इंच",
    warranty: "डेमो जानकारी",
    image: "/images/products/jhula-stand.jpg",
    description:
      "संतुलित स्टैंड और रंगीन बुनाई वाली सीट के साथ सजावटी मिनी झूला।",
    en: {
      name: "Handcrafted Mini Jhula",
      category: "Mini & Jhula",
      material: "Sturdy Metal Frame",
      size: "10 in × 13 in",
      warranty: "Demo spec",
      description:
        "Balanced miniature swing stand with a vibrant woven seat for festive and home decor."
    }
  }
];

export const getLocalizedProduct = (product: Product, lang: Language): LocalizedProductFields => {
  if (lang === "en" && product.en) {
    return product.en;
  }
  return {
    name: product.name,
    category: product.category,
    material: product.material,
    size: product.size,
    warranty: product.warranty,
    description: product.description
  };
};

export const getCategoryLabel = (category: string, lang: Language) =>
  categoryLabels[category]?.[lang] ?? category;

export const getProductGallery = (product: Product): string[] => {
  const list = [product.image, ...(product.images ?? [])];
  return Array.from(new Set(list));
};

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);
