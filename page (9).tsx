import type { Metadata } from "next";
import { getPortfolioData } from "@/lib/portfolio";
import { ContactForm } from "@/components/content/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch about environmental research, air-quality monitoring, or Himalayan water-resource studies.",
};

export default async function ContactPage() {
  const data = await getPortfolioData();
  const p = data.profile;
  return (
    <main className="min-h-screen bg-parchment text-ink">
      <div className="paper-texture" aria-hidden />
      <div className="mx-auto max-w-3xl px-6 py-16">
        <div className="font-display text-sm uppercase tracking-[0.3em] text-bronze">Correspondence</div>
        <h1 className="mt-2 font-display text-4xl font-semibold text-ink">Get In Touch</h1>
        <p className="mt-4 font-serif text-lg leading-relaxed text-ink-light">
          Interested in collaborating on environmental research, air-quality monitoring, or Himalayan
          water-resource studies? Send a message and it will be answered promptly.
        </p>

        <div className="mt-8 border-t border-bronze/30 pt-8">
          <ContactForm />
        </div>

        {p && (
          <dl className="mt-10 grid gap-2 border-t border-bronze/30 pt-8 font-serif text-base text-ink-light sm:grid-cols-2">
            <div>
              <dt className="font-sans text-[0.6rem] uppercase tracking-[0.15em] text-bronze">Location</dt>
              <dd>{p.location}</dd>
            </div>
            <div>
              <dt className="font-sans text-[0.6rem] uppercase tracking-[0.15em] text-bronze">Email</dt>
              <dd>{p.email}</dd>
            </div>
            <div>
              <dt className="font-sans text-[0.6rem] uppercase tracking-[0.15em] text-bronze">Website</dt>
              <dd>{p.website}</dd>
            </div>
          </dl>
        )}
      </div>
    </main>
  );
}
