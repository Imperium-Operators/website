import Link from "next/link";
import { accessPolicy, descriptor, navigation } from "../lib/site";
import { MainNavigation } from "./navigation";

export function Header() {
  return (
    <header className="masthead">
      <div className="shell masthead-inner">
        <Link className="wordmark" href="/" prefetch={false} aria-label="Imperium home">Imperium</Link>
        <MainNavigation />
      </div>
    </header>
  );
}

export function AccessPolicy() {
  return <p>{accessPolicy}</p>;
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <Link className="wordmark" href="/" prefetch={false} aria-label="Imperium home">Imperium</Link>
            <p>{descriptor}</p>
          </div>
          <nav aria-label="Footer">
            {navigation.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="footer-access"><AccessPolicy /></div>
        </div>
        <small>© {new Date().getUTCFullYear()} Imperium</small>
      </div>
    </footer>
  );
}
