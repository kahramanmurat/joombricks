import type { Metadata } from "next";
import { inter } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Joombricks - AI Products & E-Commerce",
  description:
    "We build AI products that solve real business problems. AI startup studio and e-commerce operation based in McLean, VA.",
  openGraph: {
    title: "Joombricks - AI Products & E-Commerce",
    description: "We build AI products that solve real business problems.",
    url: "https://joombricks.com",
    siteName: "Joombricks",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-bg text-text-primary font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Joombricks",
              url: "https://joombricks.com",
              description:
                "AI startup studio and e-commerce operation",
              foundingLocation: {
                "@type": "Place",
                address: "McLean, VA",
              },
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
