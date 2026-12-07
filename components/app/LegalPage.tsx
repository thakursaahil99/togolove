import Link from "next/link";
import { Card, PageTitle, FadeIn } from "../ui";
import { config } from "@/lib/config";
import type { Lang } from "@/lib/i18n";

const dict = {
  fr: {
    titles: { conditions: "Conditions d'utilisation", confidentialite: "Politique de confidentialité", remboursement: "Politique de remboursement" },
    draft: "Document en cours de rédaction",
    text: "Le texte officiel de ce document sera publié par TOGOLOVE avant le lancement du service.",
    contact: "Pour toute question, écrivez-nous à",
    home: "Retour à l'accueil",
  },
  en: {
    titles: { conditions: "Terms of use", confidentialite: "Privacy policy", remboursement: "Refund policy" },
    draft: "Document in preparation",
    text: "The official text of this document will be published by TOGOLOVE before the service launches.",
    contact: "For any question, write to us at",
    home: "Back to home",
  },
};

export type LegalKind = keyof (typeof dict)["fr"]["titles"];

export function LegalPage({ lang, kind }: { lang: Lang; kind: LegalKind }) {
  const t = dict[lang];
  return (
    <Card className="p-8 text-center sm:p-12">
      <PageTitle className="text-3xl sm:text-4xl">{t.titles[kind]}</PageTitle>
      <FadeIn delay={0.3}>
        <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-gold">{t.draft}</p>
        <p className="mx-auto mt-3 max-w-lg text-neutral-600">{t.text}</p>
      </FadeIn>
      <FadeIn delay={0.45}>
        <p className="mt-6 text-sm text-neutral-600">
          {t.contact}{" "}
          <a href={`mailto:${config.supportEmail}`} className="text-gold underline underline-offset-2 transition-colors hover:text-[#8a6a25]">
            {config.supportEmail}
          </a>
        </p>
        <Link href={`/?lang=${lang}`} className="mt-8 inline-block text-sm text-neutral-500 underline underline-offset-4 transition-colors hover:text-neutral-800">
          {t.home}
        </Link>
      </FadeIn>
    </Card>
  );
}
