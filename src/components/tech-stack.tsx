import { ScrollReveal } from "@/components/scroll-reveal";

const techItems = [
  { name: "Python", icon: "\u{1F40D}" },
  { name: "TypeScript", icon: "\u{1F4D8}" },
  { name: "Next.js", icon: "\u25B2" },
  { name: "React", icon: "\u269B\uFE0F" },
  { name: "FastAPI", icon: "\u26A1" },
  { name: "PostgreSQL", icon: "\u{1F418}" },
  { name: "OpenAI", icon: "\u{1F9E0}" },
  { name: "LangChain", icon: "\u{1F517}" },
  { name: "Vercel", icon: "\u25B2" },
  { name: "Docker", icon: "\u{1F433}" },
  { name: "Redis", icon: "\u{1F534}" },
  { name: "Tailwind CSS", icon: "\u{1F3A8}" },
];

export function TechStack() {
  return (
    <section id="tech" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Tech <span className="text-gold">Stack</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {techItems.map((tech, i) => (
            <ScrollReveal key={tech.name} delay={i * 0.05}>
              <div className="bg-bg-card border border-white/5 rounded-lg p-4 text-center hover:border-gold/30 transition-colors">
                <div className="text-2xl mb-2">{tech.icon}</div>
                <p className="text-xs text-text-secondary">{tech.name}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
