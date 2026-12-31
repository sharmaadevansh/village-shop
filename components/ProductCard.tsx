"use client";

import Link from "next/link";
import Image from "next/image";
import { Product, formatPrice, getLocalizedProduct } from "@/data/products";
import { useLanguage } from "@/components/LanguageProvider";

export default function ProductCard({ product }: { product: Product }) {
  const { lang, t } = useLanguage();
  const localized = getLocalizedProduct(product, lang);
  const message = encodeURIComponent(t.card.whatsappMsg(localized.name));
  const priceText = product.price !== undefined ? formatPrice(product.price) : t.card.askPrice;

  return (
    <article className="product-card">
      <Link href={`/products/${product.slug}`} className="product-image">
        <Image
          src={product.image}
          alt={localized.name}
          fill
          sizes="(max-width: 520px) 92vw, (max-width: 860px) 46vw, (max-width: 1140px) 31vw, 280px"
        />
      </Link>
      <div className="product-info">
        <div>
          <div className="product-meta-top">
            <p className="product-material">{localized.material}</p>
            <span className="card-category-pill">{localized.category}</span>
          </div>
          <h3><Link href={`/products/${product.slug}`}>{localized.name}</Link></h3>
          <p className="product-spec">{localized.size}{product.weight ? ` · ${product.weight}` : ""}</p>
        </div>
        <div className="product-bottom">
          <strong>{priceText}</strong>
          <a
            className="small-whatsapp"
            href={`https://wa.me/919992342590?text=${message}`}
            target="_blank"
            rel="noreferrer"
            aria-label={t.card.whatsappAria(localized.name)}
          >
            {t.card.enquire}
          </a>
        </div>
      </div>
    </article>
  );
}
