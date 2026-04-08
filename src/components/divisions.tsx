import { ScrollReveal } from "@/components/scroll-reveal";

const divisions = [
  {
    title: "Joombricks AI",
    icon: "\u{1F916}",
    items: [
      "AI product development",
      "SaaS products",
      "Data engineering consulting",
      "AI agent development",
    ],
  },
  {
    title: "Joombricks Commerce",
    icon: "\u{1F6CD}\uFE0F",
    items: [
      "eBay reselling",
      "Amazon arbitrage",
      "Facebook Marketplace",
      "Product sourcing",
    ],
  },
];

export function Divisions() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Two Divisions, <span className="text-gold">One Mission</span>
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {divisions.map((div, i) => (
            <ScrollReveal key={div.title} delay={i * 0.15}>
              <div className="bg-bg-card border border-white/5 rounded-xl p-8 h-full">
                <div className="text-4xl mb-4">{div.icon}</div>
                <h3 className="text-xl font-bold mb-4">{div.title}</h3>
                <ul className="space-y-2">
                  {div.items.map((item) => (
                    <li
                      key={item}
                      className="text-text-secondary flex items-center gap-2"
                    >
                      <span className="text-gold text-sm">&#9654;</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
