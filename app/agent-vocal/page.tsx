import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/blocks/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading, Titre } from "@/components/ui/heading";
import { IconPhone } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { agentVocal, site } from "@/content/site";

const { meta, hero, fait, neFaitPas, preuve, installation, questions, final } = agentVocal;

export const metadata: Metadata = {
  title: meta.titre,
  description: meta.description,
  alternates: { canonical: "/agent-vocal" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.nom,
    url: "/agent-vocal",
    title: `${meta.titre} · ${site.nom}`,
    description: meta.description,
  },
};

const lien =
  "rounded-sm underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

function Liste({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-8 divide-y divide-border border-y border-border">
      {items.map((item) => (
        <li key={item} className="py-4">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function AgentVocal() {
  return (
    <>
      <PageHero surtitre={hero.surtitre} titre={hero.titre} texte={hero.texte}>
        <div className="mt-9 max-w-2xl">
          <ButtonLink href={site.telephoneUrl} target="_self" size="lg" className="w-full sm:w-auto">
            <IconPhone className="h-[1.1em] w-[1.1em]" />
            {hero.bouton}
          </ButtonLink>
          <p className="mt-5 text-small text-muted">{hero.essai}</p>
        </div>
      </PageHero>

      <Section tone="deep">
        <Container className="grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <Heading>
              <Titre parts={fait.titre} />
            </Heading>
            <Liste items={fait.items} />
          </div>
          <div>
            <Heading>
              <Titre parts={neFaitPas.titre} />
            </Heading>
            <Liste items={neFaitPas.items} />
          </div>
        </Container>
      </Section>

      <Section>
        <Container size="narrow">
          <Heading>
            <Titre parts={preuve.titre} />
          </Heading>
          <p className="mt-6 text-lead text-muted">{preuve.texte}</p>
        </Container>
      </Section>

      <Section tone="deep">
        <Container size="narrow">
          <Heading>
            <Titre parts={installation.titre} />
          </Heading>
          <ol className="mt-8 divide-y divide-border border-y border-border">
            {installation.etapes.map((etape, i) => (
              <li key={etape} className="grid grid-cols-[2.5rem_1fr] py-4">
                <span className="font-mono text-label leading-7 text-dusk">0{i + 1}</span>
                <span>{etape}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 font-semibold">{installation.engagement}</p>
        </Container>
      </Section>

      <Section>
        <Container size="narrow">
          <Heading>
            <Titre parts={questions.titre} />
          </Heading>
          <dl className="mt-8 divide-y divide-border border-y border-border">
            {questions.items.map((item) => (
              <div key={item.q} className="py-6">
                <dt className="font-serif text-h3">{item.q}</dt>
                <dd className="mt-3 text-muted">{item.r}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section tone="deep">
        <Container size="narrow">
          <Heading>
            <Titre parts={final.titre} />
          </Heading>
          <ButtonLink href={final.url} size="lg" className="mt-9 w-full sm:w-auto">
            {final.bouton}
          </ButtonLink>
          <p className="mt-8 text-muted">
            {final.ecrire}{" "}
            <a href={`mailto:${site.email}`} className={lien}>
              {site.email}
            </a>
          </p>
          <p className="mt-3 text-small text-muted">
            {final.donnees}{" "}
            <Link href="/confidentialite" className={lien}>
              kundxa.com/confidentialite
            </Link>
          </p>
        </Container>
      </Section>
    </>
  );
}
