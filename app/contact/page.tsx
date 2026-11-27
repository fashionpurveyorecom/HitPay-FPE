import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact" };

const socialLinks = [
  { label: "Fashion Purveyor on Facebook", href: "https://www.facebook.com/FashionPurveyor/", symbol: "f" },
  { label: "ROWELIZA Shoes & Bags on Facebook", href: "https://www.facebook.com/rowelizashoesandbags", symbol: "f" },
  { label: "ROWELIZA Shoes & Bags on Instagram", href: "https://www.instagram.com/rowelizashoesandbags/", symbol: "◎" },
  { label: "ROWELIZA on Instagram", href: "https://www.instagram.com/roweliza/", symbol: "◎" },
  { label: "ROWELIZA Shoes & Bags on TikTok", href: "https://www.tiktok.com/@rowelizashoesandbags?lang=en", symbol: "♪" },
];

export default function ContactPage() {
  return (
    <section className="page-shell contact-page">
      <div className="page-intro">
        <p className="eyebrow"><span className="eyebrow-dot" /> GET IN TOUCH</p>
        <h1>Let’s start<br /><em>a conversation.</em></h1>
        <p>For retail product questions, made-to-order requests, or wholesale and company requirements, reach out through one of our social pages.</p>
      </div>
      <div className="social-list">
        {socialLinks.map((link, index) => (
          <a href={link.href} key={link.href} target="_blank" rel="noreferrer">
            <span className="social-index">0{index + 1}</span>
            <span className="social-symbol" aria-hidden="true">{link.symbol}</span>
            <strong>{link.label}</strong>
            <span className="social-arrow" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
      <div className="viber-note"><span className="viber-icon">V</span><p><strong>Made-to-order projects:</strong> official project communications are conducted via Viber for material approvals and structural clarifications. Contact us first through a social page to begin an inquiry.</p></div>
    </section>
  );
}
