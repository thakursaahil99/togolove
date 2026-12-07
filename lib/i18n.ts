export type Lang = "fr" | "en";

export type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export function pickParam(v: string | string[] | undefined): string | undefined {
  return Array.isArray(v) ? v[0] : v;
}

export function toLang(v: string | string[] | undefined): Lang {
  return pickParam(v) === "en" ? "en" : "fr";
}

export async function getLang(searchParams: SearchParams): Promise<Lang> {
  const sp = await searchParams;
  return toLang(sp.lang);
}

export function formatDate(iso: string, lang: Lang) {
  return new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso + "T12:00:00"));
}

export function formatAmount(n: number, lang: Lang) {
  const s = String(n);
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, lang === "fr" ? " " : ",");
}

export const common = {
  fr: {
    login: "Connexion",
    apply: "Postuler",
    terms: "Conditions",
    privacy: "Confidentialité",
    refund: "Remboursement",
    rights: "Tous droits réservés.",
    tiktok: "TikTok",
    demoNoData: "Mode démonstration : aucune donnée n'est envoyée.",
    demoSample: "Mode démonstration : données fictives.",
    backHome: "Retour à l'accueil",
  },
  en: {
    login: "Log in",
    apply: "Apply",
    terms: "Terms",
    privacy: "Privacy",
    refund: "Refunds",
    rights: "All rights reserved.",
    tiktok: "TikTok",
    demoNoData: "Demo mode: no data is sent.",
    demoSample: "Demo mode: sample data.",
    backHome: "Back to home",
  },
} as const;

export const home = {
  fr: {
    eyebrow: "VIP Matchmaking · Togo & diaspora",
    intro:
      "Un service de mise en relation privée, réservée aux Togolais (femmes dès 23 ans, hommes dès 26 ans), au Togo comme dans la diaspora.",
    apply: "Postuler",
    haveAccount: "J'ai déjà un compte",
    chips: ["Nationalité togolaise", "Femmes 23+ · Hommes 26+", "5 photos", "Validation manuelle"],
    pillars: [
      { t: "Sur candidature", d: "Chaque profil est étudié avant d'être accepté. Pas d'inscription automatique." },
      { t: "Validation manuelle", d: "Notre équipe examine personnellement chaque candidature, une par une." },
      {
        t: "Confidentialité",
        d: "Votre profil n'est jamais public. Vos photos et vos coordonnées ne sont partagées avec la personne proposée que si vous acceptez tous les deux.",
      },
    ],
    howTitle: "Comment ça marche",
    steps: [
      { t: "Postulez", d: "Créez votre compte, remplissez votre profil, ajoutez 5 photos et votre nom d'utilisateur TikTok." },
      { t: "Validation", d: "Notre équipe examine votre candidature et vous répond." },
      { t: "Paiement unique", d: "Une fois approuvé(e), vous réglez 20 000 FCFA, une seule fois." },
      { t: "Mise en relation", d: "Nous vous proposons une personne. Les coordonnées ne sont partagées que si vous acceptez tous les deux." },
    ],
    reqTitle: "Conditions pour postuler",
    reqs: [
      "Être de nationalité togolaise, au Togo ou dans la diaspora",
      "Femmes : 23 ans minimum. Hommes : 26 ans minimum",
      "Être célibataire, divorcé(e) ou veuf(ve)",
      "Fournir exactement 5 photos",
      "Suivre la page TikTok officielle TOGOLOVE",
    ],
    followTiktok: "Suivre TOGOLOVE sur TikTok",
    feeLabel: "Tarif d'adhésion",
    feeOnce: "Paiement unique",
    feeNote: "Le paiement n'est possible qu'après l'approbation de votre candidature. Aucun paiement avant validation.",
    privateBadge: "100% PRIVÉ · PRIVATE",
    privacyTitle: "Votre vie privée, notre promesse",
    privacyText:
      "Votre profil n'est jamais public et les autres membres ne peuvent pas le parcourir. Notre équipe le consulte pour valider votre candidature. Vos photos et vos coordonnées ne sont partagées avec la personne proposée que si vous acceptez tous les deux.",
    neverTitle: "Ce que TOGOLOVE ne fera jamais",
    nevers: [
      "Aucun annuaire public de profils",
      "Aucun swipe, aucune recherche",
      "Aucune navigation entre membres",
      "Aucun choix de partenaire par les membres",
      "Aucun paiement avant approbation",
    ],
    faqTitle: "Questions fréquentes",
    faqs: [
      {
        q: "Pourquoi ne puis-je pas payer tout de suite ?",
        a: "Le paiement n'est débloqué qu'après l'approbation de votre candidature par notre équipe.",
      },
      {
        q: "Comment fonctionne la vérification TikTok ?",
        a: "Vous indiquez votre nom d'utilisateur TikTok. Notre équipe vérifie manuellement que vous suivez la page officielle TOGOLOVE.",
      },
      {
        q: "Qui peut voir mon profil et mes photos ?",
        a: "Notre équipe examine votre candidature. Une autre personne ne voit vos photos et vos coordonnées que si vous acceptez tous les deux la mise en relation. Avant cela, elle ne voit que des informations générales (prénom, âge, ville, profession).",
      },
      {
        q: "Quand mes coordonnées sont-elles partagées ?",
        a: "Seulement si vous et la personne proposée acceptez tous les deux la mise en relation.",
      },
    ],
    ctaTitle: "Prêt(e) à écrire votre histoire ?",
    ctaButton: "Postuler maintenant",
  },
  en: {
    eyebrow: "VIP Matchmaking · Togo & diaspora",
    intro:
      "A private matchmaking service for Togolese nationals (women aged 23+, men aged 26+), living in Togo or abroad.",
    apply: "Apply",
    haveAccount: "I already have an account",
    chips: ["Togolese nationality", "Women 23+ · Men 26+", "5 photos", "Manual review"],
    pillars: [
      { t: "By application", d: "Every profile is reviewed before being accepted. No automatic sign-up." },
      { t: "Manual review", d: "Our team personally reviews each application, one by one." },
      {
        t: "Privacy",
        d: "Your profile is never public. Your photos and contact details are shared with the proposed person only if you both accept.",
      },
    ],
    howTitle: "How it works",
    steps: [
      { t: "Apply", d: "Create your account, fill in your profile, add 5 photos and your TikTok username." },
      { t: "Review", d: "Our team reviews your application and gets back to you." },
      { t: "One-time payment", d: "Once approved, you pay 20,000 FCFA, one time only." },
      { t: "Introduction", d: "We propose a person to you. Contact details are shared only if you both accept." },
    ],
    reqTitle: "Requirements to apply",
    reqs: [
      "Be a Togolese national, in Togo or abroad",
      "Women: at least 23 years old. Men: at least 26 years old",
      "Be single, divorced or widowed",
      "Provide exactly 5 photos",
      "Follow the official TOGOLOVE TikTok page",
    ],
    followTiktok: "Follow TOGOLOVE on TikTok",
    feeLabel: "Membership fee",
    feeOnce: "One-time payment",
    feeNote: "Payment is only possible after your application is approved. No payment before approval.",
    privateBadge: "100% PRIVÉ · PRIVATE",
    privacyTitle: "Your privacy, our promise",
    privacyText:
      "Your profile is never public and other members cannot browse it. Our team reviews it to validate your application. Your photos and contact details are shared with the proposed person only if you both accept.",
    neverTitle: "What TOGOLOVE will never do",
    nevers: [
      "No public directory of profiles",
      "No swiping, no search",
      "No browsing between members",
      "No partner selection by members",
      "No payment before approval",
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
      { q: "Why can't I pay right away?", a: "Payment is only unlocked after our team approves your application." },
      {
        q: "How does the TikTok check work?",
        a: "You provide your TikTok username. Our team manually checks that you follow the official TOGOLOVE page.",
      },
      {
        q: "Who can see my profile and photos?",
        a: "Our team reviews your application. Another person sees your photos and contact details only if you both accept the introduction. Before that, they only see general information (first name, age, city, profession).",
      },
      {
        q: "When are my contact details shared?",
        a: "Only if you and the proposed person both accept the introduction.",
      },
    ],
    ctaTitle: "Ready to write your story?",
    ctaButton: "Apply now",
  },
} as const;
