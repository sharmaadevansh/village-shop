import type { Metadata, Viewport } from "next";
import { DM_Sans, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { LanguageProvider } from "@/components/LanguageProvider";
import { FloatingWhatsApp, SkipLink } from "@/components/LayoutChrome";
import { DEMO_DOMAIN } from "@/data/translations";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans"
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  display: "swap",
  variable: "--font-noto-devanagari"
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#2f4832"
};

export const metadata: Metadata = {
  title: "चौपाल खाट घर | स्पेशल पलंग, खाट, खटोले और पीढ़े (डेमो)",
  description: "चौपाल खाट घर — पारंपरिक और आधुनिक खाट, स्पेशल पलंग, खटोले, पीढ़े और सजावटी झूले का हिंदी-प्रथम शोकेस डेमो।",
  metadataBase: new URL(DEMO_DOMAIN),
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png"
  },
  openGraph: {
    type: "website",
    locale: "hi_IN",
    siteName: "चौपाल खाट घर | Chaupal Khat Ghar",
    title: "चौपाल खाट घर | स्पेशल पलंग, खाट, खटोले और पीढ़े",
    description: "स्पेशल पलंग, खाट, खटोले, पीढ़े और सजावटी झूले — द्विभाषी (हिंदी/अंग्रेज़ी) मोबाइल-प्रथम शोकेस डेमो।",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "चौपाल खाट घर" }]
  },
  twitter: {
    card: "summary",
    title: "चौपाल खाट घर | स्पेशल पलंग, खाट, खटोले और पीढ़े",
    description: "स्पेशल पलंग, खाट, खटोले, पीढ़े और सजावटी झूले (पोर्टफोलियो शोकेस डेमो)।",
    images: ["/logo.png"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hi" className={`${dmSans.variable} ${notoDevanagari.variable}`}>
      <body>
        <LanguageProvider>
          <SkipLink />
          <Header />
          {children}
          <FloatingWhatsApp />
        </LanguageProvider>
      </body>
    </html>
  );
}
