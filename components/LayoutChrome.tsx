"use client";

import { WhatsAppIcon } from "@/components/Icons";
import { useLanguage } from "@/components/LanguageProvider";
import ProductAssistant from "@/components/ProductAssistant";
import { buildWhatsAppHref } from "@/data/translations";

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
  const href = buildWhatsAppHref(t.floatingWhatsappMsg);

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
