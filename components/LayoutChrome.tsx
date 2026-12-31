"use client";

import { WhatsAppIcon } from "@/components/Icons";
import { useLanguage } from "@/components/LanguageProvider";
import ProductAssistant from "@/components/ProductAssistant";

export function SkipLink() {
  const { t } = useLanguage();
  return (
    <a className="skip-link" href="#main-content">
      {t.skipLink}
    </a>
  );
}

export function FloatingWhatsApp() {
  const { t } = useLanguage();
  const href = `https://wa.me/919992342590?text=${encodeURIComponent(t.floatingWhatsappMsg)}`;

  return (
    <div className="floating-dock">
      <a
        className="floating-wa"
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={t.floatingWhatsappAria}
      >
        <WhatsAppIcon size={18} />
        <span>WhatsApp</span>
      </a>
      <ProductAssistant />
    </div>
  );
}
