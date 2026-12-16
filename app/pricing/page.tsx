import type { Metadata } from "next";
import Image from "next/image";
import softwareArtwork from "../../assets/adaptive-interaction.webp";
import retainerArtwork from "../../assets/longitudinal-intelligence.webp";
import { pageMetadata } from "../../lib/site";

export const metadata: Metadata = {
  ...pageMetadata("Pricing", "Imperium software and retainer plans.", "/pricing/"),
  robots: { index: false },
};

const plans = [
  {
    id: "software",
    name: "Software",
    price: "$200",
    artwork: softwareArtwork,
    description: "Use Imperium to plan projects, make decisions, and delegate work on your terms.",
    features: ["Full access to Imperium", "Workflows with approvals", "Specialized agents"],
  },
  {
    id: "retainer",
    name: "Retainer",
    price: "$1,500",
    artwork: retainerArtwork,
    description: "Work directly with a strategist to design how your organization operates. Includes Imperium Software.",
    features: ["Organizational mapping and build plans", "Ongoing implementation support"],
  },
];

export default function Pricing() {
  return (
    <div className="shell interior pricing">
      <header className="page-intro">
        <h1>Pricing</h1>
        <p className="lede">Use Imperium on your own or work with a strategist.</p>
      </header>
      <div className="pricing-offers">
        {plans.map(({ id, name, price, artwork, description, features }) => (
          <section key={id} className={`pricing-plan pricing-${id}`} aria-labelledby={id}>
            <Image className="pricing-artwork" src={artwork} alt="" unoptimized />
            <div className="pricing-plan-intro">
              <div className="pricing-plan-heading">
                <h2 id={id}>{name}</h2>
                <p className="pricing-amount">{price}</p>
              </div>
              <p className="pricing-description">{description}</p>
            </div>
            <ul className="pricing-features" role="list">
              {features.map((feature) => (
                <li key={feature}>
                  <span className="pricing-check" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <section className="pricing-stories" aria-labelledby="pricing-how-it-works">
        <h2 id="pricing-how-it-works">How it works</h2>
        <div className="pricing-story">
          <div>
            <p className="eyebrow">Software</p>
            <h3>Take a project from plan to action.</h3>
          </div>
          <p>Start with an objective and bring the relevant notes, decisions, and constraints together. Use workflows to break the project into steps and delegate parts to specialized agents. You decide what they can access and which actions need your approval.</p>
        </div>
        <div className="pricing-story">
          <div>
            <p className="eyebrow">Retainer</p>
            <h3>Design how your organization works.</h3>
          </div>
          <p>Work with a strategist to map who owns what, how teams hand off work, and where tools fit. You’ll build a plan for what to set up first and get ongoing support as you put it into practice.</p>
        </div>
        <div className="pricing-example">
          <h3>What that looks like during a launch</h3>
          <p>Use the software to track launch decisions and run recurring tasks. If handoffs keep slipping, a strategist can help clarify who owns each step, where approvals happen, and what to change before the next launch.</p>
        </div>
      </section>
    </div>
  );
}
