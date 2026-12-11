"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";

export default function ServiceMenu({ items, pathname }: { items: { name: string; href: string }[]; pathname: string }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  const openedByHover = useRef(false);

  const close = useCallback(() => {
    openedByHover.current = false;
    if (menu.current) menu.current.open = false;
  }, []);

  useEffect(() => {
    function dismissOnEscape(event: KeyboardEvent) {
      const details = menu.current;
      if (event.key !== "Escape" || !details?.open) return;

      const focusWasInMenu = details.contains(document.activeElement);
      close();
      if (focusWasInMenu) summary.current?.focus();
    }

    document.addEventListener("keydown", dismissOnEscape);
    return () => document.removeEventListener("keydown", dismissOnEscape);
  }, [close]);

  const current = pathname === "/services" || pathname.startsWith("/services/") ? "true" : undefined;

  return (
    <details
      className="dropdown"
      ref={menu}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && !event.currentTarget.open) {
          openedByHover.current = true;
          event.currentTarget.open = true;
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && openedByHover.current && !event.currentTarget.contains(document.activeElement)) close();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <summary ref={summary} aria-current={current} onClick={(event) => {
        if (event.detail > 0 && openedByHover.current && menu.current?.open) {
          event.preventDefault();
          openedByHover.current = false;
        }
      }}>
        Services <ChevronDown size={15} aria-hidden="true" />
      </summary>
      <div className="dropdown-panel">
        <Link href="/services" aria-current={pathname === "/services" ? "page" : undefined} onClick={close}>All Services</Link>
        {items.map(({ name, href }) => (
          <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={close}>{name}</Link>
        ))}
      </div>
    </details>
  );
}
