"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Card, DemoNote, FadeIn, PageTitle } from "../ui";
import { EASE } from "../motion";
import { DemoSwitcher } from "./StatusView";
import { SuccessMark } from "./PasswordForms";
import { formatDate, type Lang } from "@/lib/i18n";
import type { Match } from "@/lib/data";

export const mdict = {
  fr: {
    demo: "Mode démonstration : données fictives.",
    title: "Vos mises en relation",
    empty: "Aucune proposition pour le moment. Notre équipe vous contactera dès qu'une personne correspond à votre profil.",
    awaiting: "En attente de votre réponse",
    confirmed: "Mise en relation confirmée",
    respondBy: "À répondre avant le",
    view: "Voir",
    back: "Retour aux propositions",
    note: "Message de notre équipe",
    years: "ans",
    city: "Ville",
    country: "Pays",
    profession: "Profession",
    looking: "Recherche",
    marriage: "Mariage",
    serious_relationship: "Relation sérieuse",
    privacy: "Les photos et les coordonnées ne sont partagées que si vous acceptez tous les deux.",
    accept: "Accepter",
    decline: "Refuser",
    sending: "Envoi…",
    answeredAccepted: "Votre réponse a été enregistrée. Nous vous informerons dès que la mise en relation est confirmée.",
    answeredDeclined: "Vous avez refusé cette proposition. Elle n'est plus disponible.",
    bothAccepted: "Vous avez tous les deux accepté. Voici les coordonnées de la personne.",
    photos: "Photos",
    photoSoon: "Photo",
    contact: "Coordonnées",
    phone: "Téléphone",
    tiktok: "TikTok",
    payTitle: "Paiement",
    payPending: "Vérification du paiement en cours…",
    payPaid: "Paiement confirmé. Vous êtes maintenant membre actif.",
    payFailed: "Le paiement a échoué. Vous pouvez réessayer depuis la page de statut.",
    payCancelled: "Le paiement a été annulé. Vous pouvez réessayer depuis la page de statut.",
    toStatus: "Retour au statut",
    toMatches: "Voir mes propositions",
    payDemoTitle: "Aperçu démo : résultat du paiement",
    payDemoSub: "Ce panneau n'existe que pour la démonstration. En réel, le résultat vient du prestataire de paiement.",
    payLabels: { pending: "En cours", paid: "Payé", failed: "Échoué", cancelled: "Annulé" },
  },
  en: {
    demo: "Demo mode: sample data.",
    title: "Your introductions",
    empty: "No proposals yet. Our team will contact you as soon as someone matches your profile.",
    awaiting: "Waiting for your answer",
    confirmed: "Introduction confirmed",
    respondBy: "Answer before",
    view: "View",
    back: "Back to proposals",
    note: "Message from our team",
    years: "years old",
    city: "City",
    country: "Country",
    profession: "Profession",
    looking: "Looking for",
    marriage: "Marriage",
    serious_relationship: "Serious relationship",
    privacy: "Photos and contact details are only shared if you both accept.",
    accept: "Accept",
    decline: "Decline",
    sending: "Sending…",
    answeredAccepted: "Your answer has been saved. We will let you know as soon as the introduction is confirmed.",
    answeredDeclined: "You declined this proposal. It is no longer available.",
    bothAccepted: "You both accepted. Here are the person's contact details.",
    photos: "Photos",
    photoSoon: "Photo",
    contact: "Contact details",
    phone: "Phone",
    tiktok: "TikTok",
    payTitle: "Payment",
    payPending: "Checking your payment…",
    payPaid: "Payment confirmed. You are now an active member.",
    payFailed: "The payment failed. You can try again from the status page.",
    payCancelled: "The payment was cancelled. You can try again from the status page.",
    toStatus: "Back to status",
    toMatches: "View my proposals",
    payDemoTitle: "Demo preview: payment result",
    payDemoSub: "This panel only exists for the demonstration. In real life, the result comes from the payment provider.",
    payLabels: { pending: "Pending", paid: "Paid", failed: "Failed", cancelled: "Cancelled" },
  },
};

const countryName = (c: string, lang: Lang) => new Intl.DisplayNames([lang], { type: "region" }).of(c) ?? c;

export function MatchList({ lang, matches }: { lang: Lang; matches: Match[] }) {
  const t = mdict[lang];
  return (
    <>
      <DemoNote>{t.demo}</DemoNote>
      <PageTitle className="mb-8 text-center text-3xl sm:text-4xl">{t.title}</PageTitle>
      {matches.length === 0 ? (
        <Card className="p-6 text-center text-neutral-600">{t.empty}</Card>
      ) : (
        <ul className="space-y-4">
          {matches.map((m, i) => (
            <motion.li
              key={m.id}
              initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.2 + i * 0.12 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-3xl border border-gold/30 bg-white p-6 shadow-[0_30px_80px_-45px_rgba(18,9,13,0.35)] transition-[border-color,box-shadow] duration-500 hover:border-gold/70 hover:shadow-[0_30px_70px_-35px_rgba(201,162,75,0.55)]"
            >
              <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl">
                    {m.name}, {m.age} {t.years}
                  </h2>
                  <p className="mt-1 text-sm text-neutral-600">
                    {m.city}, {countryName(m.country, lang)}
                  </p>
                </div>
                <span className="rounded-full border border-gold px-3 py-1 text-xs font-semibold text-gold">
                  {m.status === "awaiting" ? t.awaiting : t.confirmed}
                </span>
              </div>
              {m.status === "awaiting" && m.respondBy && (
                <p className="mt-3 text-xs text-neutral-500">
                  {t.respondBy} {formatDate(m.respondBy, lang)}
                </p>
              )}
              <Link
                href={`/matchs/${m.id}?lang=${lang}`}
                className="btn-gold mt-5 inline-flex items-center gap-2 rounded-full px-8 py-2.5 text-sm font-semibold"
              >
                {t.view}
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </motion.li>
          ))}
        </ul>
      )}
    </>
  );
}

function Dl({ rows }: { rows: [string, string][] }) {
  return (
    <motion.dl
      className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200"
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.35 } } }}
    >
      {rows.map(([k, v]) => (
        <motion.div
          key={k}
          variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } } }}
          className="grid gap-1 px-5 py-3 text-sm transition-colors hover:bg-cream sm:grid-cols-[1fr_1.4fr]"
        >
          <dt className="text-neutral-500">{k}</dt>
          <dd className="break-words font-medium">{v}</dd>
        </motion.div>
      ))}
    </motion.dl>
  );
}

export function MatchDetail({ lang, match: m }: { lang: Lang; match: Match }) {
  const t = mdict[lang];
  const [answer, setAnswer] = useState<null | "accepted" | "declined">(null);
  const [busy, setBusy] = useState(false);

  const respond = async (a: "accepted" | "declined") => {
    setBusy(true);
    await new Promise((r) => setTimeout(r, 600));
    setAnswer(a);
    setBusy(false);
  };

  return (
    <>
      <DemoNote>{t.demo}</DemoNote>
      <FadeIn>
        <Link href={`/matchs?lang=${lang}`} className="group mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-gold underline underline-offset-4">
          <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span> {t.back}
        </Link>
      </FadeIn>
      <Card className="p-6 sm:p-10">
        <PageTitle className="text-3xl">
          {m.name}, {m.age} {t.years}
        </PageTitle>
        <div className="mt-6">
          <Dl
            rows={[
              [t.city, m.city],
              [t.country, countryName(m.country, lang)],
              [t.profession, m.profession],
              [t.looking, t[m.lookingFor]],
            ]}
          />
        </div>
        <FadeIn delay={0.6}>
          <h2 className="mb-2 mt-8 text-sm font-semibold uppercase tracking-widest text-gold">{t.note}</h2>
          <p className="leading-relaxed text-neutral-700">{m.note}</p>
        </FadeIn>

        {m.status === "awaiting" ? (
          <FadeIn delay={0.7}>
            {m.respondBy && (
              <p className="mt-6 text-xs text-neutral-500">
                {t.respondBy} {formatDate(m.respondBy, lang)}
              </p>
            )}
            <p className="mt-2 text-sm text-neutral-600">{t.privacy}</p>
            <div className="mt-6">
              <AnimatePresence mode="wait">
                {answer ? (
                  <motion.p
                    key="ans"
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-neutral-700"
                  >
                    {answer === "accepted" ? t.answeredAccepted : t.answeredDeclined}
                  </motion.p>
                ) : (
                  <motion.div key="btns" exit={{ opacity: 0, y: -10 }} className="flex flex-col gap-3 sm:flex-row">
                    <button onClick={() => respond("accepted")} disabled={busy} className="btn-gold rounded-full px-10 py-3 font-semibold">
                      {busy ? t.sending : t.accept}
                    </button>
                    <button
                      onClick={() => respond("declined")}
                      disabled={busy}
                      className="btn-ghost rounded-full border border-neutral-300 px-10 py-3 font-semibold hover:bg-neutral-50 disabled:opacity-60"
                    >
                      {t.decline}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </FadeIn>
        ) : (
          <>
            <FadeIn delay={0.7}>
              <p className="mt-8 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-neutral-700">{t.bothAccepted}</p>
              <h2 className="mb-3 mt-8 text-sm font-semibold uppercase tracking-widest text-gold">{t.photos}</h2>
            </FadeIn>
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <motion.div
                  key={n}
                  initial={{ opacity: 0, y: 12, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.8 + n * 0.07 }}
                  className="relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-xl bg-neutral-200 text-xs text-neutral-500"
                >
                  <motion.span
                    aria-hidden
                    className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                    animate={{ left: ["-60%", "160%"] }}
                    transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1.5, delay: n * 0.15 }}
                  />
                  <span className="relative">
                    {t.photoSoon} {n}
                  </span>
                </motion.div>
              ))}
            </div>
            <FadeIn delay={1.1}>
              <h2 className="mb-3 mt-8 text-sm font-semibold uppercase tracking-widest text-gold">{t.contact}</h2>
              <Dl
                rows={[
                  [t.phone, m.phone ?? "-"],
                  [t.tiktok, `@${m.tiktok ?? ""}`],
                ]}
              />
            </FadeIn>
          </>
        )}
      </Card>
    </>
  );
}

export function PaymentReturn({ lang, status }: { lang: Lang; status: "pending" | "paid" | "failed" | "cancelled" }) {
  const t = mdict[lang];
  const msg = { pending: t.payPending, paid: t.payPaid, failed: t.payFailed, cancelled: t.payCancelled }[status];
  const back = { pending: "payment_pending", paid: "active", failed: "approved", cancelled: "approved" }[status];

  return (
    <>
      <DemoNote>{t.demo}</DemoNote>
      <Card className="p-8 text-center sm:p-12">
        <PageTitle className="text-3xl">{t.payTitle}</PageTitle>
        <AnimatePresence mode="wait">
          <motion.div
            key={status}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.2 }}
          >
            {status === "pending" && (
              <div className="mt-6 flex justify-center">
                <span className="h-10 w-10 animate-spin rounded-full border-2 border-gold/25 border-t-gold" />
              </div>
            )}
            {status === "paid" && <div className="mt-6"><SuccessMark /></div>}
            <p className="mx-auto mt-5 max-w-md leading-relaxed text-neutral-700">{msg}</p>
          </motion.div>
        </AnimatePresence>
        <FadeIn delay={0.4} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href={`/statut?lang=${lang}&status=${back}`} className="btn-gold w-full rounded-full px-8 py-3 text-center font-semibold sm:w-auto">
            {t.toStatus}
          </Link>
          {status === "paid" && (
            <Link
              href={`/matchs?lang=${lang}`}
              className="btn-ghost w-full rounded-full border border-gold px-8 py-3 text-center font-semibold hover:bg-neutral-50 sm:w-auto"
            >
              {t.toMatches}
            </Link>
          )}
        </FadeIn>
      </Card>
      <DemoSwitcher
        title={t.payDemoTitle}
        sub={t.payDemoSub}
        active={status}
        items={(["pending", "paid", "failed", "cancelled"] as const).map((s) => ({
          key: s,
          label: t.payLabels[s],
          href: `/paiement/retour?lang=${lang}&status=${s}`,
        }))}
      />
    </>
  );
}
