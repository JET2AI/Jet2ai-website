import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MoveUpRight, Zap } from "lucide-react";
import { categories, consultation, email } from "./content";
import MainNavigation from "./main-navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Jet2AI | Tailored AI & Growth Solutions", template: "%s | Jet2AI" },
  description: "Tailored AI, marketing, web development, recruitment, and business advisory services.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="site-header">
          <div className="shell header-inner">
            <Link className="brand" href="/"><Zap aria-hidden="true" size={23} fill="currentColor" /> Jet<span>2</span>AI</Link>
            <MainNavigation services={categories.map(({ name, slug }) => ({ name, slug }))} />
            <Link className="button button-small header-cta" href={consultation.href}>{consultation.label} <MoveUpRight size={15} aria-hidden="true" /></Link>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="shell footer-inner">
            <div className="footer-brand">
              <Link className="brand" href="/"><Zap aria-hidden="true" size={25} fill="currentColor" /> Jet<span>2</span>AI</Link>
            </div>
            <div className="footer-group">
              <nav aria-label="Footer navigation">
                <Link href="/">Home</Link>
                <Link href="/about">About Us</Link>
                <Link href="/careers">Career</Link>
              </nav>
            </div>
            <div className="footer-contact">
              <p>Contact us at: <a className="footer-email" href={`mailto:${email}`}><Mail size={18} aria-hidden="true" />{email}</a></p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
