import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <p className="eyebrow light">FASHION PURVEYOR ENTERPRISE</p>
          <p className="footer-title">Footwear and bags.<br />Retail and made to order.</p>
        </div>
        <div className="footer-links">
          <Link href="/shop">Shop</Link>
          <Link href="/made-to-order">Made to Order</Link>
          <Link href="/wholesale">Wholesale & Corporate</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>Fashion Purveyor Enterprise</span>
        <span>ROWELIZA</span>
      </div>
    </footer>
  );
}
