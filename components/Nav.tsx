import Link from "next/link";
import { Logo } from "./Logo";
import { SITE } from "@/lib/site";

export function Nav({ dark = false }: { dark?: boolean }) {
  return (
    <header className={`nav${dark ? " dark" : ""}`}>
      <div className="container nav-inner">
        <Link href="/" className="brand">
          <Logo />
          {!dark && <span>{SITE.name}</span>}
        </Link>
        {SITE.links.signUp && (
          <a className="nav-cta" href={SITE.links.signUp}>
            Sign up for free <span aria-hidden>→</span>
          </a>
        )}
      </div>
    </header>
  );
}
