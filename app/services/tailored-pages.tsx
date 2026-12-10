import { ArrowUpRight, CalendarCheck, ClipboardList, CreditCard, Layers, Settings, ShoppingBag, Store, UserRoundCheck, Users, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { services } from "../content";
import { ConsultationLink, DetailHero, DetailShortcuts } from "../service-design";
import { aiFees, channelPages, marketingPricing, recruitmentFees, recruitmentProcess, recruitmentRules, serviceCopy, shopifyBuilds } from "./service-copy";
import styles from "./tailored.module.css";

type Entry = { title: string; body: string };

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <header>
        <h2 id={`${id}-title`}>{title}</h2>
        {intro && <p>{intro}</p>}
      </header>
      {children}
    </section>
  );
}

function InfoCards({ items, icons }: { items: Entry[]; icons?: LucideIcon[] }) {
  return (
    <div className={styles.gridThree}>
      {items.map(({ title, body }, index) => {
        const Icon = icons?.[index];
        return (
          <article key={title} className={styles.card}>
            {Icon && <span className={styles.icon}><Icon size={22} aria-hidden="true" /></span>}
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        );
      })}
    </div>
  );
}

function Callout({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className={styles.callout} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

type Channel = keyof typeof channelPages;

export function ChannelPage({ channel, service }: { channel: Channel; service?: keyof typeof serviceCopy }) {
  const page = channelPages[channel];
  const detail = service ? serviceCopy[service] : undefined;
  const cards = services.filter(({ slug }) => (service ? [service] : page.slugs).some((item) => item === slug));
  const HeroIcon = cards[0].icon;

  return (
    <>
      <DetailHero label={page.label} title={detail?.title ?? page.title} description={detail ? cards[0].description : page.intro}
        icon={HeroIcon} backHref={detail ? `/services/${channel}` : undefined} backLabel={detail ? page.label : undefined}>
        <DetailShortcuts items={[{ id: "service-details", label: detail ? "How it works" : "Explore services" }, { id: "pricing", label: "Pricing" }]} />
      </DetailHero>
      <div className={`shell ${styles.body}`}>
        <Section id="service-details" title={detail ? "How it works" : page.label}>
          {detail ? (
            <div className={`${styles.card} ${styles.detail}`}>
              <p>{detail.body}</p>
              <ConsultationLink />
            </div>
          ) : (
            <div className={channel === "marketing" ? styles.gridThree : styles.gridTwo}>
              {cards.map(({ slug, icon: Icon }) => {
                const item = serviceCopy[slug as keyof typeof serviceCopy];
                return (
                  <article className={styles.card} key={slug}>
                    <span className={styles.icon}><Icon size={22} aria-hidden="true" /></span>
                    <h3><Link href={`/services/${slug}`}>{item.title}<ArrowUpRight size={17} aria-hidden="true" /></Link></h3>
                    <p>{item.body}</p>
                    <ConsultationLink />
                  </article>
                );
              })}
            </div>
          )}
        </Section>
        <Callout id="pricing" title="Pricing">
          {channel === "ai" ? (
            <>
              <p>Pricing varies depending on the package and scope you need, and includes three parts:</p>
              <InfoCards items={aiFees} icons={[Settings, CalendarCheck, CreditCard]} />
              <p>Because every setup is tailored to your business and volume, exact pricing is mapped out during your consultation.</p>
            </>
          ) : <p>{marketingPricing}</p>}
          <ConsultationLink />
        </Callout>
      </div>
    </>
  );
}

export function ShopifyPage() {
  return (
    <>
      <DetailHero label="Web Development Services" title="Shopify Web Development" icon={ShoppingBag}
        description="Right now, we build exclusively on Shopify, giving you a reliable, flexible website whether you run an established business or are launching a side hustle.">
        <DetailShortcuts items={[{ id: "shopify-builds", label: "What we build" }, { id: "getting-started", label: "Getting started" }]} />
      </DetailHero>
      <div className={`shell ${styles.body}`}>
        <Section id="shopify-builds" title="What We Build on Shopify" intro="Shopify isn't just for traditional retail. Depending on what you're building, we set up Shopify websites for:">
          <InfoCards items={shopifyBuilds} icons={[Store, ShoppingBag, Layers]} />
          <p>Basically, if you need a Shopify website, we can build it for your setup.</p>
          <ConsultationLink />
        </Section>
        <Callout id="getting-started" title="How Getting Started Works">
          <p>Like all of our tailored services, every Shopify build starts with a consultation so we can look at your goals, map out what you need, and see if we&apos;re a good fit to work together.</p>
          <p>(Remember: completing a consultation is required before purchasing a service, and doesn&apos;t guarantee client acceptance until both sides decide it&apos;s a mutual fit.)</p>
          <ConsultationLink />
        </Callout>
      </div>
    </>
  );
}

export function RecruitmentPage() {
  return (
    <>
      <DetailHero label="Recruitment Services" title="Independent Recruitment Services" icon={Users}
        description="We act as your independent recruiter for full-time, part-time, or contract hires across any industry, handling sourcing, screening, and interview scheduling so you make the final call.">
        <DetailShortcuts items={[{ id: "recruitment-process", label: "Recruitment process" }, { id: "fees", label: "Fees & payment" }, { id: "employer-access", label: "Employer access" }]} />
      </DetailHero>
      <div className={`shell ${styles.body}`}>
        <Section id="recruitment-process" title="How Our Recruitment Process Works" intro="We step in as your independent recruiter to get qualified candidates in front of you without wasting your time on raw applications.">
          <InfoCards items={recruitmentProcess} icons={[ClipboardList, UserRoundCheck, CalendarCheck]} />
          <p className={styles.note}><strong>What We Don&apos;t Cover:</strong> Our goal ends once the candidate is selected and signs. We do not help with onboarding.</p>
        </Section>
        <Section id="fees" title="Fees & Payment Terms" intro="Before we move forward, here is exactly how our recruitment fees and terms work:">
          <InfoCards items={recruitmentFees.slice(0, 3)} />
          <dl className={styles.terms}>
            {recruitmentFees.slice(3).map(({ title, body }) => (
              <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
            ))}
          </dl>
        </Section>
        <Section id="employer-access" title="Employer Account Access & Job Promotion Rules" intro="To run your hiring smoothly, we require a few clear boundaries from day one:">
          <InfoCards items={recruitmentRules} />
        </Section>
        <Callout id="recruitment-consultation" title="Start With a Consultation">
          <p>Like all of our tailored services, recruitment starts with a consultation so we can review your hiring needs, align on terms, and see if we&apos;re a mutual fit to work together. (Completing a consultation is required before purchasing a service and does not guarantee client acceptance until both sides decide it&apos;s a good fit.)</p>
          <ConsultationLink />
        </Callout>
      </div>
    </>
  );
}
