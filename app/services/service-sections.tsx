import { Check, Clock3, FileText, Mail } from "lucide-react";
import Link from "next/link";
import { consultation, email, inquiry, services } from "../content";
import { DetailHero, DetailShortcuts, Highlight } from "../service-design";
import styles from "../service-design.module.css";
import advisory from "./advisory.module.css";
import { assessmentPlans, consultationPlans } from "./service-copy";

type Term = { title: string; body: string };
type Plan = (typeof consultationPlans)[number] & { note?: string };

function gmailComposeUrl(subject: string) {
  const query = new URLSearchParams({ view: "cm", fs: "1", to: email, su: subject });
  return `https://mail.google.com/mail/?${query}`;
}

function Terms({ items }: { items: Term[] }) {
  return (
    <dl className={styles.terms}>
      {items.map(({ title, body }) => <div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}
    </dl>
  );
}

function PlanCards({ plans, assessment = false }: { plans: Plan[]; assessment?: boolean }) {
  return (
    <section id="compare-options" className={advisory.comparison} aria-labelledby="comparison-title">
      <h2 id="comparison-title">{assessment ? "Compare Assessments" : "Compare Consultations"}</h2>
      <div className={advisory.grid}>
        {plans.map(({ title, price, paragraphs, listTitle, items, note }) => (
          <article className={advisory.plan} key={title}>
            <header className={advisory.planHeader}>
              <h3>{title}</h3>
              <p className={advisory.price}>{price}</p>
            </header>
            <div className={advisory.planBody}>
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <div className={advisory.inclusions}>
                <p className={styles.listTitle}>{listTitle}</p>
                <ul className={styles.checklist}>
                  {items.map((item) => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}
                </ul>
              </div>
              {note && <p className={styles.note}><strong>Note:</strong> {note}</p>}
              {assessment && (
                <div className={advisory.delivery}>
                  <Clock3 size={18} aria-hidden="true" />
                  <p><strong>Delivery:</strong> Within 7–10 business days after payment and receipt of the required business information.</p>
                </div>
              )}
              <div className={advisory.action}>
                <a
                  className="button"
                  href={gmailComposeUrl(title)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Mail size={17} aria-hidden="true" />
                  {assessment ? "Request an Assessment by Email" : "Request a Consultation by Email"}
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ConsultationPage() {
  const Icon = services.find(({ slug }) => slug === "business-consultations")!.icon;
  return (
    <>
      <DetailHero label="Consultation Services" title="Focused Strategy & Business Consultations" icon={Icon}
        description="Real diagnosis, honest feedback, and tailored recommendations, whether you want a standalone roadmap or the starting point for a service build.">
        <DetailShortcuts items={[{ id: "compare-options", label: "Compare Consultations" }, { id: "request-details", label: "How Consultations Work" }]} />
      </DetailHero>
      <div className={`shell ${styles.body}`}>
        <PlanCards plans={consultationPlans} />
        <Highlight id="request-details" title="How Consultations Work">
          <Terms items={[
            { title: "Standalone Option", body: "You can purchase either consultation on its own with no obligation to buy ongoing services. Take the feedback and recommendations and run with them yourself." },
            { title: "Required Before Services (No Guaranteed Acceptance)", body: "If you want to purchase a service from Jet2AI, completing a consultation comes first, but it does not guarantee that we will take you as a client. After the consultation, our team discusses what we found and evaluates whether we are a good fit for each other. You decide if you want to purchase the service from us, and we decide if we take you on as a client." },
          ]} />
          <p>Email us at <a className="text-link" href={inquiry("Business Consultation")}>{email}</a> to request a consultation.</p>
        </Highlight>
      </div>
    </>
  );
}

export function AssessmentPage() {
  return (
    <>
      <DetailHero label="Assessment Services" title="Written Business Assessments (PDF Reports)" icon={FileText}
        description="Objective diagnostic reports delivered as a PDF, showing you what's flawed, missing, or holding your online presence back, without live calls or step-by-step fixes.">
        <DetailShortcuts items={[{ id: "compare-options", label: "Compare Assessments" }, { id: "request-details", label: "Report Scope" }]} />
      </DetailHero>
      <div className={`shell ${styles.body}`}>
        <PlanCards plans={assessmentPlans} assessment />
        <Highlight id="request-details" title="What This Assessment Is and Isn’t">
          <Terms items={[
            { title: "Diagnostic PDF Only", body: "You get a written breakdown pointing out potential flaws, gaps, mistakes, and how your business appears online in the targeted area or across your broader presence." },
            { title: "Not a Consultation or Fix Guide", body: "This does not include a live meeting or actionable steps/solutions to fix the issues." },
          ]} />
          <p>If you want a live discussion with tailored feedback and solutions, check out <Link className="text-link" href={consultation.href}>Consultation Services</Link>.</p>
          <p>Email us at <a className="text-link" href={inquiry("Business Assessment")}>{email}</a> to request an assessment.</p>
        </Highlight>
      </div>
    </>
  );
}
