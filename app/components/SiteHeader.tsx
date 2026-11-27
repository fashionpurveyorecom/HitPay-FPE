import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/made-to-order", label: "Made to Order" },
  { href: "/wholesale", label: "Wholesale & Corporate" },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand-lockup" href="/" aria-label="Fashion Purveyor home">
        <Image
          src="/assets/logos/fashion-purveyor-ecom.png"
          alt="Fashion Purveyor ECom"
          width={72}
          height={72}
          priority
        />
        <span className="brand-caption">FASHION PURVEYOR<br />ENTERPRISE</span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        {links.map((link) => (
          <Link href={link.href} key={link.href}>{link.label}</Link>
        ))}
      </nav>
      <Link className="header-cta" href="/shop">Explore the shop <span aria-hidden="true">↗</span></Link>
    </header>
  );
}
