"use client";

import { useMemo, useState } from "react";
import { categories, getCategoryLabel, products } from "@/data/products";
import { useLanguage } from "@/components/LanguageProvider";
import ProductCard from "@/components/ProductCard";

type SortMode = "featured" | "weight-asc" | "weight-desc";

type CatalogProps = {
  activeCategory?: string;
  onCategoryChange?: (category: string) => void;
};

export default function Catalog({ activeCategory, onCategoryChange }: CatalogProps) {
  const { lang, t } = useLanguage();
  const [internalCategory, setInternalCategory] = useState("सभी उत्पाद");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortMode>("featured");

  const active = activeCategory ?? internalCategory;
  const setActive = onCategoryChange ?? setInternalCategory;

  const visible = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = products.filter((p) => {
      const categoryMatch =
        active === "सभी उत्पाद" ||
        (active === "खाट और खटोला"
          ? p.category === "खाट" || p.category === "खटोला"
          : p.category === active);
      const searchable = [
        p.name,
        p.material,
        p.category,
        p.description,
        p.weight ?? "",
        p.size ?? "",
        p.en?.name ?? "",
        p.en?.material ?? "",
        p.en?.category ?? "",
        p.en?.size ?? "",
        p.en?.description ?? ""
      ]
        .join(" ")
        .toLowerCase();
      const searchMatch = normalizedQuery === "" || searchable.includes(normalizedQuery);
      return categoryMatch && searchMatch;
    });

    if (sortBy === "weight-asc") {
      return [...filtered].sort((a, b) => (a.weightKg ?? 0) - (b.weightKg ?? 0));
    }
    if (sortBy === "weight-desc") {
      return [...filtered].sort((a, b) => (b.weightKg ?? 0) - (a.weightKg ?? 0));
    }
    return filtered;
  }, [active, query, sortBy]);

  const resetFilters = () => {
    setActive("सभी उत्पाद");
    setQuery("");
    setSortBy("featured");
  };

  return (
    <section className="catalog-section" id="collections">
      <div className="section-heading">
        <div>
          <span className="eyebrow">{t.catalog.eyebrow}</span>
          <h2>{t.catalog.heading}</h2>
          <p>{t.catalog.subtitle}</p>
        </div>

        <div className="catalog-controls">
          <label className="search-box">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              inputMode="search"
              enterKeyHint="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.catalog.searchPlaceholder}
              aria-label={t.catalog.searchAria}
            />
            {query && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setQuery("")}
                aria-label={t.catalog.searchClearAria}
              >
                ×
              </button>
            )}
          </label>

          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortMode)}
            aria-label={t.catalog.sortLabel}
          >
            <option value="featured">{t.catalog.sortFeatured}</option>
            <option value="weight-asc">{t.catalog.sortWeightAsc}</option>
            <option value="weight-desc">{t.catalog.sortWeightDesc}</option>
          </select>
        </div>
      </div>

      <div className="catalog-toolbar">
        <div className="category-tabs" role="group" aria-label={t.catalog.categoriesAria}>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={active === category}
              onClick={() => setActive(category)}
              className={active === category ? "active" : ""}
            >
              {getCategoryLabel(category, lang)}
            </button>
          ))}
        </div>
        <span className="catalog-count" aria-live="polite">
          {t.catalog.showingCount(visible.length, products.length)}
        </span>
      </div>

      {active === "खाट और खटोला" && (
        <div className="combined-filter-chip">
          <span>{t.catalog.activeCombinedFilter}</span>
          <button type="button" onClick={() => setActive("सभी उत्पाद")}>
            {t.catalog.clearCombinedFilter}
          </button>
        </div>
      )}

      <div className="product-grid">
        {visible.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>

      {visible.length === 0 && (
        <div className="empty-state">
          <p>{t.catalog.emptyMessage}</p>
          <button type="button" className="button-secondary" onClick={resetFilters}>
            {t.catalog.resetButton}
          </button>
        </div>
      )}

      <p className="catalog-note">{t.catalog.note}</p>
    </section>
  );
}
