import { ArrowRight, ScanSearch, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ConsultationLink } from "../service-design";
import styles from "./about.module.css";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <header className={styles.hero}>
        <div className={`shell ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p className={styles.label}>About Us</p>
            <h1>Built on Analysis, Honesty, and Mutual Fit</h1>
            <p>Real feedback, tailored solutions, and straight talk, with no scripted sales pitches or one-size-fits-all packages.</p>
          </div>
          <figure className={styles.portrait}>
            <div className={styles.photo}>
              <Image src="/mj-portrait.jpg" alt="MJ, CEO of Jet2AI" fill sizes="(max-width: 356px) calc(100vw - 62px), (max-width: 650px) 294px, 354px" />
            </div>
            <figcaption>MJ <span>CEO of Jet2AI</span></figcaption>
          </figure>
        </div>
      </header>
      <div className={`shell ${styles.content}`}>
        <div className={styles.stories}>
          <section className={`${styles.story} ${styles.founder}`} aria-labelledby="meet-mj">
            <span className={styles.storyIcon}><UserRound size={21} aria-hidden="true" /></span>
            <h2 id="meet-mj">Meet the CEO: MJ</h2>
            <p className={styles.lead}>I&apos;m MJ, CEO of Jet2AI.</p>
            <p>I&apos;ve worked in healthcare since I was 19. That environment teaches you how to handle pressure, meet high expectations, stay honest, and treat people right. Client satisfaction matters to me because I bring those standards into how I run this agency.</p>
            <p>That&apos;s why we don&apos;t do high-pressure sales pitches. We start with a consultation to see where your business actually stands, whether we can genuinely help, and if we&apos;re a good fit for each other. I&apos;d rather tell you what makes sense than push a package just to make a sale.</p>
          </section>
          <section className={`${styles.story} ${styles.analysis}`} aria-labelledby="why-analysis">
            <span className={styles.storyIcon}><ScanSearch size={21} aria-hidden="true" /></span>
            <h2 id="why-analysis">Why Analysis Comes First</h2>
            <p>I got into the business world in 2021, and over the past few years I&apos;ve spent a lot of time analyzing businesses across the U.S., from major restaurant chains to local service companies. Even big names make obvious mistakes across their websites, social media, and Google Maps presence, and smaller businesses often miss the exact gaps holding them back.</p>
            <p>Every business is different depending on its model, location, and audience. A platform or tactic that prints money for one business can flop for another, whether that&apos;s forcing the wrong social channel, making visitors fight a clunky website, or letting after-hours and weekend leads slip away before anyone follows up.</p>
            <p className={styles.takeaway}>Sometimes the biggest shift comes from simply seeing what you couldn&apos;t see before.</p>
          </section>
        </div>
        <section className={styles.work} aria-labelledby="how-we-work">
          <div className={styles.workLead}>
            <h2 id="how-we-work">How We Work</h2>
            <p>We start with a consultation to discuss your business needs, explore potential solutions, and determine whether we&apos;re a good fit to work together.</p>
          </div>
          <div className={styles.workDetails}>
            <p>If we both decide to move forward and you choose to purchase a service, we&apos;ll plan the next steps together.</p>
            <p>Assessments and consultations are usually handled directly by me, with occasional support from another team member.</p>
          </div>
          <div className={styles.actions}>
            <ConsultationLink />
            <Link className="text-link" href="/#services">Explore Services <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </section>
      </div>
    </>
  );
}
