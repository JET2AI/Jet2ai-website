"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ServiceMenu from "./service-menu";

export default function MainNavigation({ services }: { services: { name: string; href: string }[] }) {
  const pathname = usePathname();

  return (
    <nav className="main-nav" aria-label="Main navigation">
      <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>Home</Link>
      <ServiceMenu items={services} pathname={pathname} />
      <Link href="/about" aria-current={pathname === "/about" ? "page" : undefined}>About Us</Link>
      <Link href="/careers" aria-current={pathname === "/careers" ? "page" : pathname.startsWith("/careers/") ? "true" : undefined}>Careers</Link>
    </nav>
  );
}
