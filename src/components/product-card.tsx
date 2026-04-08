import Link from "next/link";
import type { Product } from "@/data/products";
import { StatusBadge } from "@/components/status-badge";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group bg-bg-card border border-white/5 rounded-xl p-6 hover:border-gold/30 transition-all duration-300 hover:-translate-y-1 block"
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-3xl">{product.icon}</span>
        <StatusBadge status={product.status} />
      </div>
      <h3 className="text-lg font-bold mb-1 group-hover:text-gold transition-colors">
        {product.name}
      </h3>
      <p className="text-text-secondary text-sm">{product.tagline}</p>
    </Link>
  );
}
