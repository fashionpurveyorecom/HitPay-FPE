import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Shop footwear and bags" };

export default function ShopPage() {
  return (
    <section className="page-shell shop-page">
      <div className="page-intro">
        <p className="eyebrow"><span className="eyebrow-dot" /> ROWELIZA RETAIL</p>
        <h1>Footwear &amp; bags<br /><em>for your everyday.</em></h1>
        <p>Browse available ROWELIZA products. Retail items can be purchased online when product and checkout details are set up.</p>
      </div>
      <div className="catalog-empty">
        <span className="catalog-mark" aria-hidden="true">R.</span>
        <p className="eyebrow">THE ROWELIZA SHOP</p>
        <h2>Product listings are being prepared.</h2>
        <p>For current product availability, contact us through one of our social pages. Product photos, descriptions, and prices will appear here once provided.</p>
        <div className="inline-actions">
          <Link className="button button-dark" href="/contact">Contact us <span aria-hidden="true">↗</span></Link>
          <Link className="text-link" href="/made-to-order">Looking for made to order? <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <div className="shop-categories">
        <div><span>01</span><strong>Footwear</strong><span className="category-arrow">↗</span></div>
        <div><span>02</span><strong>Bags</strong><span className="category-arrow">↗</span></div>
      </div>
    </section>
  );
}
