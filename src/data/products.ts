export type Product = {
  name: string;
  slug: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  status: "live" | "building" | "coming-soon";
  features: string[];
  externalUrl?: string;
  icon: string;
};

export const products: Product[] = [
  {
    name: "AgentIdeas",
    slug: "agentideas",
    tagline: "AI business idea generator",
    description:
      "Generate validated AI business ideas tailored to your skills, market, and budget. Powered by market research and competitive analysis.",
    problem:
      "Aspiring entrepreneurs waste months researching ideas that turn out to be unviable or already saturated.",
    solution:
      "AgentIdeas analyzes your background, target market, and competition to generate actionable business ideas with validation scores and go-to-market strategies.",
    status: "live",
    features: [
      "Personalized idea generation based on your skills and interests",
      "Market viability scoring with competitive analysis",
      "Go-to-market strategy for each idea",
      "Export business plans as PDF",
    ],
    externalUrl: "https://agentideas.app",
    icon: "\u{1F916}",
  },
  {
    name: "Prelegal",
    slug: "prelegal",
    tagline: "AI legal documents",
    description:
      "Generate professional legal documents -- NDAs, contracts, terms of service -- in minutes instead of hours.",
    problem:
      "Small businesses and freelancers pay hundreds per document or use generic templates that don't fit their needs.",
    solution:
      "Prelegal uses AI to draft customized legal documents based on your specific situation, jurisdiction, and requirements.",
    status: "building",
    features: [
      "NDA, contract, and ToS generation",
      "Jurisdiction-aware legal language",
      "Plain-English explanations of clauses",
      "Export as PDF or Word",
    ],
    icon: "\u2696\uFE0F",
  },
  {
    name: "FinAlly",
    slug: "finally",
    tagline: "AI trading assistant",
    description:
      "Real-time market analysis and trading signals powered by AI. Track portfolios, analyze trends, and make informed decisions.",
    problem:
      "Retail traders lack the tools and data analysis capabilities that institutional traders take for granted.",
    solution:
      "FinAlly provides AI-powered market analysis, pattern recognition, and portfolio tracking in a simple interface designed for individual traders.",
    status: "building",
    features: [
      "Real-time market analysis and signals",
      "AI-powered pattern recognition",
      "Portfolio tracking and performance metrics",
      "Custom alert configuration",
    ],
    icon: "\u{1F4C8}",
  },
  {
    name: "MediNotes Pro",
    slug: "medinotes-pro",
    tagline: "AI healthcare assistant",
    description:
      "Streamline clinical documentation with AI-powered note generation, coding suggestions, and patient summary tools.",
    problem:
      "Healthcare providers spend hours on documentation instead of patient care, leading to burnout and reduced quality.",
    solution:
      "MediNotes Pro listens to patient encounters and generates structured clinical notes, suggests billing codes, and creates patient summaries automatically.",
    status: "building",
    features: [
      "AI-generated clinical notes from encounters",
      "ICD-10 and CPT code suggestions",
      "Patient summary generation",
      "HIPAA-compliant data handling",
    ],
    icon: "\u{1F3E5}",
  },
  {
    name: "FlipEngineBot",
    slug: "flipenginebot",
    tagline: "AI arbitrage sourcing agent",
    description:
      "Automated deal finder that monitors Amazon, Walmart, and other retailers for profitable resale opportunities on eBay and Facebook Marketplace.",
    problem:
      "Resellers spend hours manually scanning deals across multiple platforms and often miss time-sensitive opportunities.",
    solution:
      "FlipEngineBot continuously monitors retailer prices, calculates profit margins after fees, and sends Telegram alerts for deals that meet your criteria.",
    status: "building",
    features: [
      "Multi-retailer price monitoring",
      "Automatic profit margin calculation",
      "Telegram instant alerts",
      "Customizable deal filters and thresholds",
    ],
    icon: "\u{1F504}",
  },
];
