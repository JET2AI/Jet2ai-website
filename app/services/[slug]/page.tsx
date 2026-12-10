import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { categories, consultation, services } from "../../content";
import { channelPages, serviceCopy } from "../service-copy";
import { AssessmentPage, ConsultationPage } from "../service-sections";
import { ChannelPage, RecruitmentPage, ShopifyPage } from "../tailored-pages";

type Props = { params: Promise<{ slug: string }> };

const pages = {
  "business-assessments": { title: "Business Assessments", Component: AssessmentPage },
  "business-consultations": { title: "Consultation Services", Component: ConsultationPage },
  "web-development": { title: "Shopify Web Development", Component: ShopifyPage },
  "recruitment-services": { title: "Recruitment Services", Component: RecruitmentPage },
};

export function generateStaticParams() {
  return [...new Set([...services, ...categories].map(({ slug }) => slug))].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = Object.hasOwn(pages, slug) ? pages[slug as keyof typeof pages] : undefined;
  return { title: page?.title ?? (services.find((item) => item.slug === slug) ?? categories.find((item) => item.slug === slug))?.name };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;

  if (slug === "consultation") permanentRedirect(consultation.href);
  if (slug === "assessment") permanentRedirect("/services/business-assessments");
  if (slug === "shopify-web-development") permanentRedirect("/services/web-development");

  if (slug === "ai" || slug === "marketing") return <ChannelPage channel={slug} />;

  if (Object.hasOwn(pages, slug)) {
    const { Component } = pages[slug as keyof typeof pages];
    return <Component />;
  }

  if (channelPages.ai.slugs.some((item) => item === slug)) return <ChannelPage channel="ai" service={slug as keyof typeof serviceCopy} />;
  if (channelPages.marketing.slugs.some((item) => item === slug)) return <ChannelPage channel="marketing" service={slug as keyof typeof serviceCopy} />;

  notFound();
}
