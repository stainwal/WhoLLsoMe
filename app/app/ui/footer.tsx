// Site footer on every page: About and Privacy.

import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="footer">
      <nav aria-label="About this site">
        <Link href="/about">About</Link>
        <Link href="/privacy">Privacy</Link>
      </nav>
    </footer>
  );
}
