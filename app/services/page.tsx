import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { categories } from "../content";
import styles from "./overview.module.css";

export const metadata = { title: "Our Services" };

function CategoryCards({ categories: entries }: { categories: typeof categories }) {
  return (
    <div className={styles.grid}>
      {entries.map(({ name, slug, items, href }) => {
        const Icon = items[0].icon;
        const titleId = `category-${slug}`;

        return (
          <Link key={slug} className={styles.card} href={href} aria-labelledby={titleId}>
            <div className={styles.cardTop}>
              <span className={styles.icon}><Icon size={23} aria-hidden="true" /></span>
              <span className={styles.arrow}><ArrowUpRight size={19} aria-hidden="true" /></span>
            </div>
            <h3 id={titleId}>{name}</h3>
            {items.length > 1 ? (
              <ul className={styles.disciplines}>
                {items.map((item) => <li key={item.slug}>{item.name}</li>)}
              </ul>
            ) : <p>{items[0].description}</p>}
          </Link>
        );
      })}
    </div>
  );
}

export default function ServicesPage() {
  const tailored = categories.filter(({ explore }) => Boolean(explore));
  const advisory = categories.filter(({ explore }) => !explore);

  return (
    <>
      <header className={styles.hero}>
        <div className={`shell ${styles.heroInner}`}>
          <div>
            <h1>Our Services</h1>
            <p>Start with a diagnostic report, get a standalone consultation, or begin a tailored service engagement.</p>
          </div>
          <nav className={styles.shortcuts} aria-label="Browse services">
            <a href="#tailored-services">Tailored Services <ArrowDown size={18} aria-hidden="true" /></a>
            <a href="#assessments-consultations">Assessments &amp; Consultations <ArrowDown size={18} aria-hidden="true" /></a>
          </nav>
        </div>
      </header>
      <section id="tailored-services" className={`shell ${styles.section}`} aria-labelledby="tailored-title">
        <h2 id="tailored-title">Tailored Services</h2>
        <p>Every tailored service starts with a consultation.</p>
        <CategoryCards categories={tailored} />
      </section>
      <section id="assessments-consultations" className={styles.advisory} aria-labelledby="advisory-title">
        <div className={`shell ${styles.section}`}>
          <h2 id="advisory-title">Assessments &amp; Consultations</h2>
          <CategoryCards categories={advisory} />
        </div>
      </section>
    </>
  );
}
