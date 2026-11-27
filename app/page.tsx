import Image from "next/image";
import Link from "next/link";

const pathways = [
  {
    number: "01",
    title: "Shop footwear & bags",
    text: "Browse available ROWELIZA products and choose what you would like to order.",
    href: "/shop",
    link: "Explore retail",
    tone: "path-card-blue",
  },
  {
    number: "02",
    title: "Made to order",
    text: "Request an item made to fit or made to your design. Pricing is quoted from your specifications.",
    href: "/made-to-order",
    link: "How it works",
    tone: "path-card-pink",
  },
  {
    number: "03",
    title: "Wholesale & corporate",
    text: "Tell us about your supply, company, or giveaway requirements to begin a conversation.",
    href: "/wholesale",
    link: "Make an inquiry",
    tone: "path-card-navy",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> FASHION PURVEYOR ENTERPRISE · ROWELIZA</p>
          <h1>Footwear and bags,<br /><em>your way.</em></h1>
          <p className="hero-description">
            Shop available ROWELIZA pieces, request a made-to-order design, or tell us what your business needs.
          </p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/shop">Explore the shop <span aria-hidden="true">↗</span></Link>
            <Link className="text-link" href="/made-to-order">Discover made to order <span aria-hidden="true">→</span></Link>
          </div>
          <div className="hero-note"><span className="note-line" />Made for your next step</div>
        </div>
        <div className="hero-art" aria-label="Fashion Purveyor and ROWELIZA brands">
          <div className="art-ring art-ring-one" />
          <div className="art-ring art-ring-two" />
          <div className="art-sun" />
          <div className="hero-logo-card">
            <Image src="/assets/logos/roweliza.png" alt="ROWELIZA" width={420} height={420} priority />
          </div>
          <span className="art-label art-label-top">FOOTWEAR<br />&amp; BAGS</span>
          <span className="art-label art-label-bottom">MADE TO ORDER<br />RETAIL · WHOLESALE</span>
          <span className="art-star" aria-hidden="true">✳</span>
        </div>
        <div className="hero-index"><span>01</span> / 03</div>
      </section>

      <section className="pathways-section section-pad">
        <div className="shell">
          <div className="section-heading heading-row">
            <div>
              <p className="eyebrow">A GOOD PLACE TO START</p>
              <h2>Choose how you<br /><em>want to work with us.</em></h2>
            </div>
            <p className="section-intro">From a ready-to-order piece to a design made around your needs, find the path that fits.</p>
          </div>
          <div className="path-grid">
            {pathways.map((path) => (
              <article className={`path-card ${path.tone}`} key={path.number}>
                <div className="path-card-top"><span>{path.number}</span><span aria-hidden="true">↗</span></div>
                <div>
                  <h3>{path.title}</h3>
                  <p>{path.text}</p>
                </div>
                <Link href={path.href}>{path.link} <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mto-feature section-pad">
        <div className="shell mto-feature-grid">
          <div className="mto-visual">
            <span className="visual-kicker">MADE TO ORDER</span>
            <div className="visual-monogram">R<span>.</span></div>
            <span className="visual-caption">FIT · DESIGN · DETAILS</span>
            <div className="visual-orbit" />
          </div>
          <div className="mto-copy">
            <p className="eyebrow">A PERSONAL PROCESS</p>
            <h2>Your idea.<br /><em>Made to order.</em></h2>
            <p>Start with a design and specifications. We review the details and prepare a quotation based on the style, materials, and quantity.</p>
            <ol className="mini-steps">
              <li><span>01</span> Share your design and specifications</li>
              <li><span>02</span> Review your quotation and confirm details</li>
              <li><span>03</span> Production begins after the down payment</li>
            </ol>
            <Link className="button button-outline" href="/made-to-order">See the full process <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="brand-note section-pad">
        <div className="shell brand-note-inner">
          <div className="brand-note-logo"><Image src="/assets/logos/fashion-purveyor.png" alt="Fashion Purveyor" width={180} height={180} /></div>
          <div>
            <p className="eyebrow">ONE BUSINESS · MORE THAN ONE WAY TO ORDER</p>
            <h2>Fashion Purveyor Enterprise<br /><em>and ROWELIZA.</em></h2>
            <p>Fashion Purveyor Enterprise makes shoes and bags, accepts made-to-order requests, and retails its own products under ROWELIZA.</p>
          </div>
          <Link className="round-arrow" href="/contact" aria-label="Contact Fashion Purveyor">↗</Link>
        </div>
      </section>
    </>
  );
}
