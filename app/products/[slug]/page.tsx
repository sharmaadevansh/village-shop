import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailContent from "@/components/ProductDetailContent";
import { formatPrice, products } from "@/data/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) {
    return {};
  }

  const priceText = product.price !== undefined ? ` — ${formatPrice(product.price)}` : "";
  const title = `${product.name}${priceText} | चौपाल खाट घर`;
  const details = [product.material, product.size, product.weight].filter(Boolean).join(" · ");
  const description = details ? `${product.description} (${details})` : product.description;

  return {
    title,
    description,
    alternates: {
      canonical: `/products/${product.slug}`
    },
    openGraph: {
      type: "website",
      locale: "hi_IN",
      url: `/products/${product.slug}`,
      title,
      description,
      images: [
        {
          url: product.image,
          alt: product.name
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [product.image]
    }
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();
  return <ProductDetailContent product={product} />;
}
