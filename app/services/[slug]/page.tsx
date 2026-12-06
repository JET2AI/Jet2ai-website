import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { approaches, categories, consultation as consultationCta, inquiry, services } from "../../content";
import InteriorPage from "../../interior-page";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...new Set([...services, ...categories].map(({ slug }) => slug))].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: (services.find((item) => item.slug === slug) ?? categories.find((item) => item.slug === slug))?.name };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  const category = categories.find((item) => item.slug === slug);
  const backLink = <Link className="text-link" href="/#services"><ArrowLeft size={16} aria-hidden="true" /> All services</Link>;

  if (service) {
    const assessment = slug === "business-assessments";
    const consultation = slug === "business-consultations";
    const [assessmentDetails, consultationDetails, tailoredDetails] = approaches;
    const details = assessment ? assessmentDetails : consultation ? consultationDetails : tailoredDetails;
    return (
      <InteriorPage title={service.name} description={service.description} backLink={backLink}>
        <section className="expectation">
          <h2>What to expect</h2>
          <p>{details.how}</p>
        </section>
        {assessment || consultation ? (
          <a className="button" href={inquiry(service.name)}>{assessment ? "Request an Assessment by Email" : "Request a Consultation by Email"}</a>
        ) : (
          <Link className="button" href={consultationCta.href}>{consultationCta.label}</Link>
        )}
      </InteriorPage>
    );
  }

  if (!category) notFound();
  return (
    <InteriorPage title={category.name} backLink={backLink}>
      <div className="service-grid">
        {category.items.map(({ slug, name, icon: Icon }) => (
          <Link className="service-card" key={slug} href={`/services/${slug}`}><Icon size={25} aria-hidden="true" /><span>{name}</span></Link>
        ))}
      </div>
    </InteriorPage>
  );
}
