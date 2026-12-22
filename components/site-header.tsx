"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { IconClose, IconMenu } from "@/components/ui/icons";
import { cn } from "@/lib/cn";
import { agentVocal, cta, nav, site } from "@/content/site";

// Header fixe, bleu nuit, logo dore en couleur (le dore sur blanc est interdit
// par la charte, 1,9:1).
// Sous 1024px, le menu passe dans un panneau.
export function SiteHeader() {
  const pathname = usePathname();
  const [ouvert, setOuvert] = useState(false);


  // Le panneau se ferme a chaque navigation, et Echap le ferme aussi.
  useEffect(() => setOuvert(false), [pathname]);
  useEffect(() => {
    if (!ouvert) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOuvert(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [ouvert]);

  // La page agent vocal propose son audit de 20 minutes à la place de l'appel de cadrage.
  const reservation =
    pathname === "/agent-vocal"
      ? { href: agentVocal.final.url, court: agentVocal.final.boutonEntete, long: agentVocal.final.boutonMenu }
      : { href: "/contact#appeler", court: cta.court, long: cta.principal };

  const actif = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className="kx-tete fixed inset-x-0 top-0 z-40 border-b border-ink/10"
    >
      <Container className="flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dusk"
        >
          <Image
            src="/logos/kundxa-lockup-golden.png"
            alt={`${site.nom}, accueil`}
            width={871}
            height={269}
            priority
            className="h-[2.9rem] w-auto lg:h-14"
          />
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={actif(item.href) ? "page" : undefined}
              className={cn(
                "rounded-sm text-[0.9375rem] transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dusk",
                actif(item.href) ? "text-ink" : "text-muted",
              )}
            >
              {item.libelle}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ButtonLink href={reservation.href} size="sm" className="hidden sm:inline-flex">
            {reservation.court}
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOuvert((v) => !v)}
            aria-expanded={ouvert}
            aria-controls="menu-mobile"
            className="-mr-2 rounded-sm p-2 text-ink focus-visible:outline-2 focus-visible:outline-dusk lg:hidden"
          >
            <span className="sr-only">{ouvert ? "Fermer le menu" : "Ouvrir le menu"}</span>
            {ouvert ? <IconClose className="h-6 w-6" /> : <IconMenu className="h-6 w-6" />}
          </button>
        </div>
      </Container>

      <div
        id="menu-mobile"
        hidden={!ouvert}
        className="border-t border-ink/10 lg:hidden"
      >
        <Container className="py-6">
          <ul className="divide-y divide-ink/10">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={actif(item.href) ? "page" : undefined}
                  className="block py-4 font-serif text-h3 text-ink"
                >
                  {item.libelle}
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink href={reservation.href} className="mt-6 w-full">
            {reservation.long}
          </ButtonLink>
        </Container>
      </div>
    </header>
  );
}
