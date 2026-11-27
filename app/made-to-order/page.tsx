import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Made to Order" };

const steps = [
  ["01", "Send your design and specifications", "Share clear reference photos, sketches, or desired dimensions. Include preferred materials or colors, quantity, and your target date."],
  ["02", "Receive a quotation", "Pricing depends on the style or design, materials used, and quantity ordered. We review your details to prepare a quotation."],
  ["03", "Confirm the details", "Finalize design details, measurements, and material choices before pattern work begins. Reference images guide the design; exact 1:1 copies are not possible."],
  ["04", "Pay the 50% down payment", "A 50% down payment is required to begin pattern making and material allocation. Production starts after payment is confirmed and material specifications are finalized."],
  ["05", "Your item is handcrafted", "The standard production timeframe is 30 to 45 working days, depending on design complexity and current workshop queues. The timeframe begins after the required confirmations and down payment."],
  ["06", "Settle the balance", "The remaining 50% balance is due upon project completion and before release."],
  ["07", "Arrange pickup or shipping", "Shipping and transport fees are the client's account. Personal pickup or dispatch by your preferred rider can be arranged once the balance is cleared."],
];

export default function MadeToOrderPage() {
  return (
    <>
      <section className="page-hero page-shell">
        <p className="eyebrow"><span className="eyebrow-dot" /> MADE TO ORDER · ROWELIZA</p>
        <h1>Made for your<br /><em>fit or your design.</em></h1>
        <p className="page-lede">Every made-to-order request begins with your specifications. Send us the design you have in mind so we can review it and prepare a quotation.</p>
        <div className="hero-actions">
          <Link className="button button-dark" href="/contact">Start an inquiry <span aria-hidden="true">↗</span></Link>
          <a className="text-link" href="#process">View the steps <span aria-hidden="true">↓</span></a>
        </div>
        <div className="service-options">
          <article><span>01 / FIT</span><h2>Made to fit</h2><p>Request an item made to fit. Share the measurements and fit specifications for your quotation.</p></article>
          <article><span>02 / DESIGN</span><h2>Made by design</h2><p>Share the design, reference images or sketches, preferred materials, and dimensions for review.</p></article>
        </div>
      </section>

      <section className="process-section section-pad" id="process">
        <div className="shell process-layout">
          <div className="process-heading">
            <p className="eyebrow">FROM INQUIRY TO HANDOFF</p>
            <h2>Clear steps.<br /><em>Custom work.</em></h2>
            <p>Price depends on style or design, materials, and quantity. Send the particular design and specifications so we can provide a quotation.</p>
            <Link className="text-link" href="/contact">Send your inquiry <span aria-hidden="true">↗</span></Link>
          </div>
          <ol className="process-list">
            {steps.map(([number, title, text]) => (
              <li key={number}>
                <span className="process-number">{number}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="terms-band">
        <div className="shell terms-band-inner">
          <div><p className="eyebrow light">BEFORE YOU BEGIN</p><h2>Please review<br /><em>the MTO terms.</em></h2></div>
          <div className="terms-note">
            <p>Made-to-order work is handcrafted and interpreted for real-world construction, materials depend on local availability, and the final dimensions may have reasonable tolerance. The full terms also cover revisions, payment, shipping, communication, and the pre-production checklist.</p>
            <a className="button button-light" href="#full-terms">Read terms &amp; conditions <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </section>

      <section className="full-terms section-pad" id="full-terms">
        <div className="shell terms-content">
          <p className="eyebrow">FASHION PURVEYOR ENTERPRISE</p>
          <h2>Terms &amp; Conditions:<br /><em>Custom Made-to-Order (MTO)</em></h2>
          <p className="terms-welcome">Welcome to Fashion Purveyor Enterprise! We are delighted to collaborate with you to turn your design ideas into a custom, handcrafted piece. Because every Made-to-Order (MTO) item is built individually from scratch, we ask that you review our standard policies below so we have a smooth, clear, and wonderful crafting journey together.</p>

          <article className="term-block"><span>01</span><div><h3>Handcrafted Custom Work &amp; Design Interpretation</h3><h4>Artisanal Craftsmanship</h4><p>Each MTO item is individually built by hand by our master pattern makers and sample artisans. Because every piece is custom-made rather than mass-produced in a factory, minor natural variations in leather texture, grain, stitching, and finishing are authentic characteristics of handmade leather goods.</p><h4>Photo &amp; Concept Interpretation</h4><p>Reference photos or digital concepts (including AI-generated images) serve strictly as visual inspiration. Because 2D renders do not reflect real-world physics, exact 1:1 copies are not possible. Final construction relies on our master pattern maker's professional structural interpretation to ensure strength, durability, and function.</p><h4>Measurement &amp; Tolerance Guidelines</h4><p>Custom leathercraft involves manual cutting, skiving, and assembly. Please allow for a reasonable, industry-standard tolerance margin in final finished dimensions compared to initial visual references.</p></div></article>
          <article className="term-block"><span>02</span><div><h3>Materials Sourcing &amp; Local Availability</h3><h4>Local Material Sourcing</h4><p>We source high-quality leathers and hardware from our trusted local suppliers. Exact leather colors, grain textures, pull-up finishes, and hardware weights depend on local market availability.</p><h4>Specialized Client Materials</h4><p>If your design requires a specific proprietary leather or specialized hardware not available locally, you may opt to supply these directly.</p></div></article>
          <article className="term-block"><span>03</span><div><h3>Production Lead Time &amp; Unforeseen Delays</h3><h4>Standard Lead Time</h4><p>Our standard MTO production timeframe is 30 to 45 working days, depending on design complexity and current workshop queues. Work begins only after the 50% down payment is confirmed and all material specifications are finalized.</p><h4>Timeline Adjustments</h4><p>We are deeply committed to meeting agreed target dates. However, custom production involves natural elements and hand artisan labor. In the event of unforeseen factory disruptions—such as severe weather/flooding or artisan health emergencies—we kindly ask for your understanding regarding reasonable timeline extensions. We will always communicate any delays with you promptly and transparently.</p></div></article>
          <article className="term-block"><span>04</span><div><h3>Revisions &amp; Alterations</h3><h4>Finalized Specifications</h4><p>All design details, measurements, and material choices are confirmed prior to starting pattern work.</p><h4>Post-Turnover Revisions</h4><p>Once a piece is handcrafted according to agreed specifications and completed, it is considered final. Any request for design changes, major structural alterations, or remakes after completion will incur a separate development fee and a new production timeline.</p></div></article>
          <article className="term-block"><span>05</span><div><h3>Payment Terms</h3><h4>Payment Schedule</h4><p>A 50% Down Payment is required to begin pattern making and material allocation. The remaining 50% Balance must be settled upon project completion before release.</p><h4>Accepted Payment Channels</h4><p>BDO, BPI, GCash, or Maya.</p></div></article>
          <article className="term-block"><span>06</span><div><h3>Delivery, Shipping &amp; Communication</h3><h4>Local &amp; International Shipping Fees</h4><p>All shipping, courier, or transport fees—whether local (e.g., Lalamove, Grab, J&amp;T) or international—are strictly on the client's account. For international orders, shipments are sent via DHL, Air21, or your preferred air cargo carrier.</p><h4>Trade Terms (FCA - Free Carrier)</h4><p>All orders are fulfilled under FCA (Free Carrier) terms. Our responsibility ends once the completed package is handed over to your designated local courier or international cargo carrier at our workshop.</p><h4>Pick-up</h4><p>Clients are welcome to arrange personal pick-up or dispatch their preferred delivery rider once the final balance is fully cleared.</p><h4>Official Communication Channel (Viber)</h4><p>All official project communications will be conducted via Viber for material approvals or structural clarifications on our end. While we strive to send updates when key milestones are reached, please understand that our primary focus remains on hands-on workshop production; constant step-by-step progress reports are not guaranteed. Prompt client feedback on Viber when requested helps us maintain your target completion timeline.</p></div></article>
          <article className="term-block"><span>07</span><div><h3>Pre-Production Checklist</h3><p>To help us bring your vision to life smoothly, please prepare:</p><ul><li>Clear reference photos, sketches, or desired dimensions.</li><li>Preferred leather color palette or texture preferences.</li><li>Your ideal target date or occasion for the order.</li></ul><p>Thank you for trusting our workshop and supporting Filipino master craftsmanship! We look forward to creating a unique piece for you.</p></div></article>
        </div>
      </section>
    </>
  );
}
