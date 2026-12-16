import { PageIntro, TextLink } from "../components/editorial";

export default function NotFound() {
  return (
    <div className="shell interior">
      <PageIntro label="404" title="Page not found.">The page may have moved or the address may be incomplete.</PageIntro>
      <TextLink href="/">Return to Imperium</TextLink>
    </div>
  );
}
