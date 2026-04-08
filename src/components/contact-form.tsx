"use client";

import { useState, type FormEvent } from "react";
import { ScrollReveal } from "@/components/scroll-reveal";

type FormState = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement)
        .value,
    };

    try {
      const res = await fetch("https://formspree.io/f/xojpbwpp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to send");
      setState("sent");
      form.reset();
    } catch {
      setState("error");
    }
  }

  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-2xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Get in <span className="text-gold">Touch</span>
          </h2>
          <p className="text-text-secondary text-center mb-8">
            Have a project in mind? Let&apos;s talk.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm text-text-secondary mb-2"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full bg-bg-card border border-white/10 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-gold transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm text-text-secondary mb-2"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full bg-bg-card border border-white/10 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-gold transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm text-text-secondary mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="w-full bg-bg-card border border-white/10 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-gold transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={state === "sending"}
              className="w-full bg-gold text-bg font-semibold py-3 rounded-lg hover:bg-gold-hover transition-colors disabled:opacity-50"
            >
              {state === "sending" ? "Sending..." : "Send Message"}
            </button>

            {state === "sent" && (
              <p className="text-green-400 text-center text-sm">
                Message sent! I&apos;ll get back to you soon.
              </p>
            )}
            {state === "error" && (
              <p className="text-red-400 text-center text-sm">
                Something went wrong. Try emailing directly.
              </p>
            )}
          </form>

          <p className="text-text-secondary text-center text-sm mt-6">
            Or email directly:{" "}
            <a
              href="mailto:info@joombricks.com"
              className="text-gold hover:text-gold-hover transition-colors"
            >
              info@joombricks.com
            </a>
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
