import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Divisions } from "@/components/divisions";
import { ProductGrid } from "@/components/product-grid";
import { About } from "@/components/about";
import { TechStack } from "@/components/tech-stack";
import { ContactForm } from "@/components/contact-form";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Divisions />
        <ProductGrid />
        <About />
        <TechStack />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
