"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PRIMARY_NAV } from "@/lib/site";
import { AUDIT } from "@/lib/offer";
import Arrow from "./Arrow";
import Wordmark from "./Wordmark";
import { Chevron } from "./art";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }
  const dropdowns = () =>
    Array.from(nav.current?.querySelectorAll<HTMLDetailsElement>(".nav-dropdown") ?? []);
  useEffect(() => {
    dropdowns().forEach((d) => (d.open = false));
  }, [pathname]);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const openDropdown = dropdowns().find((d) => d.open);
      if (openDropdown) {
        openDropdown.open = false;
        openDropdown.querySelector("summary")?.focus();
      }
      if (open) {
        setOpen(false);
        menu.current?.focus();
      }
    };
    const outside = (e: PointerEvent) => {
      dropdowns().forEach((d) => {
        if (!d.contains(e.target as Node)) d.open = false;
      });
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);
  const onToggle = (e: React.SyntheticEvent<HTMLDetailsElement>) => {
    const el = e.currentTarget;
    if (el.open) dropdowns().forEach((d) => d !== el && (d.open = false));
  };
  // Close menus when a link is followed, including same-page anchors
  // such as /#services, which don't change the pathname.
  const closeOnLink = (e: React.MouseEvent) => {
    if (!(e.target as Element).closest("a")) return;
    setOpen(false);
    dropdowns().forEach((d) => (d.open = false));
  };
  const current = (href: string) =>
    href === "/#services" ? pathname.startsWith("/services/") : href.includes("#") ? false : href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="site-header">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="site-header__bar">
        <Link href="/" className="brand" aria-label="EchelonFox, home">
          <Wordmark />
        </Link>
        <nav className="site-nav" aria-label="Main" ref={nav} onClick={closeOnLink}>
          <ul>
            {PRIMARY_NAV.map((item) => (
              <li key={item.href}>
                {item.children ? (
                  <details className="nav-dropdown" onToggle={onToggle}>
                    <summary className={current(item.href) ? "is-current" : ""}>
                      {item.label} <Chevron />
                    </summary>
                    <div className="nav-dropdown__panel">
                      <Link href={item.href} className="nav-dropdown__all">
                        All seven services <Arrow />
                      </Link>
                      {item.children.map((c) => (
                        <Link key={c.href} href={c.href} data-pastel={c.color} aria-current={pathname === c.href ? "page" : undefined}>
                          <span className="dot" aria-hidden="true" />
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  </details>
                ) : (
                  <Link href={item.href} aria-current={current(item.href) ? "page" : undefined}>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <Link href={AUDIT.href} className="btn btn--small" aria-current={current(AUDIT.href) ? "page" : undefined}>
                {AUDIT.short}
              </Link>
            </li>
          </ul>
        </nav>
        <button
          ref={menu}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>
      </div>
      <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile main" hidden={!open} onClick={closeOnLink}>
        <ul>
          {PRIMARY_NAV.map((item) => (
            <li key={item.href}>
              {item.children ? (
                <details className="mobile-group">
                  <summary>
                    {item.label} <Chevron />
                  </summary>
                  <ul>
                    <li>
                      <Link href={item.href}>All seven services</Link>
                    </li>
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} aria-current={pathname === c.href ? "page" : undefined}>
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : (
                <Link href={item.href} aria-current={current(item.href) ? "page" : undefined}>
                  {item.label}
                  <Arrow />
                </Link>
              )}
            </li>
          ))}
          <li>
            <Link href={AUDIT.href} className="btn" aria-current={current(AUDIT.href) ? "page" : undefined}>
              {AUDIT.short} <Arrow />
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
