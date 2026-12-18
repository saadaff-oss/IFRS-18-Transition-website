"use client";
// "use client" means this part runs in the visitor's browser, so it can
// see which page is open and highlight that link in the menu.

import Link from "next/link";
import { usePathname } from "next/navigation";

// The four menu links. To rename one, change its "label".
const links = [
  { href: "/", label: "Home" },
  { href: "/what-changes", label: "What changes" },
  { href: "/your-dates", label: "Your dates" },
  { href: "/checklist", label: "Checklist" },
];

export default function Header() {
  // The page that is open, without any "/" on the end (GitHub Pages adds one),
  // so "/checklist/" and "/checklist" both match the Checklist link.
  const currentPage = usePathname().replace(/(.)\/$/, "$1");

  return (
    <header className="header">
      <div className="container">
        <Link href="/" className="site-name">
          IFRS 18 Transition Guide
        </Link>
        <nav className="nav" aria-label="Main menu">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={currentPage === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
