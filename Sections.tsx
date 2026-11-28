import {
  SectionLabel,
  Ornament,
  PullQuote,
  CompetencyTag,
  SocialLink,
  ImageFrame,
  StampButton,
  Annotation,
} from "@/components/ui/Bits";
import { PortfolioData, parseSocials, parseCompetencies } from "@/lib/portfolio";

// ── Spread 1: Cover ─────────────────────────────────────────────────────────
export function CoverSection({ data }: { data: PortfolioData }) {
  const p = data.profile;
  if (!p) return null;
  const socials = parseSocials(p);
  return (
    <div className="grid h-full md:grid-cols-2">
      {/* Left page — masthead */}
      <div className="flex flex-col justify-between bg-gradient-to-b from-parchment to-parchment-dark p-[clamp(1.5rem,4vw,3.5rem)]">
        <div>
          <div className="mb-8 font-sans text-[0.7rem] uppercase tracking-[0.2em] text-bronze">
            A Research Portfolio
          </div>
          <h1 className="font-display text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-tight text-ink">
            The Environmental
            <br />
            Review
          </h1>
          <Ornament />
          <p className="font-serif text-lg italic text-stone">{p.tagline}</p>
        </div>
        <div className="border-t border-bronze pt-6">
          <div className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-bronze">
            {p.issueLabel}
          </div>
          <div className="font-display text-[clamp(3rem,8vw,5rem)] font-light leading-none text-bronze">
            01
          </div>
          <div className="mt-2 font-sans text-[0.65rem] uppercase tracking-[0.15em] text-stone">
            Featuring {p.name}
          </div>
        </div>
      </div>

      {/* Right page — dark panel with hero + cover title */}
      <div className="relative flex flex-col justify-end overflow-hidden bg-ink text-ivory">
        <div className="absolute inset-x-0 top-0 h-3/4">
          <ImageFrame src="/images/hero photo.jpeg" alt="Fieldwork in the Himalaya" priority />
          <Annotation label="Field Site" note="Rasuwa — high-altitude survey" />
        </div>
        <div className="relative z-10 bg-gradient-to-t from-ink via-ink/90 to-transparent p-[clamp(1.5rem,4vw,3.5rem)] pt-24">
          <h2 className="mb-4 font-display text-[clamp(1.5rem,3vw,2.5rem)] font-semibold leading-tight">
            {p.title}
          </h2>
          <p className="mb-6 font-serif text-lg italic text-stone-light">{p.name}</p>
          <div className="flex flex-wrap gap-2">
            {socials.map((s) => (
              <SocialLink key={s.url} label={s.label} url={s.url} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Spread 2: Profile & Education ────────────────────────────────────────────
export function ProfileSection({ data }: { data: PortfolioData }) {
  const p = data.profile;
  if (!p) return null;
  const competencies = parseCompetencies(p);
  return (
    <SpreadShell label="Profile & Education" tone="parchment">
      <div>
        <SectionLabel>About</SectionLabel>
        <h2 className="mb-4 font-display text-3xl font-semibold text-ink">{p.name}</h2>
        <p className="font-serif text-lg leading-relaxed text-ink-light">{p.summary}</p>
        <PullQuote>{p.pullQuote}</PullQuote>
        <div className="mt-6">
          <div className="mb-3 font-sans text-[0.65rem] uppercase tracking-[0.15em] text-bronze">
            Core Competencies
          </div>
          <div className="flex flex-wrap gap-2">
            {competencies.map((c) => (
              <CompetencyTag key={c} name={c} />
            ))}
          </div>
        </div>
      </div>
      <div>
        <SectionLabel color="bronze">Education</SectionLabel>
        <ol className="relative border-l border-bronze/40 pl-6">
          {data.education.map((e) => (
            <li key={e.id} className="mb-6 last:mb-0">
              <div className="absolute -left-[7px] mt-2 h-3 w-3 rounded-full border-2 border-bronze bg-parchment" />
              <div className="font-sans text-[0.65rem] uppercase tracking-[0.15em] text-bronze">
                {e.startYear}
                {e.endYear ? ` — ${e.endYear}` : " — Present"}
              </div>
              <div className="font-display text-xl font-semibold text-ink">
                {e.degree}, {e.field}
              </div>
              <div className="font-serif text-base italic text-stone">{e.institution}</div>
              {e.detail && (
                <p className="mt-1 font-serif text-base leading-relaxed text-ink-light">{e.detail}</p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </SpreadShell>
  );
}

// ── Spread 3: Research Experience ────────────────────────────────────────────
export function ResearchSection({ data }: { data: PortfolioData }) {
  const highlighted = data.research.filter((r) => r.highlight);
  const earlier = data.research.filter((r) => !r.highlight);
  return (
    <SpreadShell label="Research Experience" tone="parchment">
      <div>
        <SectionLabel>Lead Projects</SectionLabel>
        <div className="flex flex-col gap-5">
          {highlighted.map((r) => (
            <article key={r.id} className="border-l-2 border-oxblood bg-oxblood/[0.03] p-4">
              <div className="font-sans text-[0.6rem] uppercase tracking-[0.15em] text-bronze">
                {r.role} · {r.period}
              </div>
              <h3 className="font-display text-xl font-semibold text-ink">{r.project}</h3>
              <div className="font-serif text-sm italic text-stone">
                {r.organization}
                {r.location ? ` · ${r.location}` : ""}
              </div>
              <p className="mt-2 font-serif text-base leading-relaxed text-ink-light">{r.description}</p>
            </article>
          ))}
        </div>
      </div>
      <div>
        <SectionLabel color="bronze">Earlier Work & Teaching</SectionLabel>
        <div className="flex flex-col gap-4">
          {earlier.map((r) => (
            <article key={r.id} className="border border-bronze/30 p-4">
              <div className="font-sans text-[0.6rem] uppercase tracking-[0.15em] text-bronze">
                {r.role} · {r.period}
              </div>
              <h3 className="font-display text-lg font-semibold text-ink">{r.project}</h3>
              <div className="font-serif text-sm italic text-stone">{r.organization}</div>
              <p className="mt-1 font-serif text-sm leading-relaxed text-ink-light">{r.description}</p>
            </article>
          ))}
        </div>
      </div>
    </SpreadShell>
  );
}

// ── Spread 4: Publications, Conferences, Skills ───────────────────────────────
export function PublicationsSection({ data }: { data: PortfolioData }) {
  return (
    <SpreadShell label="Publications & Conferences" tone="parchment">
      <div>
        <SectionLabel>Peer-Reviewed Publications</SectionLabel>
        <ol className="flex flex-col gap-5">
          {data.publications.map((pub, i) => (
            <li key={pub.id} className="flex gap-3">
              <span className="font-display text-2xl font-light text-bronze">{i + 1}.</span>
              <div>
                <h3 className="font-display text-lg font-semibold leading-snug text-ink">{pub.title}</h3>
                <div className="font-serif text-sm italic text-stone">
                  {pub.authors} · {pub.journal} · {pub.year}
                </div>
                {pub.doi && (
                  <a
                    href={pub.url || `https://doi.org/${pub.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block font-sans text-[0.65rem] uppercase tracking-[0.15em] text-oxblood underline underline-offset-4 hover:text-oxblood-dark"
                  >
                    DOI: {pub.doi}
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-6">
          <SectionLabel color="bronze">Certifications</SectionLabel>
          <ul className="flex flex-col gap-1">
            {data.certifications.map((c) => (
              <li key={c.id} className="font-serif text-base text-ink-light">
                <span className="text-bronze">◆</span> {c.name} — {c.issuer} ({c.year})
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <SectionLabel color="bronze">Conferences</SectionLabel>
        <div className="flex flex-col gap-4">
          {data.conferences.map((c) => (
            <article key={c.id} className="border-l-2 border-bronze/60 pl-4">
              <div className="font-sans text-[0.6rem] uppercase tracking-[0.15em] text-bronze">{c.year}</div>
              <h3 className="font-display text-lg font-semibold text-ink">{c.title}</h3>
              <div className="font-serif text-sm italic text-stone">{c.venue}</div>
              {c.detail && <p className="mt-1 font-serif text-sm text-ink-light">{c.detail}</p>}
            </article>
          ))}
        </div>

        <div className="mt-6">
          <SectionLabel color="bronze">Technical & Language Skills</SectionLabel>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((s) => (
              <span
                key={s.id}
                className="border border-bronze/40 px-2.5 py-1 font-sans text-[0.6rem] uppercase tracking-[0.1em] text-bronze"
              >
                {s.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SpreadShell>
  );
}

// ── Spread 5: Gallery & Contact ───────────────────────────────────────────────
export function GalleryContactSection({ data }: { data: PortfolioData }) {
  const p = data.profile;
  if (!p) return null;
  const socials = parseSocials(p);
  return (
    <SpreadShell label="Gallery & Correspondence" tone="parchment">
      <div>
        <SectionLabel>Field Gallery</SectionLabel>
        <div className="grid grid-cols-2 gap-3">
          {data.gallery.map((g) => (
            <ImageFrame key={g.id} src={g.imageUrl} alt={g.caption} caption={g.caption} />
          ))}
        </div>
        <PullQuote>Research happens where the air is thin and the data is rich.</PullQuote>
      </div>
      <div>
        <SectionLabel color="bronze">Correspondence</SectionLabel>
        <h3 className="mb-3 font-display text-2xl font-semibold text-ink">Get In Touch</h3>
        <p className="mb-4 font-serif text-base leading-relaxed text-ink-light">
          Interested in collaborating on environmental research, air-quality monitoring, or Himalayan
          water-resource studies? Send a message through the contact form.
        </p>
        <dl className="mb-5 flex flex-col gap-2">
          <div className="flex justify-between border-b border-bronze/20 pb-1">
            <dt className="font-sans text-[0.6rem] uppercase tracking-[0.15em] text-bronze">Location</dt>
            <dd className="font-serif text-sm text-ink">{p.location}</dd>
          </div>
          <div className="flex justify-between border-b border-bronze/20 pb-1">
            <dt className="font-sans text-[0.6rem] uppercase tracking-[0.15em] text-bronze">Email</dt>
            <dd className="font-serif text-sm text-ink">{p.email}</dd>
          </div>
          {p.phone && (
            <div className="flex justify-between border-b border-bronze/20 pb-1">
              <dt className="font-sans text-[0.6rem] uppercase tracking-[0.15em] text-bronze">Phone</dt>
              <dd className="font-serif text-sm text-ink">{p.phone}</dd>
            </div>
          )}
          <div className="flex justify-between border-b border-bronze/20 pb-1">
            <dt className="font-sans text-[0.6rem] uppercase tracking-[0.15em] text-bronze">Website</dt>
            <dd className="font-serif text-sm text-ink">{p.website}</dd>
          </div>
        </dl>
        <div className="mb-5 flex flex-wrap gap-2">
          {socials.map((s) => (
            <SocialLink key={s.url} label={s.label} url={s.url} variant="primary" />
          ))}
        </div>
        <StampButton href="/contact">Send a Message</StampButton>
      </div>
    </SpreadShell>
  );
}

// ── Shared two-page shell (label header + two columns + gutter) ───────────────
function SpreadShell({
  label,
  tone,
  children,
}: {
  label: string;
  tone: "parchment";
  children: React.ReactNode;
}) {
  return (
    <div className="h-full bg-parchment">
      <div className="mx-auto h-full max-w-spread px-[clamp(1.5rem,4vw,3.5rem)] py-[clamp(1.5rem,3vw,2.5rem)]">
        <div className="mb-6 font-display text-sm uppercase tracking-[0.3em] text-bronze">{label}</div>
        <div className="relative grid gap-8 md:grid-cols-2 md:gap-12">
          {/* center gutter divider on desktop */}
          <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-bronze/20 md:block" />
          {children}
        </div>
      </div>
    </div>
  );
}
