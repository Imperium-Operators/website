import { notFound } from "next/navigation";
import { PageIntro, ResearchIndex, TextLink } from "../../../components/editorial";
import { research, researchHref } from "../../../content/research";
import { pageMetadata } from "../../../lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return research.map(({ slug }) => ({ slug }));
}

async function getEntry(params: Props["params"]) {
  const { slug } = await params;
  const entry = research.find((item) => item.slug === slug);
  if (!entry) notFound();
  return entry;
}

export async function generateMetadata({ params }: Props) {
  const entry = await getEntry(params);
  return pageMetadata(entry.title, entry.abstract, researchHref(entry));
}

export default async function ResearchArticle({ params }: Props) {
  const entry = await getEntry(params);
  const related = research.filter(({ slug }) => entry.related.includes(slug));

  return (
    <div className="shell interior article-layout">
      <div className="breadcrumb"><TextLink href="/research/">Research index</TextLink></div>
      <article>
        <PageIntro label={entry.kind} title={entry.title}>{entry.abstract}</PageIntro>
        <div className="article-body">
          <aside aria-label="Research themes">
            <h2 className="eyebrow">Themes</h2>
            <ul>{entry.themes.map((theme) => <li key={theme}>{theme}</li>)}</ul>
          </aside>
          <div className="prose">
            {entry.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.questions && <ul>{section.questions.map((question) => <li key={question}>{question}</li>)}</ul>}
              </section>
            ))}
          </div>
        </div>
      </article>
      {related.length > 0 && <section className="related" aria-labelledby="related-directions">
        <h2 id="related-directions">Related research</h2>
        <ResearchIndex entries={related} compact />
      </section>}
    </div>
  );
}
