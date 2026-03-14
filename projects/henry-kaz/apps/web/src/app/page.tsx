const highlights = [
  "Exited a genAI startup (US$1M+; 20+ team) — led strategy, product, and GTM execution end-to-end.",
  "Learned software engineering from scratch and became CTO at an AI Agent SaaS.",
  "Bootstrapped a creator marketing agency to R$2M+ in under 12 months.",
  "Helped scale a Shopify competitor to 200 employees and R$11M ARR.",
];

const capabilities = [
  "Product + GTM + revenue ownership from ambiguity to shipped execution.",
  "Full-stack technical delivery across TypeScript, Next.js/React, Node/NestJS, AI engineering, and pragmatic DevOps.",
  "Growth systems that turn one-off wins into repeatable operating leverage.",
];

const stack = [
  "TypeScript",
  "Next.js / React",
  "Node / NestJS",
  "LangGraph.js",
  "Mastra",
  "RAG systems",
  "Solution architecture",
  "Pragmatic DevOps",
];

export default function Home() {
  return (
    <main className="page-shell">
      <section className="hero">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">HENRY KAZ</p>
            <h1>Builder-operator bridging software, product, and growth.</h1>
            <p className="lede">
              I’m at my best owning outcomes end-to-end: turning ambiguity into a shipped
              product, instrumenting what matters, and building the systems that create
              repeatable growth.
            </p>
            <div className="cta-row">
              <a className="button button-primary" href="mailto:hello@henrykaz.com">
                Get in touch
              </a>
              <a className="button button-secondary" href="#highlights">
                See track record
              </a>
            </div>
          </div>
          <div className="hero-side">
            <div className="portrait-card">
              <img alt="Henry Kaz" className="portrait" src="/henry-kaz.jpg" />
            </div>
            <div className="card signal-card">
              <p className="eyebrow">CURRENT FOCUS</p>
              <h2>AI-native startups where product, GTM, and revenue have to work as one system.</h2>
              <p>
                I’m focused on building and scaling products where technical execution, go-to-market,
                and operational leverage cannot be separated.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section stats-section" id="highlights">
        <div className="section-header compact">
          <p className="eyebrow">BUILT / SCALED / EXITED</p>
          <h2>Track record</h2>
        </div>
        <div className="stacked-list">
          {highlights.map((highlight) => (
            <article className="card list-card" key={highlight}>
              <p>{highlight}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section two-column-section">
        <div>
          <div className="section-header compact">
            <p className="eyebrow">HOW I OPERATE</p>
            <h2>End-to-end ownership</h2>
          </div>
          <div className="stacked-list">
            {capabilities.map((item) => (
              <article className="card list-card" key={item}>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </div>

        <div>
          <div className="section-header compact">
            <p className="eyebrow">TECHNICAL RANGE</p>
            <h2>Hands-on across the stack</h2>
          </div>
          <div className="chip-grid">
            {stack.map((item) => (
              <span className="chip" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section contact-section">
        <div className="card contact-card">
          <p className="eyebrow">CONTACT</p>
          <h2>If you’re building something ambitious, send me a note.</h2>
          <p>
            This version is intentionally focused: clear positioning, real operating history, and a
            strong base for a fuller founder site on henrykaz.com.
          </p>
          <a className="button button-primary" href="mailto:hello@henrykaz.com">
            hello@henrykaz.com
          </a>
        </div>
      </section>
    </main>
  );
}
