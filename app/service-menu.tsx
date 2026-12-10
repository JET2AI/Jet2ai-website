"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useRef } from "react";

export default function ServiceMenu({ items, pathname }: { items: { name: string; href: string }[]; pathname: string }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);

  function close() {
    if (menu.current) menu.current.open = false;
  }

  const current = pathname === "/services" ? "page" : pathname.startsWith("/services/") ? "true" : undefined;

  return (
    <div className="service-nav">
      <Link className="service-nav-link" href="/services" aria-current={current} onClick={close}>Services</Link>
      <details className="dropdown" ref={menu} onKeyDown={(event) => {
        if (event.key === "Escape" && menu.current?.open) {
          close();
          summary.current?.focus();
        }
      }} onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}>
        <summary ref={summary} aria-label="Service categories"><ChevronDown size={15} aria-hidden="true" /></summary>
        <div className="dropdown-panel">
          <Link href="/services" aria-current={pathname === "/services" ? "page" : undefined} onClick={close}>All Services</Link>
          {items.map(({ name, href }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={close}>{name}</Link>
          ))}
        </div>
      </details>
    </div>
  );
}
