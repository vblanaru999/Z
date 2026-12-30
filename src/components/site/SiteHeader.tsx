"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { COMPANY_LINKS, SOLUTION_LINKS } from "../../lib/site-content";
import { Logo } from "./Logo";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [hidden, setHidden] = useState(false);
  const [openDrop, setOpenDrop] = useState<"solutions" | "company" | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<"solutions" | "company" | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    let last = window.scrollY;
    function onScroll() {
      const y = window.scrollY;
      setHidden(y > last && y > 80);
      last = y;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenDrop(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  function onSearch(event: FormEvent) {
    event.preventDefault();
    const q = query.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  }

  const trackingActive = pathname === "/";

  return (
    <>
      <header className={hidden ? "df-header hidden" : "df-header"}>
        <div className="df-header-inner">
          <Link href="/" aria-label="Delivery Force home">
            <Logo />
          </Link>
          <nav className="df-nav" aria-label="Primary">
            <Link href="/" className={trackingActive ? "active-track" : undefined}>
              Tracking
            </Link>
            <div className={openDrop === "solutions" ? "df-drop open" : "df-drop"}>
              <button
                type="button"
                className="df-nav-btn"
                aria-expanded={openDrop === "solutions"}
                onClick={() => setOpenDrop(openDrop === "solutions" ? null : "solutions")}
              >
                Delivery Solution For
              </button>
              <div className="df-menu">
                {SOLUTION_LINKS.map((link) => (
                  <Link key={link.href} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className={openDrop === "company" ? "df-drop open" : "df-drop"}>
              <button
                type="button"
                className="df-nav-btn"
                aria-expanded={openDrop === "company"}
                onClick={() => setOpenDrop(openDrop === "company" ? null : "company")}
              >
                Company
              </button>
              <div className="df-menu">
                {COMPANY_LINKS.map((link) => (
                  <Link key={link.href} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/contact-us" className={pathname === "/contact-us" ? "active" : undefined}>
              Contact
            </Link>
            <button
              type="button"
              className="df-search-btn"
              aria-label="Search"
              onClick={() => setSearchOpen((value) => !value)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
            </button>
          </nav>
          <button
            type="button"
            className="df-burger"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <span />
          </button>
        </div>
        <div className={searchOpen ? "df-search-panel open" : "df-search-panel"}>
          <form onSubmit={onSearch}>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search the site"
              aria-label="Search the site"
            />
            <button type="submit" className="df-btn">
              Search
            </button>
            <button type="button" className="df-btn light" onClick={() => setSearchOpen(false)}>
              Close
            </button>
          </form>
        </div>
      </header>
      <div className={mobileOpen ? "df-mobile open" : "df-mobile"}>
        <button type="button" className="df-mobile-close" aria-label="Close menu" onClick={() => setMobileOpen(false)}>
          ×
        </button>
        <nav aria-label="Mobile">
          <Link href="/">Tracking</Link>
          <button type="button" onClick={() => setMobileSection(mobileSection === "solutions" ? null : "solutions")}>
            Delivery Solution For
          </button>
          {mobileSection === "solutions" ? (
            <div className="sub">
              {SOLUTION_LINKS.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          ) : null}
          <button type="button" onClick={() => setMobileSection(mobileSection === "company" ? null : "company")}>
            Company
          </button>
          {mobileSection === "company" ? (
            <div className="sub">
              {COMPANY_LINKS.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          ) : null}
          <Link href="/contact-us">Contact</Link>
        </nav>
      </div>
    </>
  );
}
