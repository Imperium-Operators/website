import Image from "next/image";
import decisionSpace from "../assets/decision-space.webp";
import { AccessPolicy } from "../components/chrome";
import { TextLink } from "../components/editorial";
import { pageMetadata } from "../lib/site";

const title = "Imperium | Intelligence for complex work";
const description = "A personal intelligence system for deciding what to do, planning how to do it, and delegating work on your terms.";

export const metadata = {
  ...pageMetadata(title, description, "/"),
  title: { absolute: title },
};

export default function Home() {
  return (
    <>
      <section className="shell hero">
        <div className="hero-copy">
          <p className="eyebrow product-status">In development</p>
          <h1>Intelligence for <span>complex work.</span></h1>
          <p className="lede">{description}</p>
          <div className="hero-actions">
            <TextLink href="/systems/">Product overview</TextLink>
            <AccessPolicy />
          </div>
        </div>
        <figure className="hero-plate">
          <Image
            src={decisionSpace}
            alt="A path through overlapping paper planes straightens at a terracotta square."
            unoptimized
            preload
          />
        </figure>
      </section>

      <section className="shell home-problem">
        <h2>Working without a team</h2>
        <div>
          <p>A team can divide the work. When you work alone, researching a decision and following through on it compete for the same time.</p>
          <TextLink href="/approach/">Our approach</TextLink>
        </div>
      </section>

      <section className="research-strip" aria-label="Research">
        <div className="shell">
          <p>We study how people and computational systems reason and act together.</p>
          <TextLink href="/research/">Research</TextLink>
        </div>
      </section>
    </>
  );
}
