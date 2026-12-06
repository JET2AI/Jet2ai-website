import Link from "next/link";
import InteriorPage from "../interior-page";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <InteriorPage title="About Us" description="Jet2AI builds tailored AI and growth solutions. We start by listening to understand your operations, bottlenecks, and goals, then work with you when there’s a mutual fit.">
      <Link className="button" href="/#philosophy">Read Our Philosophy</Link>
    </InteriorPage>
  );
}
