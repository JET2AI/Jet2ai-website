import { AudioLines, CalendarDays, Compass, Headset, Megaphone, MessageSquare, Music2, Play, Search, ShoppingBag, Users } from "lucide-react";

export const email = "contact@jet2aigroup.com";
export const inquiry = (subject: string) => `mailto:${email}?subject=${encodeURIComponent(subject)}`;
export const consultation = { href: "/services/business-consultations", label: "Book a Consultation" };

export const services = [
  { slug: "ai-chatbots", name: "AI Chatbots", icon: MessageSquare, description: "Give customers a way to get answers and find the right next step through a chat assistant built around your business." },
  { slug: "ai-chatbot-receptionist", name: "AI Chatbot Receptionist", icon: CalendarDays, description: "Handle incoming chat inquiries and appointment requests through a receptionist that follows your team's processes." },
  { slug: "ai-voice-agents", name: "AI Voice Agents", icon: AudioLines, description: "Use a voice agent to handle routine conversations and route calls that need your team's attention." },
  { slug: "ai-voice-receptionist", name: "AI Voice Receptionist", icon: Headset, description: "Answer incoming calls, capture caller details, and help customers take the next step." },
  { slug: "business-assessments", name: "Business Assessments", icon: Search, description: "Get a PDF audit of a specific area or your entire online presence, with a clear account of current gaps." },
  { slug: "business-consultations", name: "Business Consultations", icon: Compass, description: "Work through your business challenges in a paid standalone session and leave with a tailored roadmap." },
  { slug: "shopify-web-development", name: "Shopify Web Development", icon: ShoppingBag, description: "Plan and build a Shopify storefront around your products, operations, and customer needs." },
  { slug: "tiktok-management", name: "TikTok Management", icon: Music2, description: "Build and manage a TikTok content plan aligned with your audience and goals." },
  { slug: "youtube-shorts-management", name: "YouTube Shorts Management", icon: Play, description: "Plan and manage short-form YouTube content around your channel and audience." },
  { slug: "facebook-ads-management", name: "Facebook Ads Management", icon: Megaphone, description: "Plan and manage Facebook ad campaigns around your offer, audience, and business goals." },
  { slug: "recruitment-services", name: "Recruitment Services", icon: Users, description: "Get support finding candidates for roles shaped by your team's needs." },
];

export const categories = [
  { name: "AI Services", slug: "ai", href: "/services/ai", explore: "Explore AI Services", items: services.slice(0, 4) },
  { name: "Marketing Services", slug: "marketing", href: "/services/marketing", explore: "Explore Marketing Services", items: services.slice(7, 10) },
  { name: "Consultation Services", slug: "consultation", href: consultation.href, items: services.slice(5, 6) },
  { name: "Assessment Services", slug: "assessment", href: "/services/business-assessments", items: services.slice(4, 5) },
  { name: "Web Development Services", slug: "web-development", href: "/services/web-development", explore: "Explore Shopify Web Development", items: services.slice(6, 7) },
  { name: "Recruitment Services", slug: "recruitment-services", href: "/services/recruitment-services", explore: "Explore Recruitment Services", items: services.slice(10) },
];

export const approaches = [
  {
    title: "The Business Assessment (PDF Audit)",
    best: "Business owners who want a clear, objective look at what's holding them back.",
    how: "We review a specific area or your entire online presence and deliver a straightforward PDF report outlining your current gaps and weaknesses. (Note: This is a diagnostic report only and does not include implementation or custom solutions.)",
    label: "Order an Assessment",
    href: "/services/business-assessments",
  },
  {
    title: "Standalone Business Consultation",
    best: "Leaders who want expert eyes on their business and a clear roadmap, with zero obligation to buy ongoing services.",
    how: "You purchase and schedule a dedicated consultation session with our team on its own, completely separate from any service purchase. We analyze your business, uncover hidden weaknesses, and hand you our honest feedback and tailored solutions. You are free to take that roadmap and execute it yourself, no strings attached.",
    label: "Book a Standalone Consultation",
    href: consultation.href,
  },
  {
    title: "Tailored Services (Consultation Required)",
    best: "Businesses ready for us to build their AI systems, develop their Shopify store, manage an individual marketing channel (TikTok, YouTube Shorts, or Facebook Ads), or handle recruitment.",
    how: "Because we don't believe in one-size-fits-all solutions, you cannot buy a service on its own without first purchasing and completing a consultation. We do the consultation to give you our feedback, present tailored solutions, and see what you actually need. Then both sides decide if we are a good fit to work together before any service moves forward.",
    label: "Explore Tailored Services",
    href: "/services",
  },
];
