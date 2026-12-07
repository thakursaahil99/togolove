"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { getCountryCallingCode, type CountryCode } from "libphonenumber-js/min";
import { useEffect, useMemo, useRef, useState } from "react";
import { Card, DemoNote, Field, PageTitle, fieldClass } from "../ui";
import { EASE } from "../motion";
import { COUNTRIES, GOLD, config } from "@/lib/config";
import type { Lang } from "@/lib/i18n";

const GENDERS = [
  { v: "male", fr: "Homme", en: "Man" },
  { v: "female", fr: "Femme", en: "Woman" },
];
const MARITAL = [
  { v: "single", fr: "Célibataire", en: "Single" },
  { v: "divorced", fr: "Divorcé(e)", en: "Divorced" },
  { v: "widowed", fr: "Veuf / Veuve", en: "Widowed" },
];
const LOOKING = [
  { v: "marriage", fr: "Mariage", en: "Marriage" },
  { v: "serious_relationship", fr: "Relation sérieuse", en: "Serious relationship" },
];
const MIN_ANY = Math.min(...Object.values(config.minAge));
const minAgeFor = (g: string) => config.minAge[g] ?? 26;

const dict = {
  fr: {
    demo: "Mode démonstration : aucune donnée n'est envoyée.",
    pageTitle: "Votre candidature",
    stepNames: ["Profil", "Photos", "Vérification"],
    s1Title: "Votre profil",
    s1Sub: "Tous les champs sont obligatoires, sauf ceux marqués « facultatif ».",
    optional: "facultatif",
    select: "Choisir…",
    searchCountry: "Rechercher un pays…",
    noCountry: "Aucun pays trouvé",
    yes: "Oui",
    no: "Non",
    notSpecified: "Non précisé",
    f_full_name: "Nom complet",
    f_dob: "Date de naissance",
    dobPickGender: "Choisissez d'abord votre genre.",
    ruleFemale: (d: number) => `Femmes : ${d} ans minimum`,
    ruleMale: (d: number) => `Hommes : ${d} ans minimum`,
    f_gender: "Genre",
    f_nationality: "Nationalité",
    nationalityValue: "Togolaise",
    f_country: "Pays de résidence",
    f_city: "Ville",
    f_phone: "Téléphone",
    phoneHint: "Format international, ex. +22890123456",
    f_profession: "Profession",
    f_marital: "Situation matrimoniale",
    f_looking: "Je recherche",
    f_age_min: "Âge minimum souhaité",
    f_age_max: "Âge maximum souhaité",
    f_children: "Avez-vous des enfants ?",
    f_education: "Niveau d'études",
    f_tiktok: "Nom d'utilisateur TikTok",
    tiktokHint: "Vous devez suivre la page officielle TOGOLOVE sur TikTok. Notre équipe le vérifiera manuellement.",
    tiktokLink: "Ouvrir la page TikTok TOGOLOVE",
    next: "Continuer",
    back: "Retour",
    submit: "Envoyer ma candidature",
    sending: "Envoi en cours…",
    s2Title: (d: number) => `Ajoutez exactement ${d} photos`,
    s2Sub: (d: number) =>
      `Notre équipe examine vos photos. Elles ne sont montrées à la personne proposée que si vous acceptez tous les deux. Formats JPEG, PNG ou WebP, ${d} Mo maximum, 600 px minimum.`,
    slot: (d: number) => `Photo ${d}`,
    add: "Ajouter",
    remove: "Retirer",
    counter: (d: number, n: number) => `${d} / ${n} photos`,
    s3Title: "Vérifiez et envoyez",
    s3Sub: "Relisez vos informations avant d'envoyer.",
    s3Warn:
      "Une fois envoyée, votre candidature ne pourra plus être modifiée. Notre équipe l'examinera et vous suivrez le résultat sur la page de statut.",
    reviewPhotos: "Photos",
    yearsOld: (d: number) => `${d} ans`,
    eReq: "Ce champ est obligatoire.",
    eName: "Entre 2 et 150 caractères.",
    eDobInvalid: "Date invalide.",
    eMinAge: (d: number, g: string) => `Pour ${g === "female" ? "les femmes" : "les hommes"}, l'âge minimum est de ${d} ans.`,
    eNat: "Seuls les Togolais peuvent postuler.",
    ePhone: "Format international requis, ex. +22890123456.",
    eTiktok: "2 à 50 caractères : lettres, chiffres, _ ou .",
    eAgeMin: "L'âge minimum doit être d'au moins 18 ans.",
    eAgeMax: "L'âge maximum doit être supérieur ou égal au minimum, et au plus 99.",
    ePhotoType: "Format non accepté (JPEG, PNG ou WebP uniquement).",
    ePhotoDim: "Photo trop petite : 600 px minimum sur le plus petit côté.",
    ePhotoSize: (d: number) => `Photo trop lourde (maximum ${d} Mo).`,
    ePhotoCount: (d: number) => `Veuillez ajouter exactement ${d} photos.`,
  },
  en: {
    demo: "Demo mode: no data is sent.",
    pageTitle: "Your application",
    stepNames: ["Profile", "Photos", "Review"],
    s1Title: "Your profile",
    s1Sub: "All fields are required, except those marked “optional”.",
    optional: "optional",
    select: "Select…",
    searchCountry: "Search a country…",
    noCountry: "No country found",
    yes: "Yes",
    no: "No",
    notSpecified: "Not specified",
    f_full_name: "Full name",
    f_dob: "Date of birth",
    dobPickGender: "Please choose your gender first.",
    ruleFemale: (d: number) => `Women: ${d}+ years old`,
    ruleMale: (d: number) => `Men: ${d}+ years old`,
    f_gender: "Gender",
    f_nationality: "Nationality",
    nationalityValue: "Togolese",
    f_country: "Country of residence",
    f_city: "City",
    f_phone: "Phone",
    phoneHint: "International format, e.g. +22890123456",
    f_profession: "Profession",
    f_marital: "Marital status",
    f_looking: "I am looking for",
    f_age_min: "Minimum preferred age",
    f_age_max: "Maximum preferred age",
    f_children: "Do you have children?",
    f_education: "Education level",
    f_tiktok: "TikTok username",
    tiktokHint: "You must follow the official TOGOLOVE page on TikTok. Our team will check this manually.",
    tiktokLink: "Open the TOGOLOVE TikTok page",
    next: "Continue",
    back: "Back",
    submit: "Submit my application",
    sending: "Sending…",
    s2Title: (d: number) => `Add exactly ${d} photos`,
    s2Sub: (d: number) =>
      `Our team reviews your photos. They are shown to the proposed person only if you both accept. JPEG, PNG or WebP, ${d} MB maximum, 600 px minimum.`,
    slot: (d: number) => `Photo ${d}`,
    add: "Add",
    remove: "Remove",
    counter: (d: number, n: number) => `${d} / ${n} photos`,
    s3Title: "Review and submit",
    s3Sub: "Please check your information before submitting.",
    s3Warn:
      "Once submitted, your application can no longer be edited. Our team will review it and you can follow the result on the status page.",
    reviewPhotos: "Photos",
    yearsOld: (d: number) => `${d} years old`,
    eReq: "This field is required.",
    eName: "Between 2 and 150 characters.",
    eDobInvalid: "Invalid date.",
    eMinAge: (d: number, g: string) => `For ${g === "female" ? "women" : "men"}, the minimum age is ${d} years.`,
    eNat: "Only Togolese nationals can apply.",
    ePhone: "International format required, e.g. +22890123456.",
    eTiktok: "2 to 50 characters: letters, numbers, _ or .",
    eAgeMin: "Minimum age must be at least 18.",
    eAgeMax: "Maximum age must be greater than or equal to the minimum, and at most 99.",
    ePhotoType: "Unsupported format (JPEG, PNG or WebP only).",
    ePhotoDim: "Photo too small: 600 px minimum on the shortest side.",
    ePhotoSize: (d: number) => `Photo too large (maximum ${d} MB).`,
    ePhotoCount: (d: number) => `Please add exactly ${d} photos.`,
  },
};
type Dict = (typeof dict)["fr"];

const INITIAL = {
  full_name: "",
  date_of_birth: "",
  gender: "",
  nationality: "TG",
  country_of_residence: "TG",
  city: "",
  phone: "+228",
  profession: "",
  marital_status: "",
  looking_for: "",
  preferred_age_min: "",
  preferred_age_max: "",
  has_children: "",
  education_level: "",
  tiktok_username: "",
};
type Form = typeof INITIAL;
type Errors = Partial<Record<keyof Form, string>>;

function callingCode(c: string) {
  try {
    return getCountryCallingCode(c as CountryCode);
  } catch {
    return "";
  }
}

function normalize(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function ageFrom(dob: string) {
  const d = new Date(dob + "T00:00:00");
  if (isNaN(d.getTime())) return null;
  const now = new Date();
  let age = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age--;
  return age;
}

async function processPhoto(file: File, maxMb: number, t: Dict): Promise<{ url?: string; error?: string }> {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) return { error: t.ePhotoType };
  let img: HTMLImageElement;
  try {
    img = await new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const i = new Image();
      i.onload = () => {
        URL.revokeObjectURL(url);
        resolve(i);
      };
      i.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("load"));
      };
      i.src = url;
    });
  } catch {
    return { error: t.ePhotoType };
  }
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  if (Math.min(w, h) < 600) return { error: t.ePhotoDim };
  const scale = Math.min(1, 1600 / Math.max(w, h));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return { error: t.ePhotoType };
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.85));
  if (!blob) return { error: t.ePhotoType };
  if (blob.size > maxMb * 1024 * 1024) return { error: t.ePhotoSize(maxMb) };
  return { url: URL.createObjectURL(blob) };
}

function validate(f: Form, t: Dict): Errors {
  const e: Errors = {};
  const name = f.full_name.trim();
  if (!name) e.full_name = t.eReq;
  else if (name.length < 2 || name.length > 150) e.full_name = t.eName;
  if (!f.date_of_birth) e.date_of_birth = t.eReq;
  else {
    const age = ageFrom(f.date_of_birth);
    if (age === null) e.date_of_birth = t.eDobInvalid;
    else if (GENDERS.some((g) => g.v === f.gender) && age < minAgeFor(f.gender))
      e.date_of_birth = t.eMinAge(minAgeFor(f.gender), f.gender);
  }
  if (!GENDERS.some((g) => g.v === f.gender)) e.gender = t.eReq;
  if (f.nationality !== config.requiredNationality) e.nationality = t.eNat;
  if (!f.country_of_residence) e.country_of_residence = t.eReq;
  if (!f.city.trim()) e.city = t.eReq;
  if (!/^\+[1-9]\d{6,14}$/.test(f.phone.trim())) e.phone = t.ePhone;
  if (!f.profession.trim()) e.profession = t.eReq;
  if (!MARITAL.some((m) => m.v === f.marital_status)) e.marital_status = t.eReq;
  if (!LOOKING.some((m) => m.v === f.looking_for)) e.looking_for = t.eReq;
  const min = parseInt(f.preferred_age_min, 10);
  const max = parseInt(f.preferred_age_max, 10);
  if (isNaN(min) || min < 18) e.preferred_age_min = t.eAgeMin;
  if (isNaN(max) || max > 99 || (!isNaN(min) && max < min)) e.preferred_age_max = t.eAgeMax;
  const tk = f.tiktok_username.trim().replace(/^@/, "");
  if (!/^[A-Za-z0-9_.]{2,50}$/.test(tk)) e.tiktok_username = t.eTiktok;
  return e;
}

function Flag({ code }: { code: string }) {
  const c = code.toLowerCase();
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/w20/${c}.png`}
      srcSet={`https://flagcdn.com/w40/${c}.png 2x`}
      width={20}
      height={15}
      alt=""
      loading="lazy"
      className="h-[15px] w-5 shrink-0 rounded-[2px] object-cover"
      onError={(e) => {
        e.currentTarget.style.visibility = "hidden";
      }}
    />
  );
}

function CountrySelect({
  value,
  onChange,
  options,
  nameOf,
  error,
  searchPlaceholder,
  emptyText,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
  nameOf: (c: string) => string;
  error?: string;
  searchPlaceholder: string;
  emptyText: string;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const nq = normalize(q.trim());
  const filtered = nq ? options.filter((c) => normalize(nameOf(c)).includes(nq) || c.toLowerCase() === nq) : options;

  useEffect(() => {
    if (!open) return;
    const h = (e: Event) => {
      if (root.current && !root.current.contains(e.target as Node)) {
        setOpen(false);
        setQ("");
      }
    };
    document.addEventListener("mousedown", h);
    document.addEventListener("touchstart", h);
    return () => {
      document.removeEventListener("mousedown", h);
      document.removeEventListener("touchstart", h);
    };
  }, [open]);

  useEffect(() => {
    if (open) list.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const close = () => {
    setOpen(false);
    setQ("");
  };
  const pick = (c: string) => {
    onChange(c);
    close();
  };

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby="country-label"
        onClick={() => {
          if (open) return close();
          const i = options.indexOf(value);
          setActive(i >= 0 ? i : 0);
          setOpen(true);
        }}
        className={`${fieldClass(error)} flex items-center justify-between gap-3 text-left`}
      >
        <span className="flex min-w-0 items-center gap-3">
          <Flag code={value} />
          <span className="truncate">{nameOf(value)}</span>
        </span>
        <motion.span aria-hidden className="shrink-0 text-xs text-neutral-500" animate={{ rotate: open ? 180 : 0 }}>
          ▾
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="absolute left-0 right-0 z-30 mt-1 origin-top overflow-hidden rounded-xl border border-neutral-300 bg-white shadow-xl shadow-black/10"
          >
            <div className="border-b border-neutral-200 p-2">
              <input
                autoFocus
                type="text"
                value={q}
                placeholder={searchPlaceholder}
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                onChange={(e) => {
                  setQ(e.target.value);
                  setActive(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActive((a) => Math.min(a + 1, filtered.length - 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActive((a) => Math.max(a - 1, 0));
                  } else if (e.key === "Enter") {
                    e.preventDefault();
                    if (filtered[active]) pick(filtered[active]);
                  } else if (e.key === "Escape") {
                    e.preventDefault();
                    close();
                  }
                }}
                className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-base outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 sm:text-[15px]"
              />
            </div>
            <ul ref={list} role="listbox" data-lenis-prevent className="max-h-64 overflow-y-auto py-1">
              {filtered.length === 0 && <li className="px-4 py-3 text-sm text-neutral-500">{emptyText}</li>}
              {filtered.map((c, i) => (
                <li
                  key={c}
                  role="option"
                  aria-selected={c === value}
                  data-active={i === active}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => pick(c)}
                  className={`flex cursor-pointer items-center gap-3 px-4 py-2.5 text-base transition-colors sm:text-[15px] ${
                    i === active ? "bg-gold/15" : ""
                  } ${c === value ? "font-semibold" : ""}`}
                >
                  <Flag code={c} />
                  <span className="truncate">{nameOf(c)}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const stepAnim = {
  initial: (dir: number) => ({ opacity: 0, x: dir * 40, filter: "blur(6px)" }),
  animate: { opacity: 1, x: 0, filter: "blur(0px)" },
  exit: (dir: number) => ({ opacity: 0, x: dir * -40, filter: "blur(6px)" }),
};

export function ApplicationWizard({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const router = useRouter();
  const N = config.photosRequired;
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState(1);
  const [form, setForm] = useState<Form>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [photos, setPhotos] = useState<(string | null)[]>(() => Array(N).fill(null));
  const [photoErrors, setPhotoErrors] = useState<Record<number, string>>({});
  const [countError, setCountError] = useState("");
  const [sending, setSending] = useState(false);

  const display = useMemo(() => new Intl.DisplayNames([lang], { type: "region" }), [lang]);
  const nameOf = (c: string) => display.of(c) ?? c;
  const countries = useMemo(
    () => ["TG", ...COUNTRIES.filter((c) => c !== "TG").sort((a, b) => nameOf(a).localeCompare(nameOf(b), lang))],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lang],
  );
  const label = (arr: { v: string; fr: string; en: string }[], v: string) => arr.find((x) => x.v === v)?.[lang] ?? "-";

  const now = new Date();
  const minYears = form.gender ? minAgeFor(form.gender) : MIN_ANY;
  const maxDob = `${now.getFullYear() - minYears}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const age = ageFrom(form.date_of_birth);

  const set = (k: keyof Form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
  };
  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const go = (s: number) => {
    setDir(s > step ? 1 : -1);
    setStep(s);
    toTop();
  };

  const addPhoto = async (i: number, file?: File) => {
    if (!file) return;
    setCountError("");
    const r = await processPhoto(file, config.maxPhotoSizeMb, t);
    if (r.error || !r.url) {
      setPhotoErrors((p) => ({ ...p, [i]: r.error ?? t.ePhotoType }));
      return;
    }
    setPhotoErrors((p) => ({ ...p, [i]: "" }));
    setPhotos((ps) => {
      const n = [...ps];
      if (n[i]) URL.revokeObjectURL(n[i]!);
      n[i] = r.url!;
      return n;
    });
  };

  const removePhoto = (i: number) => {
    setPhotos((ps) => {
      const n = [...ps];
      if (n[i]) URL.revokeObjectURL(n[i]!);
      n[i] = null;
      return n;
    });
    setPhotoErrors((p) => ({ ...p, [i]: "" }));
  };

  const submit = async () => {
    setSending(true);
    await new Promise((r) => setTimeout(r, 900));
    router.push(`/statut?lang=${lang}&status=pending`);
  };

  const filled = photos.filter(Boolean).length;

  return (
    <>
      <DemoNote>{t.demo}</DemoNote>
      <PageTitle className="mb-8 text-center text-3xl sm:text-4xl">{t.pageTitle}</PageTitle>

      {/* Stepper */}
      <ol className="mb-10 flex items-center justify-center gap-2 sm:gap-4">
        {t.stepNames.map((name, i) => {
          const n = i + 1;
          const current = step === n;
          const done = step > n;
          return (
            <motion.li
              key={name}
              className="flex items-center gap-2 sm:gap-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.2 + i * 0.1 }}
            >
              <div className="flex items-center gap-2">
                <motion.span
                  className="relative flex h-9 w-9 items-center justify-center rounded-full border text-sm font-semibold"
                  animate={{
                    backgroundColor: current || done ? GOLD : "rgba(0,0,0,0)",
                    color: current || done ? "#12090d" : GOLD,
                    scale: current ? 1.08 : 1,
                  }}
                  style={{ borderColor: GOLD }}
                  transition={{ duration: 0.4 }}
                >
                  {current && (
                    <motion.span
                      layoutId="step-halo"
                      className="absolute -inset-1.5 rounded-full border border-gold/40"
                      transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    />
                  )}
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={done ? "d" : "n"}
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {done ? "✓" : n}
                    </motion.span>
                  </AnimatePresence>
                </motion.span>
                <span className={`hidden text-sm transition-colors sm:block ${current ? "font-semibold" : "text-neutral-500"}`}>{name}</span>
              </div>
              {n < 3 && (
                <span className="relative h-px w-8 overflow-hidden bg-gold/30 sm:w-14">
                  <motion.span
                    className="absolute inset-0 origin-left bg-gold"
                    animate={{ scaleX: step > n ? 1 : 0 }}
                    transition={{ duration: 0.6, ease: EASE }}
                  />
                </span>
              )}
            </motion.li>
          );
        })}
      </ol>

      <Card className="p-6 sm:p-10" delay={0.25}>
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          {step === 1 && (
            <motion.div key="s1" custom={dir} variants={stepAnim} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.45, ease: EASE }}>
              <h2 className="font-display text-2xl">{t.s1Title}</h2>
              <p className="mb-8 mt-1 text-sm text-neutral-600">{t.s1Sub}</p>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="min-w-0 sm:col-span-2">
                  <Field label={t.f_full_name} error={errors.full_name}>
                    <input className={fieldClass(errors.full_name)} value={form.full_name} onChange={(e) => set("full_name", e.target.value)} autoComplete="name" />
                  </Field>
                </div>
                <Field
                  label={t.f_dob}
                  error={errors.date_of_birth}
                  hint={
                    <span className="mt-1.5 flex flex-wrap items-center gap-2">
                      {(["female", "male"] as const).map((g) => (
                        <span
                          key={g}
                          className={`rounded-full border px-3 py-1 text-xs transition-all duration-300 ${
                            form.gender === g ? "border-gold bg-gold/20 font-semibold text-neutral-900" : "border-neutral-300 text-neutral-500"
                          }`}
                        >
                          {g === "female" ? t.ruleFemale(config.minAge.female) : t.ruleMale(config.minAge.male)}
                        </span>
                      ))}
                      {!form.gender && <span className="text-xs text-neutral-500">{t.dobPickGender}</span>}
                    </span>
                  }
                >
                  <input
                    type="date"
                    max={maxDob}
                    className={`${fieldClass(errors.date_of_birth)} block h-[50px] min-w-0 appearance-none text-left`}
                    value={form.date_of_birth}
                    onChange={(e) => set("date_of_birth", e.target.value)}
                  />
                </Field>
                <Field label={t.f_gender} error={errors.gender}>
                  <select
                    className={fieldClass(errors.gender)}
                    value={form.gender}
                    onChange={(e) => {
                      set("gender", e.target.value);
                      setErrors((er) => ({ ...er, date_of_birth: "" }));
                    }}
                  >
                    <option value="">{t.select}</option>
                    {GENDERS.map((g) => (
                      <option key={g.v} value={g.v}>
                        {g[lang]}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label={t.f_nationality} error={errors.nationality}>
                  <input className={fieldClass()} value={t.nationalityValue} readOnly />
                </Field>
                <div className="min-w-0">
                  <span id="country-label" className="mb-1.5 block text-sm font-medium text-neutral-800">
                    {t.f_country}
                  </span>
                  <CountrySelect
                    value={form.country_of_residence}
                    onChange={(c) => {
                      const prev = callingCode(form.country_of_residence);
                      const next = callingCode(c);
                      const prefix = next ? `+${next}` : "+";
                      setForm((f) => {
                        const p = f.phone.trim();
                        let phone = f.phone;
                        if (!p || p === "+") phone = prefix;
                        else if (prev && p.startsWith(`+${prev}`)) phone = prefix + p.slice(prev.length + 1);
                        return { ...f, country_of_residence: c, phone };
                      });
                      setErrors((e) => ({ ...e, country_of_residence: "", phone: "" }));
                    }}
                    options={countries}
                    nameOf={nameOf}
                    error={errors.country_of_residence}
                    searchPlaceholder={t.searchCountry}
                    emptyText={t.noCountry}
                  />
                  {errors.country_of_residence && <span className="mt-1 block text-xs text-red-600">{errors.country_of_residence}</span>}
                </div>
                <Field label={t.f_city} error={errors.city}>
                  <input className={fieldClass(errors.city)} value={form.city} onChange={(e) => set("city", e.target.value)} />
                </Field>
                <Field label={t.f_phone} error={errors.phone} hint={t.phoneHint}>
                  <input type="tel" inputMode="tel" className={fieldClass(errors.phone)} value={form.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" />
                </Field>
                <Field label={t.f_profession} error={errors.profession}>
                  <input className={fieldClass(errors.profession)} value={form.profession} onChange={(e) => set("profession", e.target.value)} />
                </Field>
                <Field label={t.f_marital} error={errors.marital_status}>
                  <select className={fieldClass(errors.marital_status)} value={form.marital_status} onChange={(e) => set("marital_status", e.target.value)}>
                    <option value="">{t.select}</option>
                    {MARITAL.map((m) => (
                      <option key={m.v} value={m.v}>
                        {m[lang]}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label={t.f_looking} error={errors.looking_for}>
                  <select className={fieldClass(errors.looking_for)} value={form.looking_for} onChange={(e) => set("looking_for", e.target.value)}>
                    <option value="">{t.select}</option>
                    {LOOKING.map((m) => (
                      <option key={m.v} value={m.v}>
                        {m[lang]}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label={t.f_age_min} error={errors.preferred_age_min}>
                  <input type="number" min={18} max={99} className={fieldClass(errors.preferred_age_min)} value={form.preferred_age_min} onChange={(e) => set("preferred_age_min", e.target.value)} />
                </Field>
                <Field label={t.f_age_max} error={errors.preferred_age_max}>
                  <input type="number" min={18} max={99} className={fieldClass(errors.preferred_age_max)} value={form.preferred_age_max} onChange={(e) => set("preferred_age_max", e.target.value)} />
                </Field>
                <Field label={`${t.f_children} (${t.optional})`}>
                  <select className={fieldClass()} value={form.has_children} onChange={(e) => set("has_children", e.target.value)}>
                    <option value="">{t.notSpecified}</option>
                    <option value="true">{t.yes}</option>
                    <option value="false">{t.no}</option>
                  </select>
                </Field>
                <Field label={`${t.f_education} (${t.optional})`}>
                  <input className={fieldClass()} value={form.education_level} onChange={(e) => set("education_level", e.target.value)} />
                </Field>
                <div className="min-w-0 sm:col-span-2">
                  <Field label={t.f_tiktok} error={errors.tiktok_username} hint={t.tiktokHint}>
                    <input
                      placeholder="@kofi_m"
                      className={fieldClass(errors.tiktok_username)}
                      value={form.tiktok_username}
                      onChange={(e) => set("tiktok_username", e.target.value)}
                      autoCapitalize="none"
                    />
                  </Field>
                  <a
                    href={config.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-sm font-medium text-gold underline underline-offset-4 transition-colors hover:text-[#8a6a25]"
                  >
                    {t.tiktokLink}
                  </a>
                </div>
              </div>
              <div className="mt-10 flex justify-end">
                <button
                  onClick={() => {
                    const e = validate(form, t);
                    setErrors(e);
                    if (Object.keys(e).length === 0) go(2);
                  }}
                  className="btn-gold w-full rounded-full px-10 py-3 font-semibold sm:w-auto"
                >
                  {t.next}
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="s2" custom={dir} variants={stepAnim} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.45, ease: EASE }}>
              <h2 className="font-display text-2xl">{t.s2Title(N)}</h2>
              <p className="mb-2 mt-1 text-sm text-neutral-600">{t.s2Sub(config.maxPhotoSizeMb)}</p>
              <div className="mb-6 flex items-center gap-3">
                <p className="text-sm font-semibold text-gold">{t.counter(filled, N)}</p>
                <span className="relative h-1 w-24 overflow-hidden rounded-full bg-gold/20">
                  <motion.span className="absolute inset-y-0 left-0 rounded-full bg-gold" animate={{ width: `${(filled / N) * 100}%` }} transition={{ duration: 0.5, ease: EASE }} />
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {photos.map((p, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.1 + i * 0.07 }}
                  >
                    <div
                      className={`relative aspect-[3/4] overflow-hidden rounded-2xl border-2 bg-cream transition-colors duration-300 ${
                        p ? "border-solid border-gold" : "border-dashed border-gold/60 hover:border-gold"
                      }`}
                    >
                      <AnimatePresence mode="wait">
                        {p ? (
                          <motion.div key="img" className="h-full w-full" initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.5, ease: EASE }}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={p} alt={t.slot(i + 1)} className="h-full w-full object-cover" />
                            <button
                              type="button"
                              onClick={() => removePhoto(i)}
                              className="absolute right-2 top-2 rounded-full bg-ink/85 px-3 py-1 text-xs text-white transition hover:scale-105 hover:bg-ink"
                            >
                              {t.remove}
                            </button>
                          </motion.div>
                        ) : (
                          <motion.label
                            key="add"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="group flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 text-center text-sm text-neutral-600 transition-colors hover:bg-gold/10"
                          >
                            <span className="text-3xl text-gold transition-transform duration-300 group-hover:rotate-90 group-hover:scale-125">+</span>
                            <span>{t.add}</span>
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp"
                              className="hidden"
                              onChange={(e) => {
                                const f = e.target.files?.[0];
                                e.target.value = "";
                                addPhoto(i, f);
                              }}
                            />
                          </motion.label>
                        )}
                      </AnimatePresence>
                      <span className="absolute bottom-2 left-2 rounded-full bg-ink/80 px-2.5 py-0.5 text-[11px] text-white">{t.slot(i + 1)}</span>
                    </div>
                    {photoErrors[i] && (
                      <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-1 text-xs text-red-600">
                        {photoErrors[i]}
                      </motion.p>
                    )}
                  </motion.div>
                ))}
              </div>
              {countError && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, x: [0, -5, 5, -3, 3, 0] }} className="mt-5 text-sm text-red-600">
                  {countError}
                </motion.p>
              )}
              <div className="mt-10 flex justify-between gap-3">
                <button onClick={() => go(1)} className="btn-ghost rounded-full border border-neutral-300 px-6 py-3 font-semibold hover:bg-neutral-50 sm:px-8">
                  {t.back}
                </button>
                <button
                  onClick={() => {
                    if (filled !== N) setCountError(t.ePhotoCount(N));
                    else {
                      setCountError("");
                      go(3);
                    }
                  }}
                  className="btn-gold rounded-full px-8 py-3 font-semibold sm:px-10"
                >
                  {t.next}
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="s3" custom={dir} variants={stepAnim} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.45, ease: EASE }}>
              <h2 className="font-display text-2xl">{t.s3Title}</h2>
              <p className="mb-6 mt-1 text-sm text-neutral-600">{t.s3Sub}</p>
              <motion.dl
                className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200"
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.15 } } }}
              >
                {(
                  [
                    [t.f_full_name, form.full_name],
                    [t.f_dob, `${form.date_of_birth}${age !== null ? ` (${t.yearsOld(age)})` : ""}`],
                    [t.f_gender, label(GENDERS, form.gender)],
                    [t.f_nationality, t.nationalityValue],
                    [t.f_country, nameOf(form.country_of_residence)],
                    [t.f_city, form.city],
                    [t.f_phone, form.phone],
                    [t.f_profession, form.profession],
                    [t.f_marital, label(MARITAL, form.marital_status)],
                    [t.f_looking, label(LOOKING, form.looking_for)],
                    [`${t.f_age_min} / ${t.f_age_max}`, `${form.preferred_age_min} – ${form.preferred_age_max}`],
                    [t.f_children, form.has_children === "" ? t.notSpecified : form.has_children === "true" ? t.yes : t.no],
                    [t.f_education, form.education_level || "-"],
                    [t.f_tiktok, `@${form.tiktok_username.trim().replace(/^@/, "").toLowerCase()}`],
                  ] as [string, string][]
                ).map(([k, v]) => (
                  <motion.div
                    key={k}
                    variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } } }}
                    className="grid gap-1 px-5 py-3 text-sm transition-colors hover:bg-cream sm:grid-cols-[1fr_1.4fr]"
                  >
                    <dt className="text-neutral-500">{k}</dt>
                    <dd className="break-words font-medium">{v}</dd>
                  </motion.div>
                ))}
              </motion.dl>
              <h3 className="mb-3 mt-8 text-sm font-semibold uppercase tracking-widest text-gold">{t.reviewPhotos}</h3>
              <div className="grid grid-cols-5 gap-2">
                {photos.map((p, i) => (
                  <motion.div
                    key={i}
                    className="aspect-[3/4] overflow-hidden rounded-xl bg-neutral-200"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.06 }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {p && <img src={p} alt={t.slot(i + 1)} className="h-full w-full object-cover" />}
                  </motion.div>
                ))}
              </div>
              <p className="mt-8 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-neutral-700">{t.s3Warn}</p>
              <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                <button
                  onClick={() => go(2)}
                  disabled={sending}
                  className="btn-ghost w-full rounded-full border border-neutral-300 px-8 py-3 font-semibold hover:bg-neutral-50 disabled:opacity-50 sm:w-auto"
                >
                  {t.back}
                </button>
                <button onClick={submit} disabled={sending} className="btn-gold w-full rounded-full px-10 py-3 font-semibold sm:w-auto">
                  {sending ? t.sending : t.submit}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </>
  );
}
