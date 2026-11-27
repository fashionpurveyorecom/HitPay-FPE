import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Wholesale and corporate inquiries" };

export default function WholesalePage() {
  return (
    <section className="page-shell wholesale-page">
      <div className="page-intro">
        <p className="eyebrow"><span className="eyebrow-dot" /> WHOLESALE · COMPANY REQUIREMENTS</p>
        <h1>Let’s talk about<br /><em>what you need.</em></h1>
        <p>Fashion Purveyor Enterprise accepts inquiries for supply from brands and companies, including corporate needs and giveaways. Tell us about your requirement to begin a quotation conversation.</p>
        <Link className="button button-dark" href="/contact">Make an inquiry <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="wholesale-panel">
        <p className="eyebrow light">TO HELP US REVIEW YOUR REQUEST</p>
        <h2>Share the<br /><em>details you know.</em></h2>
        <ul>
          <li><span>01</span> Product or design you have in mind</li>
          <li><span>02</span> Estimated quantity</li>
          <li><span>03</span> Materials or specifications</li>
          <li><span>04</span> Target date and intended use</li>
        </ul>
        <p className="small-note">Pricing and feasibility can be discussed after we review the details of your request.</p>
      </div>
    </section>
  );
}
