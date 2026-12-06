import { inquiry } from "../content";
import InteriorPage from "../interior-page";

export const metadata = { title: "Careers" };

export default function CareersPage() {
  return (
    <InteriorPage title="Careers" description="Interested in working with Jet2AI? Get in touch to introduce yourself.">
      <a className="button" href={inquiry("Careers at Jet2AI")}>Contact Us About Careers</a>
    </InteriorPage>
  );
}
