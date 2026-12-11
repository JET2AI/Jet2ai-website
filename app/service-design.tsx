import { ArrowDown, ArrowLeft, MoveUpRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { consultation } from "./content";
import styles from "./service-design.module.css";

export function DetailHero({ label, title, description, icon: Icon, backHref = "/services", backLabel = "All services", children }: {
  label: string;
  title: string;
  description?: string | readonly string[];
  icon: LucideIcon;
  backHref?: string;
  backLabel?: string;
  children?: ReactNode;
}) {
  const paragraphs = typeof description === "string" ? [description] : description;

  return (
    <header className={styles.hero}>
      <div className={`shell ${styles.heroInner}`}>
        <div>
          <Link className={styles.backLink} href={backHref}><ArrowLeft size={16} aria-hidden="true" />{backLabel}</Link>
          <p className={styles.label}>{label}</p>
          <h1>{title}</h1>
          {paragraphs?.map((paragraph) => <p className={styles.description} key={paragraph}>{paragraph}</p>)}
          {children}
        </div>
        <div className={styles.emblem} aria-hidden="true"><Icon strokeWidth={1.4} /></div>
      </div>
    </header>
  );
}

export function ConsultationLink() {
  return <Link className="button" href={consultation.href}>{consultation.label}<MoveUpRight size={17} aria-hidden="true" /></Link>;
}

export function DetailShortcuts({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav className={styles.shortcuts} aria-label="On this page">
      {items.map(({ id, label }) => <a href={`#${id}`} key={id}>{label}<ArrowDown size={15} aria-hidden="true" /></a>)}
    </nav>
  );
}

export function Highlight({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className={styles.highlight}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
