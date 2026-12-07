"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Card, DemoNote, Field, PageTitle, fieldClass } from "../ui";
import { EASE } from "../motion";
import type { Lang } from "@/lib/i18n";

const dict = {
  fr: {
    demo: "Mode démonstration : aucune donnée n'est envoyée.",
    loginTitle: "Connexion",
    loginSub: "Accédez à votre espace membre.",
    registerTitle: "Créer votre compte",
    registerSub: "Première étape avant de remplir votre candidature.",
    email: "Adresse e-mail",
    password: "Mot de passe",
    confirm: "Confirmer le mot de passe",
    termsPre: "J'accepte les ",
    termsLink: "conditions d'utilisation",
    privacyPre: "J'accepte la ",
    privacyLink: "politique de confidentialité",
    login: "Se connecter",
    register: "Créer mon compte",
    noAccount: "Pas encore de compte ?",
    createLink: "Créer un compte",
    haveAccount: "Déjà un compte ?",
    loginLink: "Se connecter",
    forgot: "Mot de passe oublié ?",
    eEmail: "Adresse e-mail invalide.",
    ePwd: "Au moins 8 caractères.",
    eMatch: "Les mots de passe ne correspondent pas.",
    eAccept: "Vous devez accepter pour continuer.",
  },
  en: {
    demo: "Demo mode: no data is sent.",
    loginTitle: "Log in",
    loginSub: "Access your member area.",
    registerTitle: "Create your account",
    registerSub: "First step before filling in your application.",
    email: "Email address",
    password: "Password",
    confirm: "Confirm password",
    termsPre: "I accept the ",
    termsLink: "terms of use",
    privacyPre: "I accept the ",
    privacyLink: "privacy policy",
    login: "Log in",
    register: "Create my account",
    noAccount: "No account yet?",
    createLink: "Create an account",
    haveAccount: "Already have an account?",
    loginLink: "Log in",
    forgot: "Forgot password?",
    eEmail: "Invalid email address.",
    ePwd: "At least 8 characters.",
    eMatch: "Passwords do not match.",
    eAccept: "You must accept to continue.",
  },
};

type Errors = Partial<Record<"email" | "password" | "password_confirmation" | "accepted_terms" | "accepted_privacy", string>>;

export function AuthForm({ mode, lang }: { mode: "login" | "register"; lang: Lang }) {
  const t = dict[lang];
  const router = useRouter();
  const isReg = mode === "register";
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [confirm, setConfirm] = useState("");
  const [terms, setTerms] = useState(false);
  const [privacy, setPrivacy] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    const e: Errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.email = t.eEmail;
    if (pwd.length < 8) e.password = t.ePwd;
    if (isReg) {
      if (confirm !== pwd) e.password_confirmation = t.eMatch;
      if (!terms) e.accepted_terms = t.eAccept;
      if (!privacy) e.accepted_privacy = t.eAccept;
    }
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    router.push(isReg ? `/postuler?lang=${lang}` : `/statut?lang=${lang}`);
  };

  const checkbox = (checked: boolean, set: (v: boolean) => void, pre: string, link: string, href: string, err?: string) => (
    <div>
      <label className="group flex cursor-pointer items-start gap-3 text-sm">
        <input type="checkbox" className="mt-1 h-4 w-4 cursor-pointer accent-gold" checked={checked} onChange={(e) => set(e.target.checked)} />
        <span>
          {pre}
          <Link href={href} target="_blank" className="text-gold underline underline-offset-2 transition-colors hover:text-[#8a6a25]">
            {link}
          </Link>
        </span>
      </label>
      {err && (
        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-1 text-xs text-red-600">
          {err}
        </motion.p>
      )}
    </div>
  );

  return (
    <>
      <DemoNote>{t.demo}</DemoNote>
      <Card className="mx-auto max-w-md p-6 sm:p-10">
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <PageTitle className="text-3xl">{isReg ? t.registerTitle : t.loginTitle}</PageTitle>
          <motion.p
            className="mb-8 mt-1 text-sm text-neutral-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {isReg ? t.registerSub : t.loginSub}
          </motion.p>

          <motion.div
            className="space-y-5"
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } } }}
          >
            <Item>
              <Field label={t.email} error={errors.email}>
                <input type="email" className={fieldClass(errors.email)} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
              </Field>
            </Item>
            <Item>
              <Field label={t.password} error={errors.password}>
                <input
                  type="password"
                  className={fieldClass(errors.password)}
                  value={pwd}
                  onChange={(e) => setPwd(e.target.value)}
                  autoComplete={isReg ? "new-password" : "current-password"}
                />
              </Field>
            </Item>
            {!isReg && (
              <Item>
                <p className="-mt-2 text-right text-sm">
                  <Link href={`/forgot-password?lang=${lang}`} className="text-gold underline underline-offset-2 transition-colors hover:text-[#8a6a25]">
                    {t.forgot}
                  </Link>
                </p>
              </Item>
            )}
            {isReg && (
              <>
                <Item>
                  <Field label={t.confirm} error={errors.password_confirmation}>
                    <input
                      type="password"
                      className={fieldClass(errors.password_confirmation)}
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                      autoComplete="new-password"
                    />
                  </Field>
                </Item>
                <Item>{checkbox(terms, setTerms, t.termsPre, t.termsLink, `/conditions?lang=${lang}`, errors.accepted_terms)}</Item>
                <Item>{checkbox(privacy, setPrivacy, t.privacyPre, t.privacyLink, `/confidentialite?lang=${lang}`, errors.accepted_privacy)}</Item>
              </>
            )}
          </motion.div>

          <button type="submit" disabled={loading} className="btn-gold mt-8 w-full rounded-full px-8 py-3.5 font-semibold">
            {loading ? <Dots /> : isReg ? t.register : t.login}
          </button>
          <p className="mt-6 text-center text-sm text-neutral-600">
            {isReg ? t.haveAccount : t.noAccount}{" "}
            <Link
              href={`${isReg ? "/connexion" : "/inscription"}?lang=${lang}`}
              className="font-semibold text-gold underline underline-offset-2 transition-colors hover:text-[#8a6a25]"
            >
              {isReg ? t.loginLink : t.createLink}
            </Link>
          </p>
        </form>
      </Card>
    </>
  );
}

function Item({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
    >
      {children}
    </motion.div>
  );
}

/** Original shows "…" while submitting; animated version. */
export function Dots() {
  return (
    <span className="inline-flex items-center gap-1" aria-label="…">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-ink"
          animate={{ opacity: [0.25, 1, 0.25], y: [0, -3, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </span>
  );
}
