"use client";

import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <>
      <main id="main-content" className="not-found">
        <Image src="/logo.png" alt={t.brandName} width={88} height={88} className="not-found-logo" />
        <h1>{t.notFound.heading}</h1>
        <p>{t.notFound.body}</p>
        <Link className="button-primary" href="/">{t.notFound.backHome}</Link>
      </main>
      <Footer />
    </>
  );
}
