import { AccessPolicy } from "../../components/chrome";
import { EditorialSection, PageIntro, TextLink } from "../../components/editorial";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata("About", "About Imperium, an emerging independent research and engineering institution, and its private engagement model.", "/about/");

export default function About() {
  return (
    <div className="shell interior">
      <PageIntro label="About" title="Building Imperium.">
        Imperium is an independent research and engineering initiative developing a personal intelligence system for complex work.
      </PageIntro>
      <EditorialSection title="Begin with the problem">
        <p>We identify what limits effective action before choosing an intervention. Human practitioners and computational systems can both contribute to understanding, judgment, and execution. The individual retains control of their objectives and decisions.</p>
      </EditorialSection>
      <EditorialSection title="Research and engineering">
        <p>We study the science of judgment, reasoning, and human-computer collaboration. That work informs how we design and evaluate the product.</p>
        <TextLink href="/research/">Research at Imperium</TextLink>
      </EditorialSection>
      <EditorialSection title="Private engagements">
        <p>Imperium develops its systems through private engagements and selected collaborations.</p>
        <AccessPolicy />
      </EditorialSection>
    </div>
  );
}
