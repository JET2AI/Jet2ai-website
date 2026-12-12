import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";
import Link from "next/link";
import { DetailHero, DetailShortcuts } from "../service-design";
import { jobs } from "./jobs";
import styles from "./careers.module.css";

export const metadata = { title: "Careers" };

export default function CareersPage() {
  return (
    <>
      <div className={styles.listingHero}>
        <DetailHero label="Careers" title="Check Out Our Open Positions" icon={BriefcaseBusiness} backHref="/" backLabel="Home">
          {jobs.length > 0 && <DetailShortcuts items={[{ id: "open-positions", label: "Browse open positions" }]} />}
        </DetailHero>
      </div>
      <section id="open-positions" className={`shell ${styles.listings}`} aria-label="Open positions">
        {jobs.length === 0 && <p>There are no open positions at the moment.</p>}
        {jobs.map((job) => (
          <article className={styles.listing} key={job.slug}>
            <span className={styles.listingIcon}><BriefcaseBusiness size={22} aria-hidden="true" /></span>
            <h2>{job.listingTitle}</h2>
            <ul className={styles.listingFacts}>
              {["Territories", "Compensation"].map((fact) => job.facts[fact] && <li key={fact}>{job.facts[fact]}</li>)}
            </ul>
            <Link className="button" href={`/careers/${job.slug}`} aria-label={`Click to apply for ${job.listingTitle}`}>
              Click to apply <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </section>
    </>
  );
}
