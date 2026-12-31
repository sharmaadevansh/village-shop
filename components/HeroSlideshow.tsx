"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice, getLocalizedProduct, products } from "@/data/products";
import { useLanguage } from "@/components/LanguageProvider";

const AUTOPLAY_MS = 4500;

export default function HeroSlideshow() {
  const { lang, t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const total = products.length;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || total <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, total, index]);

  const goPrev = () => setIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setIndex((prev) => (prev + 1) % total);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(diff) < 40) return;
    if (diff > 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  const currentProduct = products[index];
  const currentLocalized = getLocalizedProduct(currentProduct, lang);

  return (
    <div
      className="hero-stage"
      role="region"
      aria-roledescription="carousel"
      aria-label={t.hero.slideshowAria}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
      onKeyDown={handleKeyDown}
    >
      <div
        className="hero-visual"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="hero-photo">
          {products.map((product, i) => {
            const localized = getLocalizedProduct(product, lang);
            const active = i === index;
            return (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className={`hero-slide${active ? " is-active" : ""}`}
                aria-hidden={!active}
                tabIndex={active ? 0 : -1}
                aria-label={`${localized.name} — ${t.hero.viewProduct}`}
              >
                <Image
                  src={product.image}
                  alt={localized.name}
                  fill
                  priority={i === 0}
                  sizes="(max-width: 900px) 92vw, 45vw"
                />
              </Link>
            );
          })}

          <button
            type="button"
            className="hero-nav-btn prev"
            onClick={goPrev}
            aria-label={t.hero.prevSlide}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            className="hero-nav-btn next"
            onClick={goNext}
            aria-label={t.hero.nextSlide}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>

        <div className="hero-stamp" aria-hidden="true">
          <Image src="/logo.png" alt="" width={58} height={58} className="hero-stamp-logo" />
          <span>{t.hero.stampSub}</span>
        </div>

        <Link href={`/products/${currentProduct.slug}`} className="hero-caption">
          <b>{currentLocalized.name}</b>
          <span>
            {currentLocalized.category} ·{" "}
            {currentProduct.price !== undefined
              ? formatPrice(currentProduct.price)
              : currentProduct.weight ?? t.card.askPrice}{" "}
            · <em>{t.hero.viewProduct} ↗</em>
          </span>
        </Link>
      </div>

      <div className="hero-slideshow-bar">
        <div className="hero-dots" role="tablist" aria-label={t.hero.slideshowAria}>
          {products.map((product, i) => {
            const localized = getLocalizedProduct(product, lang);
            const active = i === index;
            return (
              <button
                key={product.slug}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={t.hero.goToSlide(localized.name)}
                title={localized.name}
                onClick={() => setIndex(i)}
                className={`hero-dot${active ? " active" : ""}`}
              />
            );
          })}
        </div>
        <span className="hero-slide-count" aria-live="polite">
          {t.hero.slideOf(index + 1, total)}
        </span>
      </div>
    </div>
  );
}
