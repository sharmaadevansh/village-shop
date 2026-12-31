"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Catalog from "@/components/Catalog";
import Footer from "@/components/Footer";
import HeroSlideshow from "@/components/HeroSlideshow";
import { FacebookIcon, InstagramIcon, PhoneIcon, YouTubeIcon } from "@/components/Icons";
import LocationsSection from "@/components/LocationsSection";
import ProductCard from "@/components/ProductCard";
import { useLanguage } from "@/components/LanguageProvider";
import { products } from "@/data/products";
import { DEMO_CONTACT, SITE_TITLES, SOCIAL_LINKS, buildWhatsAppHref } from "@/data/translations";

const featured = products.filter((p) => p.featured).slice(0, 4);

export default function HomeContent() {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("सभी उत्पाद");

  useEffect(() => {
    document.title = SITE_TITLES[lang];
  }, [lang]);

  const handleQuickCategory = (category: string) => {
    setActiveCategory(category);
    const el = document.getElementById("collections");
    if (el) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <>
      <main id="main-content">
        <section className="hero">
          <div className="hero-copy">
            <span className="hero-kicker"><i aria-hidden="true" /> {t.hero.kicker}</span>
            <h1>{t.hero.titleLine1}<br /><em>{t.hero.titleLine2}</em></h1>
            <p>{t.hero.subtitle}</p>
            <div className="hero-actions">
              <Link className="button-primary" href="#collections">{t.hero.primaryCta} <span>↓</span></Link>
              <a
                className="button-secondary"
                href={buildWhatsAppHref(t.hero.secondaryWhatsappMsg)}
                target="_blank"
                rel="noreferrer"
              >
                {t.hero.secondaryCta} ↗
              </a>
            </div>
            <div className="hero-trust"><span aria-hidden="true">✓</span> {t.hero.trust}</div>
          </div>

          <HeroSlideshow />
        </section>

        <section className="quick-strip" aria-label={t.quickStripAria}>
          {t.quickStrip.map((item) => (
            <Link
              key={item.num}
              href="#collections"
              onClick={() => handleQuickCategory(item.category)}
            >
              <b>{item.num}</b>
              <span>{item.label}</span>
            </Link>
          ))}
        </section>

        <section className="intro-band" id="about">
          <div className="intro-symbol">
            <Image src="/logo.png" alt={t.brandName} width={150} height={150} />
          </div>
          <div>
            <span className="eyebrow">{t.intro.eyebrow}</span>
            <h2>{t.intro.heading}</h2>
            <p>{t.intro.body}</p>
          </div>
        </section>

        <section className="featured-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">{t.featured.eyebrow}</span>
              <h2>{t.featured.heading}</h2>
              <p>{t.featured.subtitle}</p>
            </div>
            <Link
              className="text-link"
              href="#collections"
              onClick={() => handleQuickCategory("सभी उत्पाद")}
            >
              {t.featured.link}
            </Link>
          </div>
          <div className="product-grid">{featured.map((product) => <ProductCard key={product.slug} product={product} />)}</div>
        </section>

        <Catalog activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

        <section className="why-section">
          <div>
            <span className="eyebrow">{t.why.eyebrow}</span>
            <h2>{t.why.headingLine1}<br />{t.why.headingLine2}</h2>
            <p>{t.why.subtitle}</p>
          </div>
          <div className="why-list">
            {t.why.points.map((point) => (
              <article key={point.num}>
                <b>{point.num}</b>
                <div>
                  <h3>{point.title}</h3>
                  <p>{point.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <LocationsSection />

        <section className="contact-section" id="contact">
          <div className="contact-copy">
            <div className="contact-header">
              <Image src="/logo.png" alt="" width={54} height={54} className="contact-logo" />
              <div>
                <span className="eyebrow">{t.contact.eyebrow}</span>
                <h2>{t.contact.heading}</h2>
              </div>
            </div>
            <p>{t.contact.subtitle}</p>
          </div>
          <div className="contact-actions">
            <div className="contact-branches">
              <a className="contact-branch-btn" href={DEMO_CONTACT.primaryTel}>
                <PhoneIcon />
                <span>
                  <small>{t.contact.branch1}</small>
                  <b>{DEMO_CONTACT.primaryDisplay}</b>
                </span>
              </a>
              <a className="contact-branch-btn" href={DEMO_CONTACT.secondaryTel}>
                <PhoneIcon />
                <span>
                  <small>{t.contact.branch2}</small>
                  <b>{DEMO_CONTACT.secondaryDisplay}</b>
                </span>
              </a>
            </div>
            <a
              className="contact-wa-btn"
              href={buildWhatsAppHref(t.contact.whatsappMsg)}
              target="_blank"
              rel="noreferrer"
            >
              {t.contact.whatsappCta}
            </a>
          </div>
          <div className="contact-socials" aria-label={t.contact.socialHeading}>
            <span className="contact-social-label">{t.contact.socialHeading}</span>
            <div className="contact-social-links">
              <a className="contact-social-btn" href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer">
                <InstagramIcon />
                <span>
                  <b>Instagram</b>
                  <small>{t.contact.igHandle}</small>
                </span>
              </a>
              <a className="contact-social-btn" href={SOCIAL_LINKS.facebook} target="_blank" rel="noreferrer">
                <FacebookIcon />
                <span>
                  <b>Facebook</b>
                  <small>{t.contact.fbLabel}</small>
                </span>
              </a>
              <a className="contact-social-btn" href={SOCIAL_LINKS.youtube} target="_blank" rel="noreferrer">
                <YouTubeIcon />
                <span>
                  <b>YouTube</b>
                  <small>{t.contact.ytHandle}</small>
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
