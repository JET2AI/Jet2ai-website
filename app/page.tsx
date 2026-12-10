import Link from "next/link";
import { ArrowDown, ArrowRight, MoveUpRight } from "lucide-react";
import { approaches, categories, consultation, services } from "./content";
import HeroWorkflow from "./hero-workflow";
import philosophy from "./philosophy.module.css";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="shell hero-inner">
          <div className="hero-copy">
            <h1>Tailored AI &amp; Growth Solutions. <span>Built Around Your Business.</span></h1>
            <p>No cookie-cutter packages. No high-pressure sales pitches. We analyze your operations, identify your biggest gaps, and build the exact systems you need to scale.</p>
            <div className="actions">
              <Link className="button" href={consultation.href}>{consultation.label} <MoveUpRight size={18} aria-hidden="true" /></Link>
              <Link className="text-link" href="/services/business-assessments">Or Start With a Business Assessment <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
            <a className="text-link workflow-jump" href="#example-workflow">Explore an Example Workflow <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
          <HeroWorkflow />
        </div>
      </section>
      <section id="services" className="section services">
        <div className="shell">
          <h2>Our Services</h2>
          <nav className="service-category-links" aria-label="Explore service categories">
            {categories.map(({ explore, href }) => explore && (
              <Link className="text-link" key={href} href={href}>{explore}<ArrowRight size={16} aria-hidden="true" /></Link>
            ))}
          </nav>
          <div className="service-grid">
            {services.map(({ slug, name, icon: Icon }) => (
              <Link className="service-card" key={slug} href={slug === "shopify-web-development" ? "/services/web-development" : `/services/${slug}`}>
                <Icon size={23} aria-hidden="true" />
                <span>{name}</span>
                <ArrowRight className="service-arrow" size={17} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className={`section ${philosophy.section}`} id="philosophy" aria-labelledby="philosophy-title">
        <div className={`shell ${philosophy.layout}`}>
          <div className={philosophy.heading}>
            <h2 id="philosophy-title">Why We Don&apos;t Do <span>&quot;One-Size-Fits-All&quot;</span></h2>
          </div>
          <div className={philosophy.copy}>
            <p>Most agencies try to sell you a pre-packaged solution before they even understand how your business works. We do the exact opposite.</p>
            <p>At Jet2AI, we believe real growth starts with listening. Before we ever build a system, launch a campaign, or recruit for your team, we need to look under the hood, analyze your bottlenecks, and understand your goals.</p>
            <p>When you reach out to work with us, you won&apos;t get a scripted sales pitch. You&apos;ll get a real consultation. Just as you are deciding if we are the right agency to hire, our team is also evaluating if we can genuinely deliver results for you. We only partner with businesses when we know it&apos;s a mutual fit.</p>
          </div>
        </div>
      </section>
      <section className="section approaches" id="get-started">
        <div className="shell">
          <h2>Three Ways to Work With Us</h2>
          <p className="intro">Start with a diagnostic report, get a standalone consultation, or begin a tailored service engagement.</p>
          <div className="approach-grid">
            {approaches.map((item) => (
              <article className="approach-card" key={item.title}>
                <h3>{item.title}</h3>
                <p><strong>Best for:</strong> {item.best}</p>
                <p><strong>How it works:</strong> {item.how}</p>
                <Link className="text-link" href={item.href}>{item.label} <ArrowRight size={17} aria-hidden="true" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section closing">
        <div className="shell split">
          <div>
            <h2>Ready to Find Out What Your Business Is Missing?</h2>
            <p>Order a PDF assessment, book a standalone consultation, or schedule your consultation to kick off a tailored service.</p>
          </div>
          <a className="button" href="#get-started">Get Started Today <MoveUpRight size={17} aria-hidden="true" /></a>
        </div>
      </section>
    </>
  );
}
