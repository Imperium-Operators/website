import adaptive from "../../assets/adaptive-interaction.webp";
import longitudinal from "../../assets/longitudinal-intelligence.webp";
import strategy from "../../assets/strategic-reasoning.webp";
import { PageIntro, ResearchIndex } from "../../components/editorial";
import { research } from "../../content/research";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata("Research", "Imperium’s research directions in situational understanding, strategic reasoning, and adaptive action.", "/research/");

const artwork = {
  "strategic-reasoning": strategy,
  "adaptive-interaction": adaptive,
  "longitudinal-intelligence": longitudinal,
};

const illustrated = research.filter(({ slug }) => slug in artwork);
const remaining = research.filter(({ slug }) => !(slug in artwork));

export default function Research() {
  return (
    <div className="shell interior">
      <PageIntro label="Research" title="Research at Imperium.">
        We investigate how human and computational systems can improve situational judgment, strategic reasoning, and adaptive action while preserving human agency.
      </PageIntro>
      <section aria-labelledby="research-index">
        <h2 id="research-index" className="eyebrow index-label">Research agenda</h2>
        <ResearchIndex entries={[...illustrated, ...remaining]} artwork={artwork} />
      </section>
    </div>
  );
}
