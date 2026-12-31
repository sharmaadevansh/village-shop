import type { Metadata, Viewport } from "next";
import { DM_Sans, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { LanguageProvider } from "@/components/LanguageProvider";
import { FloatingWhatsApp, SkipLink } from "@/components/LayoutChrome";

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
  themeColor: "#354b35"
};

export const metadata: Metadata = {
  title: "दादा लाई | स्पेशल पलंग, खाट, खटोले और पीढ़े",
  description: "दादा लाई के स्पेशल पलंग, खाट, खटोले, पीढ़े और लड्डू गोपाल जी के झूले-खटोले देखें। जानकारी और ऑर्डर के लिए WhatsApp पर संपर्क करें।",
  metadataBase: new URL("https://www.dadalaai.com"),
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png"
  },
  openGraph: {
    type: "website",
    locale: "hi_IN",
    siteName: "दादा लाई | Dada Laai",
    title: "दादा लाई | स्पेशल पलंग, खाट, खटोले और पीढ़े",
    description: "स्पेशल पलंग, खाट, खटोले, पीढ़े और लड्डू गोपाल जी के झूले-खटोले देखें और सीधे WhatsApp पर पूछताछ करें।",
    images: [{ url: "/logo.png", width: 471, height: 471, alt: "दादा लाई" }]
  },
  twitter: {
    card: "summary",
    title: "दादा लाई | स्पेशल पलंग, खाट, खटोले और पीढ़े",
    description: "स्पेशल पलंग, खाट, खटोले, पीढ़े और लड्डू गोपाल जी के झूले-खटोले।",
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
