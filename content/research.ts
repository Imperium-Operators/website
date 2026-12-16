export type ResearchKind = "Research direction" | "Working note" | "Essay" | "White paper" | "Technical report" | "Publication";

export type ResearchEntry = {
  slug: string;
  title: string;
  kind: ResearchKind;
  abstract: string;
  themes: string[];
  sections: { title: string; paragraphs: string[]; questions?: string[] }[];
  related: string[];
};

export const research: readonly ResearchEntry[] = [
  {
    slug: "strategic-reasoning",
    title: "Strategic reasoning under uncertainty",
    kind: "Research direction",
    abstract: "How can computational systems formulate problems, compare plausible approaches, and revise a strategy as evidence changes?",
    themes: ["Problem formulation", "Uncertainty", "Strategy revision"],
    sections: [
      { title: "The problem", paragraphs: [
        "A reasoner may produce a coherent plan for the wrong objective. When an independent researcher asks how to publish sooner, the relevant problem may be a missing collaborator, an unresolved methodological issue, or a disagreement about what would count as a credible result. Each interpretation suggests a different action and makes different evidence worth collecting.",
        "Strategic decisions also involve uncertainty about the world and about the objective itself. A person may know that progress has stalled while still weighing what to preserve, what to trade away, and how much a delay would cost."
      ] },
      { title: "Foundational questions", paragraphs: [], questions: [
        "How can a system record competing formulations without treating provisional goals as settled?",
        "What evidence justifies revising a strategy already in motion?",
        "When is gathering further information worth the cost of delay?"
      ] },
      { title: "Proposed investigations", paragraphs: [
        "We would represent strategies as alternatives tied to explicit assumptions, constraints, and expected signals. A system might identify which assumptions distinguish two approaches and suggest a small, reversible action that could clarify the choice. A short rationale would retain the reason for choosing a course and the conditions under which to reconsider it.",
        "One experiment could introduce new information partway through a staged planning task. Comparing versions with and without explicit assumptions would help isolate whether the representation improves revision or simply increases the amount of material a person must read.",
        "We would vary how long it takes to obtain a useful signal and how costly it is to change course afterward. A short inquiry might be justified before a difficult commitment, while a reversible action could reveal the same information sooner. Participants could identify when each form of inquiry helps them decide."
      ] },
      { title: "Evaluation", paragraphs: [
        "We would assess problem formulation and revision separately. Reviewers could judge whether proposed alternatives address the same problem, surface relevant tradeoffs, and account for stated constraints. After new evidence arrives, we would inspect whether the system updates the affected parts of the plan and gives a defensible reason to preserve or change the rest.",
        "Outcomes should be interpreted alongside the information available at decision time. A reasonable choice can turn out poorly, while a weak rationale can benefit from favorable circumstances."
      ] },
      { title: "Human agency", paragraphs: [
        "A useful system should help someone see which decision they are making and why it matters. The individual should be able to reject a formulation, change the objective, and understand how those changes affect the alternatives."
      ] }
    ],
    related: ["cognitive-modeling", "longitudinal-intelligence"],
  },
  {
    slug: "cognitive-modeling",
    title: "Cognitive operational modeling",
    kind: "Research direction",
    abstract: "How should a computational system represent a person’s objectives, decisions, relationships, and constraints as they evolve?",
    themes: ["Knowledge representation", "Dependencies", "Correction"],
    sections: [
      { title: "The problem", paragraphs: [
        "A person’s operating environment includes commitments, resources, relationships, and beliefs that may never appear in a single project record. A proposed action can look sensible in isolation while undermining a commitment elsewhere. To help with the decision, a system needs a representation of those dependencies and the ability to explain why they matter.",
        "Some facts are explicit, such as a deadline. Others are uncertain, such as whether a collaborator has agreed to take responsibility. Treating both as equally settled can produce misleading advice."
      ] },
      { title: "Foundational questions", paragraphs: [], questions: [
        "How should a system distinguish an objective, an obligation, and a preference?",
        "Which relationships between decisions and actions are worth representing explicitly?",
        "How can an individual inspect and revise an inference that affects a recommendation?"
      ] },
      { title: "Proposed investigations", paragraphs: [
        "We would compare structured representations with less formal records of the same situation. A structured model might distinguish a proposed dependency from a confirmed one and attach its source, scope, and conditions. An alternative could retain free-form notes and reconstruct relevant relationships at the point of decision.",
        "A series of tasks could ask people to adjust a project after a resource changes. We would give the system partial and sometimes conflicting context and observe whether it surfaces the discrepancy. A correction made once should affect later recommendations wherever that fact is relevant, within the permission boundaries set by the individual.",
        "Another task could vary who supplied the information. An individual’s statement of intent, a collaborator’s tentative estimate, and a system’s inference may all describe the same piece of work. Keeping those claims distinct would let us study when combining records is useful and when it obscures a disagreement that someone must resolve."
      ] },
      { title: "Evaluation", paragraphs: [
        "We would examine whether a model identifies conflicts, tracks the effects of a changed assumption, and presents a useful explanation without asking the person to maintain a detailed profile. Tests should include records that appear similar but belong to different projects or roles.",
        "We would also measure the cost of correction. A representation is difficult to trust if a person cannot identify which claim drove a recommendation or if a local edit produces changes that are hard to predict."
      ] },
      { title: "Human agency", paragraphs: [
        "Operational models should remain inspectable and revisable because they can influence which options a person sees. The individual should determine which commitments matter and which inferences can be used in another context."
      ] }
    ],
    related: ["contextual-intelligence", "longitudinal-intelligence"],
  },
  {
    slug: "adaptive-interaction",
    title: "Adaptive human-computer interaction",
    kind: "Research direction",
    abstract: "How can assistance adapt to a person’s situation while keeping oversight meaningful and interruption proportionate?",
    themes: ["Intervention timing", "Interaction design", "Oversight"],
    sections: [
      { title: "The problem", paragraphs: [
        "Assistance can become counterproductive when it interrupts at the wrong moment or hides a consequential decision inside an otherwise routine step. The same suggestion may be valuable during planning and distracting during focused work. Its timing, format, and level of detail affect whether someone can use it.",
        "Adaptation also changes what people expect from a system. If an interface sometimes requests approval and sometimes proceeds, the individual needs a clear understanding of which authority they granted and when a decision will return to them."
      ] },
      { title: "Foundational questions", paragraphs: [], questions: [
        "Which signals can help an interface distinguish useful intervention from interruption?",
        "What information enables informed review at different levels of consequence?",
        "How should people control an adaptation that changes what they see or when they are interrupted?"
      ] },
      { title: "Proposed investigations", paragraphs: [
        "We would compare interventions delivered immediately, collected into a review, and held until a relevant decision point. A participant might prepare a research plan while new information arrives at intervals. Some inputs would alter a foundational assumption. Others could wait until the next review.",
        "We would also compare ways to present a recommendation. One format might show a short account of the assumption and proposed action, with evidence available on demand. Another might present alternatives alongside the recommendation. We would hold the underlying reasoning constant to distinguish interface effects from differences in recommendation quality.",
        "We would test recovery after a mistaken interruption. Participants could defer an idea, undo a preference inferred from an earlier dismissal, or bring back a recommendation they missed. Observing these actions would show whether people can steer an adaptive interface when the system has misread their reasons or circumstances."
      ] },
      { title: "Evaluation", paragraphs: [
        "We would assess interruption cost, comprehension, and whether people catch mistakes that would change their decisions. A fast approval is informative only if the person understands the choice and its effects. We would ask participants to explain what the system will do next and identify where they can change course.",
        "A useful study would include changes in work style and task stakes. An interface that works for a familiar, reversible decision may need a different form of review when the action affects another person or consumes a scarce resource."
      ] },
      { title: "Human agency", paragraphs: [
        "People should be able to adjust how and when assistance appears, inspect the reasons for an intervention, and override an adaptation without losing access to the underlying work."
      ] }
    ],
    related: ["human-agent-coordination", "contextual-intelligence"],
  },
  {
    slug: "contextual-intelligence",
    title: "Selective contextual intelligence",
    kind: "Research direction",
    abstract: "How can people and agents share the information a decision requires while preserving source, relevance, and permission boundaries?",
    themes: ["Relevance", "Provenance", "Permission boundaries"],
    sections: [
      { title: "The problem", paragraphs: [
        "A system can have access to many facts and still miss the one that changes the decision. Asking whether to move a project milestone may require a dependency and a collaborator’s confirmed availability. Adding every related conversation can obscure those details and expose information unrelated to the task.",
        "Relevance and authorization are separate properties. A sensitive record may be relevant to a decision while falling outside what a specific person or agent is permitted to receive."
      ] },
      { title: "Foundational questions", paragraphs: [], questions: [
        "How can a system determine which facts could change a decision before it knows the preferred outcome?",
        "How should summaries retain uncertainty and provenance as they move between agents?",
        "How should downstream work respond when source information or its permitted scope changes?"
      ] },
      { title: "Proposed investigations", paragraphs: [
        "We would compare selection based on broad similarity with selection based on a decision’s goals, constraints, and dependencies. For example, a planning task could include several plausible dates and a single binding obligation. The selected context should preserve which date is confirmed, where that confirmation came from, and who may use it.",
        "We would also investigate what happens to a summary after correction. A summary might retain references to the source records and their permitted scope. When a source is revised, recipients could review the affected claim and decide whether derived work needs to be revised.",
        "A separate exercise would test a request the recipient cannot resolve with its authorized information. The system could identify the missing category of evidence and route the question to someone who can review it. We would test whether that handoff supports a decision without disclosing the contents of the restricted record."
      ] },
      { title: "Evaluation", paragraphs: [
        "Tests would vary what is relevant, what is authorized, and how much irrelevant information appears nearby. We would check both omissions that change the decision and disclosures beyond the recipient’s scope. Summaries should carry the evidence needed to recognize ambiguity.",
        "We would measure context volume alongside decision quality and explanation quality. A shorter context is useful if it preserves the facts and distinctions that the decision depends on. We would also test whether an updated fact reaches the affected work without propagating into unrelated tasks."
      ] },
      { title: "Human agency", paragraphs: [
        "The individual should be able to see which information informed a recommendation and choose what can be shared across projects and agents. Correcting a source should have understandable effects on the assistance derived from it."
      ] }
    ],
    related: ["cognitive-modeling", "human-agent-coordination"],
  },
  {
    slug: "human-agent-coordination",
    title: "Human-agent coordination",
    kind: "Research direction",
    abstract: "How can people and specialized agents share interdependent work while preserving clear authority and review?",
    themes: ["Delegation", "Coordination", "Authorization"],
    sections: [
      { title: "The problem", paragraphs: [
        "Delegating a task changes who has to notice when conditions shift. An agent preparing a plan can proceed from information that another agent has already revised. Several individually reasonable actions can consume the same resource or commit people to incompatible next steps.",
        "A person directing the work needs to know what is in progress, which decisions are still theirs, and which outcomes need review. Excessive requests for approval can consume the attention that delegation was meant to free."
      ] },
      { title: "Foundational questions", paragraphs: [], questions: [
        "How can a person express the conditions under which a delegation remains valid?",
        "What should happen when agents produce conflicting plans or discover a missing dependency?",
        "Which decisions need explicit review and which can proceed within previously granted authority?"
      ] },
      { title: "Proposed investigations", paragraphs: [
        "We would compare task delegation framed as an instruction with delegation framed as an objective, permitted actions, dependencies, and stopping conditions. A staged exercise could combine research, scheduling, and draft preparation. Events such as a withdrawn commitment or a revised deadline would test whether dependent work pauses or updates appropriately.",
        "We would explore how to keep decision records lightweight. A record might show who authorized an action, what information the authorization relied on, and whether any conditions have changed. The aim is to let someone inspect the relevant chain of decisions without reconstructing every intermediate step.",
        "Recovery deserves its own exercise. Suppose an agent completes one part of an assignment and loses access to a resource needed for the rest. The person should see which step succeeded, which work is still pending, and whether it is safe to resume. We would test whether the system can avoid duplicating work on retry."
      ] },
      { title: "Evaluation", paragraphs: [
        "We would assess the quality of individual outputs and whether the combined work still serves the objective. Scenarios would include overlapping assignments, incomplete handoffs, work that fails midway, and conflicts the system cannot settle within its authority.",
        "Useful measures could include unauthorized actions, unresolved conflicts, review time, and correction effort after a failure. Where feasible, we would compare single-agent and multi-agent arrangements under the same task constraints to understand when specialization improves coordination."
      ] },
      { title: "Human agency", paragraphs: [
        "Delegation should expand what a person can undertake while keeping the bounds of that authority understandable. The individual should be able to inspect, narrow, or withdraw permission and see which work is affected."
      ] }
    ],
    related: ["adaptive-interaction", "contextual-intelligence"],
  },
  {
    slug: "longitudinal-intelligence",
    title: "Longitudinal intelligence",
    kind: "Research direction",
    abstract: "Does understanding accumulated across changing projects improve assistance, and how can an individual control what persists?",
    themes: ["Continuity", "Context changes", "User control"],
    sections: [
      { title: "The problem", paragraphs: [
        "People carry knowledge and habits across projects while their responsibilities, goals, and preferences evolve. A system might learn that someone favors short decision briefs during a demanding period. Extending that preference to a careful research review could remove detail that the person now needs.",
        "The research hypothesis is that retained understanding can improve decisions across transitions. Testing it requires distinguishing genuinely transferable knowledge from patterns that were specific to a project or moment."
      ] },
      { title: "Foundational questions", paragraphs: [], questions: [
        "What evidence distinguishes a persistent preference from a local constraint?",
        "How should a model treat information that is useful in one role but irrelevant or sensitive in another?",
        "Can people predict and control how an edit or deletion changes future assistance?"
      ] },
      { title: "Proposed investigations", paragraphs: [
        "We would compare models that retain broadly, retain within explicit contexts, or ask the individual before carrying selected information forward. Staged transitions could change a participant’s resources, responsibilities, or goals. A transition might preserve a useful preference for how alternatives are presented while invalidating a previous constraint on what alternatives are feasible.",
        "We would study ways to signal provenance, recency, and scope alongside a retained claim. An individual could revise a claim, confine it to one role, or remove it. Subsequent tasks would reveal whether those changes carry through to recommendations where the claim previously mattered."
      ] },
      { title: "Evaluation", paragraphs: [
        "We would compare assistance against a baseline given only current context. Measures could include the quality of alternatives, the relevance of cited history, the effort needed to correct a stale inference, and the frequency of inappropriate context transfer.",
        "Repeated observations would help distinguish an improvement in strategic assistance from a more familiar interface or wording. We would examine cases where history actively harms a decision, including situations where a past success encourages the system to repeat an approach under different constraints.",
        "Short tasks can test whether a preference transfers, while longer observation could show how maintenance effort changes over time. A prospective study could ask participants to revisit the claims they chose to carry forward after a transition and explain which helped, which grew stale, and which they wanted to confine to the original project."
      ] },
      { title: "Human agency", paragraphs: [
        "Continuity should help the individual pursue new objectives on their own terms. They should be able to decide what persists, what stays compartmentalized, and when a system ought to ask again."
      ] }
    ],
    related: ["cognitive-modeling", "adaptive-interaction"],
  },
];

export function researchHref(entry: ResearchEntry) {
  return `/research/${entry.slug}/`;
}
