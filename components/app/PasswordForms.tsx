"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Card, PageTitle } from "../ui";
import { EASE } from "../motion";
import type { Lang } from "@/lib/i18n";

const input =
  "field mt-1 text-sm !border-gold/40 focus:!border-gold";

const fp = {
  fr: {
    title: "Mot de passe oublié",
    sub: "Entrez votre e-mail. Si un compte existe, vous recevrez un lien pour choisir un nouveau mot de passe.",
    email: "E-mail",
    send: "Envoyer le lien",
    sending: "Envoi...",
    sent: "Si un compte existe avec cet e-mail, un lien vient d'être envoyé. Pensez à vérifier vos courriers indésirables.",
    demo: "Mode démonstration : aucun e-mail n'est réellement envoyé.",
    back: "Retour à la connexion",
    invalid: "Adresse e-mail invalide.",
  },
  en: {
    title: "Forgot password",
    sub: "Enter your email. If an account exists, you will receive a link to choose a new password.",
    email: "Email",
    send: "Send link",
    sending: "Sending...",
    sent: "If an account exists with this email, a link has just been sent. Please check your spam folder too.",
    demo: "Demo mode: no email is actually sent.",
    back: "Back to login",
    invalid: "Invalid email address.",
  },
};

const swap = {
  initial: { opacity: 0, y: 12, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -12, filter: "blur(4px)" },
  transition: { duration: 0.5, ease: EASE },
};

function Alert({ children }: { children: React.ReactNode }) {
  return (
    <motion.p role="alert" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: [0, -5, 5, -3, 3, 0] }} className="text-sm text-red-600">
      {children}
    </motion.p>
  );
}

export function ForgotPasswordForm({ lang }: { lang: Lang }) {
  const t = fp[lang];
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setErr(t.invalid);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    setDone(true);
  };

  return (
    <Card className="mx-auto max-w-md p-8">
      <PageTitle className="mb-2 text-center text-3xl">{t.title}</PageTitle>
      <AnimatePresence mode="wait">
        {done ? (
          <motion.div key="done" {...swap}>
            <SuccessMark />
            <p className="mt-4 text-center text-sm text-neutral-700">{t.sent}</p>
            <p className="mt-3 text-center text-xs text-neutral-500">{t.demo}</p>
          </motion.div>
        ) : (
          <motion.form key="form" {...swap} onSubmit={submit} noValidate className="mt-4 space-y-4">
            <p className="text-center text-sm text-neutral-600">{t.sub}</p>
            <label className="block text-sm font-medium text-neutral-700">
              {t.email}
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className={input} />
            </label>
            {err && <Alert>{err}</Alert>}
            <button type="submit" disabled={loading} className="btn-gold w-full rounded-full px-8 py-3 text-sm font-semibold">
              {loading ? t.sending : t.send}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
      <p className="mt-6 text-center text-sm">
        <Link href={`/connexion?lang=${lang}`} className="text-gold underline transition-colors hover:text-[#8a6a25]">
          {t.back}
        </Link>
      </p>
    </Card>
  );
}

const rp = {
  fr: {
    title: "Nouveau mot de passe",
    email: "E-mail",
    password: "Nouveau mot de passe",
    confirm: "Confirmer le mot de passe",
    submit: "Changer le mot de passe",
    saving: "Enregistrement...",
    ok: "Votre mot de passe a été modifié. Vous pouvez vous connecter.",
    demo: "Mode démonstration : le mot de passe n'a pas été modifié.",
    login: "Se connecter",
    again: "Demander un nouveau lien",
    noToken: "Ce lien est incomplet. Demandez un nouveau lien de réinitialisation.",
    invEmail: "Adresse e-mail invalide.",
    short: "8 caractères minimum.",
    mismatch: "Les mots de passe ne correspondent pas.",
  },
  en: {
    title: "New password",
    email: "Email",
    password: "New password",
    confirm: "Confirm password",
    submit: "Change password",
    saving: "Saving...",
    ok: "Your password has been changed. You can now log in.",
    demo: "Demo mode: the password was not changed.",
    login: "Log in",
    again: "Request a new link",
    noToken: "This link is incomplete. Please request a new reset link.",
    invEmail: "Invalid email address.",
    short: "At least 8 characters.",
    mismatch: "Passwords do not match.",
  },
};

export function ResetPasswordForm({ lang, token, initialEmail = "" }: { lang: Lang; token?: string; initialEmail?: string }) {
  const t = rp[lang];
  const [email, setEmail] = useState(initialEmail);
  const [pwd, setPwd] = useState("");
  const [confirm, setConfirm] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setErr(t.invEmail);
    if (pwd.length < 8) return setErr(t.short);
    if (pwd !== confirm) return setErr(t.mismatch);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    setDone(true);
  };

  return (
    <Card className="mx-auto max-w-md p-8">
      <PageTitle className="mb-2 text-center text-3xl">{t.title}</PageTitle>
      {!token ? (
        <motion.div {...swap} className="mt-4 text-center">
          <p className="text-sm text-neutral-700">{t.noToken}</p>
          <Link href={`/forgot-password?lang=${lang}`} className="mt-4 inline-block text-sm text-gold underline transition-colors hover:text-[#8a6a25]">
            {t.again}
          </Link>
        </motion.div>
      ) : (
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div key="done" {...swap} className="mt-4 text-center">
              <SuccessMark />
              <p className="text-sm text-neutral-700">{t.ok}</p>
              <p className="mt-3 text-xs text-neutral-500">{t.demo}</p>
              <Link href={`/connexion?lang=${lang}`} className="btn-gold mt-5 inline-block rounded-full px-8 py-2.5 text-sm font-semibold">
                {t.login}
              </Link>
            </motion.div>
          ) : (
            <motion.form key="form" {...swap} onSubmit={submit} noValidate className="mt-4 space-y-4">
              <label className="block text-sm font-medium text-neutral-700">
                {t.email}
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className={input} />
              </label>
              <label className="block text-sm font-medium text-neutral-700">
                {t.password}
                <input type="password" value={pwd} onChange={(e) => setPwd(e.target.value)} autoComplete="new-password" className={input} />
              </label>
              <label className="block text-sm font-medium text-neutral-700">
                {t.confirm}
                <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" className={input} />
              </label>
              {err && <Alert>{err}</Alert>}
              <button type="submit" disabled={loading} className="btn-gold w-full rounded-full px-8 py-3 text-sm font-semibold">
                {loading ? t.saving : t.submit}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      )}
    </Card>
  );
}

/** Animated gold check used on success states. */
export function SuccessMark() {
  return (
    <div className="mb-4 mt-2 flex justify-center">
      <motion.svg width="56" height="56" viewBox="0 0 56 56" initial="hidden" animate="show">
        <motion.circle
          cx="28" cy="28" r="26" fill="none" stroke="#c9a24b" strokeWidth="2"
          variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 0.8, ease: EASE } } }}
        />
        <motion.path
          d="M17 29 l7 7 l15 -16" fill="none" stroke="#c9a24b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
          variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 0.5, delay: 0.6, ease: EASE } } }}
        />
      </motion.svg>
    </div>
  );
}
