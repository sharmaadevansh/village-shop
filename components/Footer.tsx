"use client";

import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import { SOCIAL_LINKS } from "@/data/translations";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Image src="/logo.png" alt="" width={44} height={44} className="footer-logo" />
          <div>
            <strong>{t.footer.brand}</strong>
            <span>{t.footer.tagline}</span>
          </div>
        </div>
        <p>{t.footer.locations}</p>
        <div className="footer-links">
          <a href="tel:+919992342590">99923-42590</a>
          <a href="tel:+918397819191">83978-19191</a>
          <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
          <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noreferrer">Facebook ↗</a>
          <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noreferrer">YouTube ↗</a>
        </div>
        <small>{t.footer.copyright(year)}</small>
      </div>
    </footer>
  );
}
