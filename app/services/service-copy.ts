export const serviceCopy = {
  "ai-chatbots": {
    title: "AI Chatbot",
    body: 'Your always-on digital front door. While most websites sit there taking a nap when traffic spikes or late at night, this chatbot greets visitors, answers common questions, and grabs lead contact info before they bounce to a competitor. Zero dead air, zero "we\'ll get back to you Monday" lag, just steady lead capture around the clock.',
  },
  "ai-chatbot-receptionist": {
    title: "AI Chatbot Receptionist",
    body: "A step up from basic chat. Instead of just grabbing a name and email and hoping someone follows up later, this chatbot receptionist captures leads, asks qualifying questions so you know who's actually serious, books qualified prospects straight onto your calendar, and sends text reminders so they don't ghost you. Less back-and-forth, fewer no-shows, and a calendar that fills itself while you work.",
  },
  "ai-voice-agents": {
    title: "AI Voice Agent",
    body: "Built for the calls you can't grab in real time. Whether you're a solo operator out in the field, your front desk is swamped, your team clocks out at 5:00, or the phone rings at midnight on a Sunday, this voice agent picks up and captures lead details so opportunities don't go straight to voicemail and die. You don't have to pay for 24/7 human coverage just to stop losing after-hours and weekend leads.",
  },
  "ai-voice-receptionist": {
    title: "AI Voice Receptionist",
    body: "Full-throttle phone handling for busy operators and high-volume teams. It doesn't just catch the call and jot down a number. It captures leads, asks qualifying questions on the spot, locks appointments directly onto your calendar, and fires off text reminders. When your phone lines are slammed or you're tied up running the business, it keeps your pipeline moving without dropping the ball.",
  },
  "tiktok-management": {
    title: "TikTok Management",
    body: "Your brand doesn't grow on TikTok by recycling generic trends. We handle the heavy lifting by researching your competitors, pulling content ideas tailored to your specific type of business and location, editing the videos, and posting consistently. You get a steady stream of relevant short-form content without spending your evenings planning hooks or learning editing timelines.",
  },
  "youtube-shorts-management": {
    title: "YouTube Shorts Management",
    body: "Short-form discovery on YouTube works best when every video has a clear angle and a clean finish. We research your competitors, come up with tailored content ideas for your business type and location, edit the Shorts, and handle the posting for you. Instead of letting raw clips pile up on your camera roll, you get consistent Shorts built to reach people searching and scrolling every day.",
  },
  "facebook-ads-management": {
    title: "Facebook Ads Management",
    body: "Paid ads only pay off when the targeting, creative, and follow-up path actually line up. We research your competitors, build out ad campaigns, and actively manage and optimize your Facebook ads. Need extra support around the campaign, like setting up a Facebook lead form, a landing page, or a lead magnet? We can discuss and include those extras depending on what your funnel needs.",
  },
};

export const channelPages = {
  ai: {
    label: "AI Services",
    title: "AI Agents & Receptionists That Work Around the Clock",
    intro: "Every build is tailored to your workflow, starting with a consultation so we get the setup right the first time.",
    slugs: ["ai-chatbots", "ai-chatbot-receptionist", "ai-voice-agents", "ai-voice-receptionist"],
  },
  marketing: {
    label: "Marketing Services",
    title: "Targeted Marketing Channels That Fit How You Grow",
    intro: "Pick the exact channel your business needs: TikTok, YouTube Shorts, or Facebook Ads. Every engagement starts with a consultation so we build around your market, offer, and goals.",
    slugs: ["tiktok-management", "youtube-shorts-management", "facebook-ads-management"],
  },
} as const;

export const aiFees = [
  { title: "Setup Fee", body: "Covers building, configuring, and connecting your AI agent or receptionist to your workflow." },
  { title: "Recurring Monthly Fee", body: "Covers ongoing hosting, maintenance, and active support." },
  { title: "Usage-Based Fees", body: "Scales with how often your chatbot sends messages or your voice AI handles calls." },
];

export const marketingPricing = "Pricing depends on the package and scope you need. Because every business, market, and campaign setup is different, we don't force cookie-cutter tiers. Exact pricing is scoped during your consultation based on what you're looking to run and manage.";

export const consultationPlans = [
  {
    title: "Single-Service Consultation",
    price: "$300",
    paragraphs: [
      "A focused, one-on-one consultation dedicated to a specific service area selected by the client.",
      "Jet2AI researches and evaluates the selected area of the business, identifies strengths and weaknesses, explores opportunities for improvement, and provides tailored recommendations.",
    ],
    listTitle: "Depending on the selected area, the consultation may include:",
    items: [
      "Review and analysis of the selected business service or area.",
      "Identification of gaps, weaknesses, and opportunities.",
      "Recommendations tailored to the business's goals and requirements.",
      "Discussion of potential strategies and solutions.",
      "Opportunity to ask questions and receive professional guidance.",
    ],
  },
  {
    title: "Comprehensive Business Consultation",
    price: "$1,497",
    paragraphs: [
      "A broader business consultation designed to evaluate multiple aspects of a company's operations, online presence, and customer acquisition strategy.",
      "Jet2AI conducts a more extensive review of the business to identify opportunities, challenges, and areas where improvements may support business growth.",
    ],
    listTitle: "Depending on the business, the consultation may include:",
    items: [
      "Website and online presence analysis.",
      "Social media presence and marketing evaluation.",
      "Google Business Profile review, where relevant.",
      "Marketing and advertising strategy evaluation.",
      "Customer acquisition and lead-generation opportunities.",
      "Identification of weaknesses and areas for improvement.",
      "Personalized recommendations and potential solutions.",
      "Discussion of relevant Jet2AI services.",
    ],
  },
];

export const assessmentPlans = [
  {
    title: "Single-Service Assessment",
    price: "$197",
    paragraphs: [
      "A personalized PDF assessment focused on one selected business area so you can see where flaws or gaps are costing you online.",
      "It helps you get a clear view of how you show up in that specific area and what problems may be working against you.",
    ],
    listTitle: "The report includes:",
    items: [
      "Analysis of the selected business area and how it presents online.",
      "Identification of gaps, flaws, mistakes, and weaknesses.",
      "Areas that may require improvement.",
    ],
    note: "This is a written diagnostic report only. It identifies problems and gaps without a live consultation or actionable fix plans.",
  },
  {
    title: "Comprehensive Business Assessment",
    price: "$997",
    paragraphs: ["A broader PDF report evaluating multiple areas of your business to show you the bigger picture of how you come across online and where problems or blind spots exist."],
    listTitle: "Depending on the business, the assessment may include:",
    items: [
      "Website and online presence.",
      "Social media platforms.",
      "Google Business Profile, where relevant.",
      "Marketing and advertising.",
      "Customer acquisition and lead generation.",
      "Business visibility and positioning.",
      "Identified gaps, flaws, mistakes, and opportunities.",
    ],
    note: "This PDF report highlights where your online presence has gaps, weaknesses, and mistakes. It does not include a live consultation or step-by-step solutions.",
  },
];

export const shopifyBuilds = [
  { title: "Service Businesses", body: "Restaurants, cafes, barbershops, salons, medical, stores, gas stations, mechanic, lawn care, law practices, real estate agents, and virtually any service-based business." },
  { title: "Physical Products", body: "Brands selling tangible goods and inventory online." },
  { title: "Side Hustles & Online Models", body: "Dropshipping stores, print-on-demand shops, and digital product storefronts, even if you're starting small or building a side project rather than a traditional brick-and-mortar business." },
];

export const recruitmentProcess = [
  { title: "Job Postings", body: "We post the open roles using your existing employer accounts." },
  { title: "Screening & Initial Interviews", body: "We screen applicants and conduct initial interviews to filter for fit and qualifications." },
  { title: "Scheduling & Final Decision", body: "We schedule interviews between you and the candidates who pass screening. You make the final hiring decision." },
];

export const recruitmentFees = [
  { title: "Full-Time Hires", body: "Starts at 30% of the annual salary." },
  { title: "Contract Hires", body: "Starts at 50% of the contract agreement." },
  { title: "Part-Time Hires", body: "Terms and fee structure are discussed and confirmed during your consultation." },
  { title: "Bonuses & Relocation", body: "Relocation assistance and signing bonuses are included in the compensation figures we get paid on." },
  { title: "When Payment Is Due", body: "Payment is due as soon as the candidate signs the contract." },
  { title: "One-Week Refund Window Only", body: "You only have one week (7 days) after the candidate signs the contract to qualify for a refund. If the candidate fails a background check, fails a drug test, or withdraws and decides not to work with you within that one-week period, we refund everything you paid. After that one-week window ends, payments are non-refundable." },
];

export const recruitmentRules = [
  { title: "Employer Board Access", body: "You must give us access to your employer accounts, such as Indeed Employer, LinkedIn Employer, or whichever job boards you normally use to post roles." },
  { title: "No Posting Under Our Name", body: "We do not post jobs on our own third-party accounts on your behalf; postings go through your employer access." },
  { title: "Sponsored / Promoted Jobs", body: "We do not pay for promoted or boosted job listings. Any paid promotion or ad spend on job boards is paid directly by you." },
];
