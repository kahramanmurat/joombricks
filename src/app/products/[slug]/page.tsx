import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { products } from "@/data/products";
import { StatusBadge } from "@/components/status-badge";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};

  return {
    title: `${product.name} - Joombricks`,
    description: product.tagline,
    openGraph: {
      title: `${product.name} - Joombricks`,
      description: product.tagline,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/#products"
            className="text-text-secondary hover:text-gold transition-colors text-sm mb-8 inline-block"
          >
            &larr; Back to all products
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-5xl">{product.icon}</span>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl md:text-4xl font-bold">
                  {product.name}
                </h1>
                <StatusBadge status={product.status} />
              </div>
              <p className="text-text-secondary text-lg mt-1">
                {product.tagline}
              </p>
            </div>
          </div>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gold mb-3">The Problem</h2>
            <p className="text-text-secondary leading-relaxed">
              {product.problem}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gold mb-3">The Solution</h2>
            <p className="text-text-secondary leading-relaxed">
              {product.solution}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gold mb-3">Key Features</h2>
            <ul className="space-y-3">
              {product.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-text-secondary"
                >
                  <span className="text-gold mt-1">&#9654;</span>
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-8">
            <div className="bg-bg-card border border-white/5 rounded-xl h-64 flex items-center justify-center">
              <p className="text-text-secondary text-sm">
                Product screenshot coming soon
              </p>
            </div>
          </section>

          {product.externalUrl ? (
            <a
              href={product.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gold text-bg font-semibold px-8 py-3 rounded-lg hover:bg-gold-hover transition-colors"
            >
              Try {product.name} &rarr;
            </a>
          ) : (
            <div className="bg-bg-card border border-gold/20 rounded-xl p-6 text-center">
              <p className="text-text-secondary mb-2">
                {product.name} is currently being built.
              </p>
              <p className="text-sm text-text-secondary">
                Interested?{" "}
                <Link
                  href="/#contact"
                  className="text-gold hover:text-gold-hover transition-colors"
                >
                  Get in touch
                </Link>{" "}
                to learn more or join the waitlist.
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
