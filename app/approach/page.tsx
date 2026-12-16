import { EditorialSection, PageIntro, TextLink } from "../../components/editorial";
import { DecisionField, IntelligenceLoop } from "../../components/figures";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata("Approach", "How Imperium formulates problems, weighs strategic alternatives, and supports independent judgment.", "/approach/");

export default function Approach() {
  return (
    <div className="shell interior">
      <PageIntro label="Approach" title="Understanding before action.">
        Before a decision deserves execution, it deserves a clear account of the situation it is meant to change.
      </PageIntro>
      <EditorialSection title="The capacity gap">
        <p>People pursuing complex objectives face competing priorities, incomplete information, and finite time. Institutions distribute this work across specialists. Individuals often have to gather evidence, choose a direction, and carry out the work themselves.</p>
      </EditorialSection>
      <EditorialSection title="Formulating the problem">
        <p>When a project falls behind, a better schedule only helps if scheduling is the cause. We first identify the objective, test assumptions, and look for the constraint that actually changes the decision.</p>
      </EditorialSection>
      <EditorialSection title="Strategy and tactics">
        <p>Strategy compares ways to reach a longer-term objective. Tactics translate a chosen approach into actions under current constraints. The effects of those actions reveal when to adjust a tactic or reconsider the strategy itself.</p>
      </EditorialSection>
      <div className="interior-figure"><DecisionField /></div>
      <EditorialSection title="Judgment as circumstances change">
        <p>Procedures capture useful patterns. When priorities, evidence, or resources change, a tactician interprets the situation and revises the plan. Imperium develops human and computational ways to exercise that judgment.</p>
      </EditorialSection>
      <EditorialSection title="Human agency">
        <p>The individual decides what to pursue and which consequential actions to authorize. Assistance should make assumptions and uncertainty visible, offer alternatives, and make correction or disagreement easy.</p>
      </EditorialSection>
      <EditorialSection title="The intelligence loop">
        <IntelligenceLoop />
      </EditorialSection>
      <div className="link-group interior-links"><TextLink href="/systems/">Explore the product</TextLink><TextLink href="/research/">Research directions</TextLink></div>
    </div>
  );
}
