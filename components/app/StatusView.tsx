"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Card, FadeIn, PageTitle } from "../ui";
import { EASE } from "../motion";
import { Dots } from "./AuthForm";
import { formatAmount, formatDate, type Lang } from "@/lib/i18n";
import { config, GOLD } from "@/lib/config";
import { DEMO_REVIEWED, DEMO_SUBMITTED, STATUSES, type AppStatus } from "@/lib/data";

const dict = {
  fr: {
    title: "Statut de votre candidature",
    progress: "Progression",
    labels: {
      draft: "Brouillon",
      pending: "En attente",
      approved: "Approuvé",
      payment_pending: "Paiement en cours",
      active: "Membre actif",
      rejected: "Refusé",
      suspended: "Suspendu",
    },
    heads: {
      draft: ["Candidature non envoyée", "Votre candidature n'a pas encore été envoyée. Complétez votre profil et ajoutez vos photos."],
      pending: ["Candidature en cours d'examen", "Notre équipe examine personnellement votre candidature. Vous verrez le résultat sur cette page."],
      approved: ["Candidature approuvée", (a: string) => `Félicitations ! Vous pouvez maintenant régler les frais d'adhésion uniques de ${a} FCFA.`],
      payment_pending: ["Paiement en cours", "Nous attendons la confirmation de votre paiement. Cela peut prendre quelques instants."],
      active: ["Bienvenue chez TOGOLOVE", "Votre adhésion est active. Vous serez notifié(e) dès que notre équipe vous proposera une mise en relation."],
      rejected: ["Candidature refusée", "Votre candidature n'a malheureusement pas pu être acceptée."],
      suspended: ["Compte suspendu", "Votre compte a été suspendu. Contactez notre support pour plus d'informations."],
    },
    reason: "Motif du refus",
    reasonText: "Profil incomplet (exemple de démonstration).",
    submitted: "Envoyée le",
    reviewed: "Examinée le",
    complete: "Compléter ma candidature",
    pay: (a: string) => `Payer ${a} FCFA`,
    matches: "Voir mes propositions",
    support: "Contacter le support",
    home: "Retour à l'accueil",
    demoTitle: "Aperçu démo : changer le statut",
    demoSub: "Ce panneau n'existe que pour la démonstration.",
  },
  en: {
    title: "Your application status",
    progress: "Progress",
    labels: {
      draft: "Draft",
      pending: "Pending",
      approved: "Approved",
      payment_pending: "Payment in progress",
      active: "Active member",
      rejected: "Rejected",
      suspended: "Suspended",
    },
    heads: {
      draft: ["Application not submitted", "Your application has not been submitted yet. Complete your profile and add your photos."],
      pending: ["Application under review", "Our team is personally reviewing your application. You will see the result on this page."],
      approved: ["Application approved", (a: string) => `Congratulations! You can now pay the one-time membership fee of ${a} FCFA.`],
      payment_pending: ["Payment in progress", "We are waiting for confirmation of your payment. This may take a few moments."],
      active: ["Welcome to TOGOLOVE", "Your membership is active. You will be notified as soon as our team proposes an introduction."],
      rejected: ["Application rejected", "Unfortunately your application could not be accepted."],
      suspended: ["Account suspended", "Your account has been suspended. Please contact our support for more information."],
    },
    reason: "Reason for rejection",
    reasonText: "Profil incomplet (exemple de démonstration).",
    submitted: "Submitted on",
    reviewed: "Reviewed on",
    complete: "Complete my application",
    pay: (a: string) => `Pay ${a} FCFA`,
    matches: "View my proposals",
    support: "Contact support",
    home: "Back to home",
    demoTitle: "Demo preview: change the status",
    demoSub: "This panel only exists for the demonstration.",
  },
};

const BADGE: Record<AppStatus, string> = {
  draft: "bg-neutral-200 text-neutral-700",
  pending: "bg-amber-100 text-amber-800",
  approved: "bg-emerald-100 text-emerald-800",
  payment_pending: "bg-sky-100 text-sky-800",
  active: "bg-emerald-600 text-white",
  rejected: "bg-red-100 text-red-700",
  suspended: "bg-neutral-800 text-white",
};

const FLOW: AppStatus[] = ["draft", "pending", "approved", "payment_pending", "active"];

export function StatusView({ lang, status }: { lang: Lang; status: AppStatus }) {
  const t = dict[lang];
  const amount = formatAmount(config.feeAmount, lang);
  const [h, rawBody] = t.heads[status];
  const body = typeof rawBody === "function" ? rawBody(amount) : rawBody;

  const rejected = status === "rejected";
  const cur = rejected ? 1 : FLOW.indexOf(status);
  const width = status === "suspended" ? 0 : (cur / 4) * 100;
  const steps = FLOW.map((s, i) => (rejected && i === 1 ? "rejected" : s)) as AppStatus[];

  const showSubmitted = status !== "draft";
  const showReviewed = ["approved", "payment_pending", "active", "rejected"].includes(status);

  return (
    <>
      <PageTitle className="mb-8 text-center text-3xl sm:text-4xl">{t.title}</PageTitle>
      <Card className="p-6 sm:p-10">
        <div className="mb-6 flex justify-center">
          <motion.span
            key={status}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.3 }}
            className={`rounded-full px-5 py-1.5 text-sm font-semibold ${BADGE[status]}`}
          >
            {t.labels[status]}
          </motion.span>
        </div>

        {status !== "suspended" && (
          <div className="mb-10">
            <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-gold">{t.progress}</p>
            <div className="relative mb-4 h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
              <motion.div
                className={`relative h-full overflow-hidden rounded-full ${rejected ? "bg-red-400" : ""}`}
                style={rejected ? undefined : { background: GOLD }}
                initial={{ width: 0 }}
                animate={{ width: `${width}%` }}
                transition={{ duration: 1.3, ease: EASE, delay: 0.45 }}
              >
                {!rejected && (
                  <motion.span
                    aria-hidden
                    className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent"
                    animate={{ left: ["-40%", "140%"] }}
                    transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" }}
                  />
                )}
              </motion.div>
            </div>
            <ol className="grid grid-cols-5 gap-1 text-center">
              {steps.map((s, i) => {
                const isRej = s === "rejected";
                const done = i < cur || (status === "active" && i === cur);
                const current = i === cur && !done;
                const style = isRej
                  ? { borderColor: "#ef4444", background: "#ef4444", color: "#fff" }
                  : done
                    ? { borderColor: GOLD, background: GOLD, color: "#12090d" }
                    : current
                      ? { borderColor: GOLD, background: "#fff", color: GOLD }
                      : { borderColor: "#d4d4d4", background: "#fff", color: "#a3a3a3" };
                return (
                  <motion.li
                    key={s}
                    className="flex flex-col items-center gap-2"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.5 + i * 0.12 }}
                  >
                    <span className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-semibold" style={style}>
                      {current && <span className="absolute -inset-1 animate-ping rounded-full border border-gold/60 [animation-duration:2s]" />}
                      {isRej ? "✕" : done ? "✓" : i + 1}
                    </span>
                    <span
                      className={`break-words text-[11px] leading-tight sm:text-xs ${
                        current || isRej ? "font-semibold" : done ? "" : "text-neutral-400"
                      }`}
                    >
                      {t.labels[s]}
                    </span>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        )}

        <FadeIn delay={0.6} className="text-center">
          <h2 className="font-display text-2xl">{h as string}</h2>
          <p className="mx-auto mt-3 max-w-xl text-neutral-600">{body}</p>
        </FadeIn>

        {rejected && (
          <FadeIn delay={0.7} className="mx-auto mt-6 max-w-xl rounded-2xl border border-red-200 bg-red-50 p-5 text-sm">
            <p className="mb-1 font-semibold text-red-700">{t.reason}</p>
            <p className="text-red-800">{t.reasonText}</p>
          </FadeIn>
        )}

        {showSubmitted && (
          <FadeIn delay={0.75}>
            <dl className="mx-auto mt-8 grid max-w-md gap-2 text-sm">
              <div className="flex justify-between gap-4 border-b border-neutral-200 pb-2">
                <dt className="text-neutral-500">{t.submitted}</dt>
                <dd className="text-right font-medium">{formatDate(DEMO_SUBMITTED, lang)}</dd>
              </div>
              {showReviewed && (
                <div className="flex justify-between gap-4 border-b border-neutral-200 pb-2">
                  <dt className="text-neutral-500">{t.reviewed}</dt>
                  <dd className="text-right font-medium">{formatDate(DEMO_REVIEWED, lang)}</dd>
                </div>
              )}
            </dl>
          </FadeIn>
        )}

        <FadeIn delay={0.85} className="mt-10 flex flex-col items-center gap-3">
          {status === "draft" && (
            <Link href={`/postuler?lang=${lang}`} className="btn-gold w-full rounded-full px-10 py-3.5 text-center font-semibold sm:w-auto">
              {t.complete}
            </Link>
          )}
          {status === "approved" && <PayButton lang={lang} label={t.pay(amount)} />}
          {status === "active" && (
            <Link href={`/matchs?lang=${lang}`} className="btn-gold w-full rounded-full px-10 py-3.5 text-center font-semibold sm:w-auto">
              {t.matches}
            </Link>
          )}
          {(status === "rejected" || status === "suspended") && (
            <a
              href={`mailto:${config.supportEmail}`}
              className="btn-ghost w-full rounded-full border border-gold px-8 py-3 text-center font-semibold hover:bg-gold/10 sm:w-auto"
            >
              {t.support}
            </a>
          )}
          <Link href={`/?lang=${lang}`} className="mt-2 text-sm text-neutral-500 underline underline-offset-4 transition-colors hover:text-neutral-800">
            {t.home}
          </Link>
        </FadeIn>
      </Card>

      <DemoSwitcher
        title={t.demoTitle}
        sub={t.demoSub}
        items={STATUSES.map((s) => ({ key: s, label: t.labels[s], href: `/statut?lang=${lang}&status=${s}` }))}
        active={status}
      />
    </>
  );
}

function PayButton({ lang, label }: { lang: Lang; label: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  return (
    <button
      onClick={async () => {
        setBusy(true);
        await new Promise((r) => setTimeout(r, 800));
        router.push(`/paiement/retour?lang=${lang}&status=pending`);
      }}
      disabled={busy}
      className="btn-gold animate-glow rounded-full px-10 py-3.5 font-semibold"
    >
      {busy ? <Dots /> : label}
    </button>
  );
}

export function DemoSwitcher({
  title,
  sub,
  items,
  active,
}: {
  title: string;
  sub: string;
  items: { key: string; label: string; href: string }[];
  active: string;
}) {
  return (
    <FadeIn delay={0.9} className="mt-10 rounded-2xl border border-dashed border-gold/60 p-5 text-center">
      <p className="text-sm font-semibold">{title}</p>
      <p className="mb-4 text-xs text-neutral-500">{sub}</p>
      <div className="flex flex-wrap justify-center gap-2">
        {items.map((it) => (
          <Link
            key={it.key}
            href={it.href}
            scroll={false}
            className={`relative rounded-full border px-4 py-1.5 text-xs transition-all duration-300 hover:-translate-y-0.5 ${
              it.key === active ? "border-gold font-semibold text-ink" : "border-neutral-300 hover:border-gold/60 hover:bg-white"
            }`}
          >
            {it.key === active && (
              <motion.span layoutId="demo-pill" className="absolute inset-0 rounded-full bg-gold" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
            )}
            <span className="relative">{it.label}</span>
          </Link>
        ))}
      </div>
    </FadeIn>
  );
}
