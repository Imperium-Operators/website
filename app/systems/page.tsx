import { EditorialSection, PageIntro, TextLink } from "../../components/editorial";
import { Continuity } from "../../components/figures";
import { ProductField } from "../../components/product-field";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata("Product", "Imperium is developing a personal intelligence system for planning, decisions, and authorized work.", "/systems/");

export default function Systems() {
  return (
    <div className="shell interior">
      <PageIntro label="Product in development" title="Your work, in context.">
        Imperium is designed around your objectives, projects, and decisions. You decide what the system can carry forward and what it can do on your behalf.
      </PageIntro>
      <EditorialSection title="Contextual understanding">
        <p>We are exploring how to represent objectives, knowledge, decisions, relationships, resources, and constraints, and how to select the context relevant to a particular decision.</p>
      </EditorialSection>
      <EditorialSection title="Strategic and tactical reasoning">
        <p>We are investigating how systems can help formulate problems, compare approaches, prioritize work, and recognize when new evidence warrants a change of course.</p>
        <ProductField />
      </EditorialSection>
      <EditorialSection title="Personal computational ecosystems">
        <p>We are exploring shared foundations that connect projects, information, tools, agents, and workflows in different ways for each individual. The environment should adapt as their responsibilities change.</p>
      </EditorialSection>
      <EditorialSection title="Human and computational collaboration">
        <p>A practitioner and a computational system may each contribute to diagnosis, planning, or review. We are exploring how to share that work according to the situation and preserve the individual’s authority over decisions.</p>
      </EditorialSection>
      <EditorialSection title="Authorized execution">
        <p>Specialized agents and workflows could take on operational tasks within explicit permissions. We are developing ways to show what an action depends on, ask for approval where needed, and make outcomes reviewable.</p>
      </EditorialSection>
      <EditorialSection title="Continuity across projects">
        <p>Projects and roles change. We are exploring whether a correctable, compartmentalized model of the individual can improve assistance across transitions. The individual should control what carries forward.</p>
        <Continuity />
      </EditorialSection>
      <EditorialSection title="Illustrative environments">
        <dl className="examples">
          <div><dt>Researchers</dt><dd>Synthesize literature and coordinate experiments.</dd></div>
          <div><dt>Independent builders</dt><dd>Compare product choices and manage dependencies.</dd></div>
          <div><dt>Community leaders</dt><dd>Plan initiatives and coordinate partnerships.</dd></div>
          <div><dt>Professionals</dt><dd>Weigh commitments and prepare decisions across roles.</dd></div>
          <div><dt>Organizations</dt><dd>Coordinate shared actions while preserving information boundaries.</dd></div>
        </dl>
      </EditorialSection>
      <div className="link-group interior-links"><TextLink href="/research/">Research directions</TextLink></div>
    </div>
  );
}
