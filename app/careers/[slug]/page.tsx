import type { Metadata } from "next";
import { BriefcaseBusiness, Globe, Laptop, MoveUpRight, Wallet, type LucideIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { DetailHero, DetailShortcuts } from "../../service-design";
import styles from "../careers.module.css";
import { jobs } from "../jobs";

type Props = { params: Promise<{ slug: string }> };

const factIcons: Record<string, LucideIcon> = {
  Position: BriefcaseBusiness,
  "Work Arrangement": Laptop,
  Compensation: Wallet,
  Territories: Globe,
};

export function generateStaticParams() {
  return jobs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: jobs.find((job) => job.slug === slug)?.title };
}

export default async function JobPage({ params }: Props) {
  const { slug } = await params;
  const job = jobs.find((item) => item.slug === slug);
  if (!job) notFound();

  return (
    <>
      <DetailHero label="Careers" title={job.title} icon={BriefcaseBusiness} backHref="/careers" backLabel="Open positions">
        <DetailShortcuts items={[{ id: "role-details", label: "Role details" }, { id: "application", label: "Submit an Application" }]} />
      </DetailHero>
      <article className={`shell ${styles.role}`} id="role-details" aria-label="Role details">
        <dl className={styles.facts}>
          {Object.entries(job.facts).map(([label, value]) => {
            const Icon = factIcons[label] ?? BriefcaseBusiness;
            return (
              <div key={label}>
                <dt>
                  <span className={styles.factIcon}><Icon size={19} aria-hidden="true" /></span>
                  {label}
                </dt>
                <dd>{value}</dd>
              </div>
            );
          })}
        </dl>
        <div className={styles.roleLayout}>
          <div className={styles.roleMain}>
            <div className={styles.copy}>
              {job.blocks.map((block, index) => {
                if (block.type === "list") return <ul key={index}>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
                if (block.type === "paragraph") return <p key={index}>{block.text}</p>;
                return block.level === 3 ? <h3 key={index}>{block.text}</h3> : <h2 key={index} id={`role-section-${index}`}>{block.text}</h2>;
              })}
            </div>
            <div id="application" className={styles.apply}>
              <a className="button" href={job.applyUrl} target="_blank" rel="noopener noreferrer">Submit an Application <MoveUpRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
          <nav className={styles.roleNav} aria-label="Job description sections">
            <h2>On this page</h2>
            <ul>
              {job.blocks.map((block, index) => block.type === "heading" && block.level === 2 && (
                <li key={index}><a href={`#role-section-${index}`}>{block.text}</a></li>
              ))}
            </ul>
            <a className={`text-link ${styles.roleNavApply}`} href={job.applyUrl} target="_blank" rel="noopener noreferrer">Submit an Application <MoveUpRight size={16} aria-hidden="true" /></a>
          </nav>
        </div>
      </article>
    </>
  );
}
