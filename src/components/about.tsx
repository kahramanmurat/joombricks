import { ScrollReveal } from "@/components/scroll-reveal";

export function About() {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            About <span className="text-gold">Joombricks</span>
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12">
          <ScrollReveal>
            <div className="bg-bg-card border border-white/5 rounded-xl p-8">
              <h3 className="text-xl font-bold mb-4 text-gold">The Company</h3>
              <p className="text-text-secondary leading-relaxed mb-4">
                Joombricks is an AI startup studio and e-commerce operation
                based in McLean, Virginia. We build production AI SaaS products
                that solve real business problems across healthcare, legal,
                finance, and retail.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Our approach is simple: identify painful, repetitive problems and
                build AI-powered tools that eliminate them. One company, multiple
                products, each focused on a specific industry need.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="bg-bg-card border border-white/5 rounded-xl p-8">
              <h3 className="text-xl font-bold mb-4 text-gold">The Founder</h3>
              <p className="text-text-secondary leading-relaxed mb-4">
                Data engineer and AI product builder with experience in building
                production data pipelines, machine learning systems, and
                full-stack SaaS applications.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {[
                  "Data Engineering",
                  "AI/ML",
                  "Full-Stack",
                  "Python",
                  "TypeScript",
                  "Cloud Architecture",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1 rounded-full border border-gold/30 text-gold"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
