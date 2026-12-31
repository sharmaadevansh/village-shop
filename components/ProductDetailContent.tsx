"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import { PhoneIcon, ShareIcon } from "@/components/Icons";
import ProductCard from "@/components/ProductCard";
import {
  Product,
  formatPrice,
  getLocalizedProduct,
  getProductGallery,
  products
} from "@/data/products";
import { useLanguage } from "@/components/LanguageProvider";
import { DEMO_CONTACT, buildWhatsAppHref } from "@/data/translations";

export default function ProductDetailContent({ product }: { product: Product }) {
  const { lang, t } = useLanguage();
  const localized = getLocalizedProduct(product, lang);
  const gallery = useMemo(() => getProductGallery(product), [product]);
  const [selectedImg, setSelectedImg] = useState(0);
  const [copied, setCopied] = useState(false);
  const [city, setCity] = useState("");

  const related = useMemo(() => {
    const others = products.filter((p) => p.slug !== product.slug);
    const sameCategory = others.filter((p) => p.category === product.category);
    const differentCategory = others.filter((p) => p.category !== product.category);
    return [...sameCategory, ...differentCategory].slice(0, 4);
  }, [product.slug, product.category]);

  useEffect(() => {
    setSelectedImg(0);
    setCopied(false);
  }, [product.slug]);

  useEffect(() => {
    document.title = lang === "en" ? `${localized.name} | Chaupal Khat Ghar` : `${localized.name} | चौपाल खाट घर`;
  }, [lang, localized.name]);

  const priceLabel = product.price !== undefined ? formatPrice(product.price) : t.card.askPrice;

  const handleShare = async () => {
    const url = window.location.href;
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: localized.name,
          text: `${localized.name} — ${priceLabel}`,
          url
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failures in restricted browser environments.
    }
  };

  const whatsappHref = buildWhatsAppHref(t.detail.whatsappMsg(localized.name, city));
  const activeImage = gallery[selectedImg] ?? product.image;

  return (
    <>
      <main id="main-content" className="detail-page">
        <Link href="/#collections" className="back-link">{t.detail.back}</Link>
        <div className="detail-layout">
          <div className="detail-media">
            <div className="detail-image">
              <Image
                src={activeImage}
                alt={localized.name}
                fill
                priority
                sizes="(max-width: 900px) 92vw, 520px"
              />
            </div>
            {gallery.length > 1 && (
              <div className="detail-thumbs" role="group" aria-label={t.detail.galleryAria}>
                {gallery.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setSelectedImg(i)}
                    className={i === selectedImg ? "active" : ""}
                    aria-pressed={i === selectedImg}
                  >
                    <Image src={src} alt={`${localized.name} (${i + 1})`} fill sizes="84px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="detail-copy">
            <div className="detail-top-row">
              <span className="eyebrow">{localized.category}</span>
              <span className="detail-brand-badge">
                <Image src="/logo.png" alt="" width={24} height={24} />
                <span>{t.brandName}</span>
              </span>
            </div>
            <h1>{localized.name}</h1>
            <p className="detail-price">{priceLabel}</p>
            <p>{localized.description}</p>
            <div className="spec-table">
              <div><span>{t.detail.material}</span><b>{localized.material}</b></div>
              <div><span>{t.detail.size}</span><b>{localized.size ?? t.detail.askOnPhone}</b></div>
              <div><span>{t.detail.weight}</span><b>{product.weight ?? t.detail.askOnPhone}</b></div>
              <div><span>{t.detail.warranty}</span><b>{localized.warranty ?? t.detail.askOnPhone}</b></div>
            </div>
            <div className="detail-actions">
              <label className="detail-city-field">
                <span>{t.detail.cityLabel}</span>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder={t.detail.cityPlaceholder}
                />
              </label>
              <a className="button-primary detail-cta" href={whatsappHref} target="_blank" rel="noreferrer">
                {t.detail.whatsappCta}
              </a>
              <div className="detail-call-row">
                <a className="button-secondary" href={DEMO_CONTACT.primaryTel}>
                  <PhoneIcon /> {t.detail.callCta}
                </a>
                <a className="button-secondary" href={DEMO_CONTACT.secondaryTel}>
                  <PhoneIcon /> {t.detail.callBranch2Cta}
                </a>
              </div>
              <button type="button" className="share-btn" onClick={handleShare}>
                <ShareIcon /> {copied ? t.detail.copiedBtn : t.detail.shareBtn}
              </button>
            </div>
            <p className="detail-disclaimer">{t.detail.disclaimer}</p>
          </div>
        </div>

        <section className="related-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">{t.detail.relatedEyebrow}</span>
              <h2>{t.detail.relatedHeading}</h2>
            </div>
            <Link className="text-link" href="/#collections">{t.featured.link}</Link>
          </div>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
