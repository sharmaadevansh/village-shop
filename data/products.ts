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
  "लड्डू गोपाल जी",
  "पीढ़ा"
];

export const categoryLabels: Record<string, Record<Language, string>> = {
  "सभी उत्पाद": { hi: "सभी उत्पाद", en: "All Products" },
  "स्पेशल पलंग": { hi: "स्पेशल पलंग", en: "Special Palang" },
  "खाट": { hi: "खाट", en: "Khat" },
  "खटोला": { hi: "खटोला", en: "Khatola" },
  "लड्डू गोपाल जी": { hi: "लड्डू गोपाल जी", en: "Laddu Gopal Ji" },
  "पीढ़ा": { hi: "पीढ़ा", en: "Pida" }
};

export const products: Product[] = [
  {
    slug: "iron-special-palang",
    name: "लोहे का स्पेशल पलंग",
    category: "स्पेशल पलंग",
    material: "लोहा (मजबूत मेटल फ्रेम)",
    weight: "24 kg",
    weightKg: 24,
    size: "6 फुट 5 इंच × 3 फुट 5 इंच",
    image: "/images/products/iron-special-palang.jpg",
    description:
      "मजबूत लोहे का फ्रेम, आकर्षक डिज़ाइन वाले पाये और पीले-काले पैटर्न वाली बुनी सतह के साथ स्पेशल पलंग।",
    featured: true,
    en: {
      name: "Iron Special Palang",
      category: "Special Palang",
      material: "Iron (Sturdy Metal Frame)",
      size: "6 ft 5 in × 3 ft 5 in",
      description:
        "Special palang with a sturdy iron frame, decorative legs, and traditional yellow-black geometric weave."
    }
  },
  {
    slug: "special-golden-palang",
    name: "स्पेशल Golden पलंग",
    category: "स्पेशल पलंग",
    material: "जिंदल स्टील 304",
    weight: "28 kg",
    weightKg: 28,
    size: "6 फुट 6 इंच × 3 फुट 6 इंच",
    image: "/images/products/special-golden-palang.jpg",
    description:
      "जिंदल स्टील 304 में बना स्पेशल गोल्डन फिनिश पलंग, मजबूत पाये और पारंपरिक पैटर्न बुनाई के साथ।",
    featured: true,
    en: {
      name: "Special Golden Palang",
      category: "Special Palang",
      material: "Jindal Steel 304",
      size: "6 ft 6 in × 3 ft 6 in",
      description:
        "Special golden-finish palang built in Jindal Steel 304 with turned legs and traditional diamond weave."
    }
  },
  {
    slug: "iron-khat",
    name: "लोहे की खाट",
    category: "खाट",
    material: "लोहा",
    weight: "21 kg",
    weightKg: 21,
    size: "6 फुट × 3 फुट",
    image: "/images/products/iron-khat.jpg",
    description:
      "रोज़मर्रा के उपयोग के लिए मजबूत लोहे के फ्रेम और लाल-पीली आकर्षक बुनाई वाली पारंपरिक खाट।",
    featured: true,
    en: {
      name: "Iron Khat",
      category: "Khat",
      material: "Iron",
      size: "6 ft × 3 ft",
      description:
        "Traditional everyday khat crafted with a sturdy iron frame and red-gold woven surface."
    }
  },
  {
    slug: "steel-special-khatola",
    name: "स्टील का स्पेशल खटोला",
    category: "खटोला",
    material: "जिंदल स्टील 202",
    weight: "14 kg",
    weightKg: 14,
    size: "5 फुट × 2 फुट 6 इंच",
    image: "/images/products/steel-special-khatola.jpg",
    description:
      "जिंदल स्टील 202 से बना स्पेशल खटोला — मजबूत फ्रेम, चमकदार स्टील फिनिश और आरामदायक बुनाई।",
    featured: true,
    en: {
      name: "Steel Special Khatola",
      category: "Khatola",
      material: "Jindal Steel 202",
      size: "5 ft × 2 ft 6 in",
      description:
        "Special khatola in Jindal Steel 202 featuring a polished steel frame and rich woven surface."
    }
  },
  {
    slug: "steel-khat",
    name: "स्टील की खाट",
    category: "खाट",
    material: "जिंदल स्टील 202",
    weight: "11 kg",
    weightKg: 11,
    size: "5 फुट 10 इंच × 2 फुट 10 इंच",
    image: "/images/products/steel-khat.jpg",
    description:
      "हल्की और टिकाऊ जिंदल स्टील 202 की खाट — साफ बुनाई और आसान रखरखाव के साथ।",
    en: {
      name: "Steel Khat",
      category: "Khat",
      material: "Jindal Steel 202",
      size: "5 ft 10 in × 2 ft 10 in",
      description:
        "Lightweight and durable Jindal Steel 202 khat with tight woven surface and easy handling."
    }
  },
  {
    slug: "steel-khatola",
    name: "स्टील का खटोला",
    category: "खटोला",
    material: "जिंदल स्टील 202",
    weight: "12.5 kg",
    weightKg: 12.5,
    size: "4 फुट 10 इंच × 2 फुट 5 इंच",
    image: "/images/products/steel-khatola.jpg",
    description:
      "कॉम्पैक्ट साइज में जिंदल स्टील 202 का खटोला, घर-आंगन और रोज़ाना बैठने-आराम के लिए उपयुक्त।",
    en: {
      name: "Steel Khatola",
      category: "Khatola",
      material: "Jindal Steel 202",
      size: "4 ft 10 in × 2 ft 5 in",
      description:
        "Compact Jindal Steel 202 khatola ideal for courtyards, seating, and everyday household use."
    }
  },
  {
    slug: "steel-pida",
    name: "स्टील का पीढ़ा",
    category: "पीढ़ा",
    material: "जिंदल स्टील 202",
    weight: "2.8 kg",
    weightKg: 2.8,
    size: "16 इंच × 8 इंच",
    image: "/images/products/steel-pida.jpg",
    description:
      "जिंदल स्टील 202 फ्रेम और मजबूत बुनाई वाला पारंपरिक पीढ़ा — हल्का और टिकाऊ।",
    en: {
      name: "Steel Pida",
      category: "Pida",
      material: "Jindal Steel 202",
      size: "16 in × 8 in",
      description:
        "Traditional woven pida built on a lightweight and durable Jindal Steel 202 frame."
    }
  },
  {
    slug: "laddu-gopal-khatola",
    name: "लड्डू गोपाल जी का खटोला",
    category: "लड्डू गोपाल जी",
    material: "मजबूत मेटल फ्रेम",
    weight: "1.7 kg",
    weightKg: 1.7,
    size: "14 इंच × 8.5 इंच",
    image: "/images/products/laddu-gopal-khatola.jpg",
    description:
      "लड्डू गोपाल जी के लिए सुंदर पीले-नीले रंग की बुनाई वाला छोटा विशेष खटोला।",
    en: {
      name: "Laddu Gopal Ji Ka Khatola",
      category: "Laddu Gopal Ji",
      material: "Sturdy Metal Frame",
      size: "14 in × 8.5 in",
      description:
        "Handcrafted miniature woven khatola in bright yellow and teal designed for Laddu Gopal Ji."
    }
  },
  {
    slug: "laddu-gopal-jhula",
    name: "लड्डू गोपाल जी का झूला",
    category: "लड्डू गोपाल जी",
    material: "मजबूत मेटल फ्रेम",
    weight: "4.4 kg",
    weightKg: 4.4,
    size: "10 इंच × 13 इंच",
    image: "/images/products/laddu-gopal-jhula.jpg",
    description:
      "लड्डू गोपाल जी के लिए मजबूत स्टैंड और रंग-बिरंगी बुनाई वाला आकर्षक झूला।",
    en: {
      name: "Laddu Gopal Ji Ka Jhula",
      category: "Laddu Gopal Ji",
      material: "Sturdy Metal Frame",
      size: "10 in × 13 in",
      description:
        "Sturdy miniature swing (jhula) with colourful woven seat crafted for Laddu Gopal Ji."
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
