import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Cta } from "@/components/Cta";
import { Waitlist } from "@/components/Waitlist";
import type { Metadata } from "next";
import { SITE } from "@/lib/site";

const Check = () => (
  <span className="check" aria-hidden>
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
  </span>
);
const Cross = () => (
  <span className="cross" aria-hidden>
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
  </span>
);

const icon = (d: React.ReactNode) => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{d}</svg>
);

const features = [
  {
    title: "Know what's true instantly",
    body: "See the evidence behind every claim. Understand why something is true or false, not just that it is.",
    icon: icon(<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>),
  },
  {
    title: "Read across languages",
    body: "Fact-checks from international newsrooms means you're covered in English, Spanish, German, or beyond.",
    icon: icon(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" /></>),
  },
  {
    title: "Stay ahead of misinformation",
    body: "Our database is updated daily with new fact-checks, so even the freshest viral claims are already in our database.",
    icon: icon(<path d="M13 2 4 14h7l-1 8 9-12h-7z" />),
  },
  {
    title: "See past the spin",
    body: "Some articles get every fact right and still mislead you. We show you what's being omitted, what angle is being pushed, and when a 'true' statistic is being used to deceive.",
    icon: icon(<><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="5.5" r="2.5" /><circle cx="18" cy="18.5" r="2.5" /><path d="m8.2 10.8 7.6-4M8.2 13.2l7.6 4" /></>),
  },
];

const pillars = [
  { title: "We only use sources you can trust", body: "Low-quality and unreliable sites are permanently blocked before we even start looking.", active: true },
  { title: "You'll always know where it came from", body: "Every result tells you the source, how credible it is, and its political leaning. No hidden agendas. Just transparent, traceable answers." },
  { title: "Not all sources are treated equally", body: "Trusted wire services carry more weight in every answer, while unreliable sites are filtered out before they ever reach you." },
];

// Partner logos (files in public/images). Entries without `src` fall back to a text tile.
const logos: { name: string; src?: string }[] = [
  { name: "PubMed", src: "/images/logo-pubmed.webp" },
  { name: "OpenAlex", src: "/images/logo-openalex.webp" },
  { name: "Semantic Scholar", src: "/images/logo-semantic-scholar.webp" },
  { name: "IFCN @Poynter", src: "/images/logo-ifcn.webp" },
  { name: "Media Bias / Fact Check", src: "/images/logo-mbfc.webp" },
  { name: "Reuters", src: "/images/logo-reuters.webp" },
];

export const metadata: Metadata = { alternates: { canonical: "/" } };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#org`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/mascot.svg`,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#site`,
      url: SITE.url,
      name: SITE.name,
      description: SITE.description,
      publisher: { "@id": `${SITE.url}/#org` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main>
        {/* Hero */}
        <section className="hero container" id="top">
          <h1>The AI fact-checker that shows you the full picture</h1>
          <p className="sub">
            Search across professional fact-checks, peer-reviewed research, and live reporting - filtered for
            credibility, labeled for bias
          </p>
          <div className="actions">
            <Cta className="btn btn-green" href={SITE.links.android}>Download app <span aria-hidden>→</span></Cta>
            <Cta className="btn btn-black" href={SITE.links.chrome}>Add Chrome plugin</Cta>
          </div>
        </section>

        <div className="hero-visual">
          <div className="phone-img">
            <div className="screen">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/phone-screen.webp"
                alt="Cross Check It app checking the claim “Coffee helps you focus”: Supported, medium confidence, with peer-reviewed sources"
                width={596}
                height={1183}
              />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="frame" src="/images/phone-frame.webp" alt="" width={358} height={732} />
          </div>
        </div>

        <div className="download-strip">
          <p>Download the app and Google Chrome plugin for free</p>
          <div className="actions">
            <Cta className="btn btn-black" href={SITE.links.android}>Android</Cta>
            <Cta className="btn btn-black" href={SITE.links.chrome}>Chrome webstore</Cta>
          </div>
        </div>

        {/* Statement */}
        <section className="section container">
          <div className="big-statement">
            <p>Most of what you read online is never verified. Cross Check It changes that.</p>
            <p>
              Highlight any claim on your phone, or scan a full article in Chrome, and get an instant verdict
              backed by professional fact-checkers and peer-reviewed, scientific research.
            </p>
          </div>
        </section>

        {/* Features */}
        <section className="section container" style={{ paddingTop: 0 }}>
          <h2 className="h2">Cross Check It helps you…</h2>
          <div className="grid2">
            {features.map((f) => (
              <article className="feature" key={f.title}>
                <div className="icon-box">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Dark trust section */}
        <section className="dark-section section">
          <div className="container">
            <h2 className="huge">Fact-check anything, anywhere you read.</h2>
            <div className="pillars">
              {pillars.map((p) => (
                <div className={`pillar${p.active ? " active" : ""}`} key={p.title}>
                  <h4>{p.title}</h4>
                  {p.body}
                </div>
              ))}
            </div>

            <div className="dark-card">
              <p className="center-title">Trusted sources, updated daily</p>
              <div className="marquee">
                <div className="track">
                  {[0, 1].map((copy) =>
                    logos.map((l) => (
                      <div className="logo-tile" key={`${copy}-${l.name}`} aria-hidden={copy === 1 ? true : undefined}>
                        {l.src ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={l.src} alt={copy === 0 ? l.name : ""} />
                        ) : (
                          <span>{l.name}</span>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
              <div className="copy">
                <p>
                  Cross check it synthesises evidence across three sources: professional fact-checks (matched from
                  a daily-updated IFCN corpus), peer-reviewed research, and live web reporting.
                </p>
                <p>
                  Then, it runs every source through a credibility layer that blocks low-quality outlets, weights
                  trusted wire services more heavily, and labels each source for political lean and factual
                  reliability.
                </p>
              </div>
            </div>

            <div className="dark-card">
              <div className="split">
                <h3>Just transparent, traceable answers.</h3>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="sources-img"
                  src="/images/sources.webp"
                  alt="Example sources for an mRNA vaccine claim: NEJM, WHO, BBC, CDC and Reuters, each labeled by credibility and political lean, with 4 blocked sources"
                  width={2720}
                  height={1856}
                />
              </div>
            </div>

            <div className="dark-card">
              <div className="facts">
                <p><strong>Wire services carry more weight</strong>Outlets like Reuters and AP are weighted higher in every answer, since they're the original source most other reporting draws from.</p>
                <p><strong>Low-quality sites never make it in</strong>Unreliable domains are blocked before a query even runs, so they can't influence the answer at all.</p>
                <p><strong>Weighting updates as reliability shifts</strong>A source's influence isn't fixed forever; it adjusts as its track record changes.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="section container pricing" id="pricing">
          <h2 className="h2">Start fact-checking for free</h2>
          <p className="sub">Free to start. No credit card needed.</p>
          <div className="plans">
            <div className="plan">
              <h3>Free</h3>
              <p className="tagline">Free forever</p>
              <ul>
                <li><Check />2 free checks, no sign-up</li>
                <li><Check />30 credits/month after sign-up</li>
                <li><Check />Fact-checks + journal sources</li>
                <li className="off"><Cross />Full article scan</li>
              </ul>
              <Cta className="btn btn-outline" href={SITE.links.signUp}>Start for free</Cta>
            </div>
            <div className="plan">
              <h3>Pro</h3>
              <p className="tagline">Coming soon</p>
              <ul>
                <li><Check />Everything in Free</li>
                <li><Check />200 credits/month</li>
                <li><Check />Full article scans included</li>
                <li><Check />Priority new sources</li>
              </ul>
              <a className="btn btn-indigo" href="#waitlist">Join waitlist</a>
            </div>
          </div>
          <Waitlist />
        </section>

        {/* Final CTA */}
        <section className="final container">
          <h2 className="big-statement" style={{ maxWidth: 760 }}>Read everything. Trust what you share.</h2>
          <div style={{ marginTop: 40 }}>
            <Cta className="btn btn-green" href={SITE.links.signUp}>
              Start fact-checking free <span aria-hidden>→</span>
            </Cta>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <span>© {new Date().getFullYear()} Cross Check It</span>
          <span style={{ display: "flex", gap: 20 }}>
            <Link href="/blog">Blog</Link>
            <Link href="/privacy">Privacy</Link>
          </span>
        </div>
      </footer>
    </>
  );
}
