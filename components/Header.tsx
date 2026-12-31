"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { useLanguage } from "@/components/LanguageProvider";
import { DEMO_CONTACT, buildWhatsAppHref } from "@/data/translations";

type SectionKey = "home" | "about" | "collections" | "locations" | "contact";

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionKey>("home");

  const navItems: { key: SectionKey; href: string; label: string }[] = [
    { key: "home", href: "/", label: t.nav.home },
    { key: "collections", href: "/#collections", label: t.nav.collections },
    { key: "about", href: "/#about", label: t.nav.about },
    { key: "locations", href: "/#locations", label: t.nav.locations },
    { key: "contact", href: "/#contact", label: t.nav.contact }
  ];

  const whatsappHref = buildWhatsAppHref(t.headerWhatsappMsg);

  useEffect(() => {
    setMenuOpen(false);
    if (pathname.startsWith("/products/")) {
      setActiveSection("collections");
    } else if (pathname === "/") {
      setActiveSection("home");
    }
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 960) setMenuOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (menuOpen && headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      if (pathname !== "/") return;
      const offset = 130;
      const candidates: { key: SectionKey; id: string }[] = [
        { key: "contact", id: "contact" },
        { key: "locations", id: "locations" },
        { key: "collections", id: "collections" },
        { key: "about", id: "about" }
      ];
      let current: SectionKey = "home";
      for (const item of candidates) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = item.key;
          break;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [menuOpen, pathname]);

  return (
    <header ref={headerRef} className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="header-inner">
        <Link
          href="/"
          className="brand"
          aria-label={t.brandAria}
          onClick={() => {
            setMenuOpen(false);
            setActiveSection("home");
          }}
        >
          <span className="brand-mark">
            <Image src="/logo.png" alt="" width={44} height={44} priority />
          </span>
          <span className="brand-name">
            {t.brandName} <small>{t.brandTagline}</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={activeSection === item.key ? "is-active" : undefined}
              onClick={() => setActiveSection(item.key)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-controls">
          <a className="header-phone" href={DEMO_CONTACT.primaryTel} aria-label={t.callShort}>
            <PhoneIcon />
            <span>{DEMO_CONTACT.primaryDisplay}</span>
          </a>

          <a className="header-cta" href={whatsappHref} target="_blank" rel="noreferrer">
            <WhatsAppIcon size={16} />
            <span>
              {t.headerCtaShort}
              <span className="cta-long">{t.headerCtaTail}</span>
            </span>
          </a>

          <div className="lang-switch" role="group" aria-label={t.langGroupAria}>
            <button
              type="button"
              onClick={() => setLang("hi")}
              aria-pressed={lang === "hi"}
              className={lang === "hi" ? "active" : ""}
              lang="hi"
            >
              <span className="lang-label-full">{t.langFullHi}</span>
              <span className="lang-label-short">{t.langShortHi}</span>
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={lang === "en" ? "active" : ""}
              lang="en"
            >
              {t.langEn}
            </button>
          </div>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? t.menuClose : t.menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
          <div className="mobile-nav-list">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={activeSection === item.key ? "is-active" : undefined}
                onClick={() => {
                  setActiveSection(item.key);
                  setMenuOpen(false);
                }}
              >
                <span>{item.label}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
          <div className="mobile-nav-actions">
            <a href={DEMO_CONTACT.primaryTel} onClick={() => setMenuOpen(false)}>
              <PhoneIcon />
              <span>{t.callShort}</span>
            </a>
            <a href={DEMO_CONTACT.secondaryTel} onClick={() => setMenuOpen(false)}>
              <PhoneIcon />
              <span>{t.callBranch2Short}</span>
            </a>
            <a className="mobile-nav-wa" href={whatsappHref} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>
              <WhatsAppIcon size={16} />
              <span>{t.askWhatsapp}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
