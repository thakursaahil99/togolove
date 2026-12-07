import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./motion";
import { TikTokIcon } from "./TikTokIcon";
import { common, type Lang } from "@/lib/i18n";
import { config } from "@/lib/config";

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = common[lang];
  return (
    <footer className="relative overflow-hidden bg-ink-deep text-sm text-white/60">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-40 w-[40rem] max-w-full -translate-x-1/2 rounded-full bg-gold/[0.06] blur-3xl" />
      <Reveal y={16} amount={0.3}>
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-8 pt-12">
          <div className="flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
            <Image src="/images/logo.png" alt="TOGOLOVE" width={140} height={140} className="h-16 w-auto transition-transform duration-500 hover:scale-105" />
            <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <Link className="link-underline transition-colors hover:text-white" href={`/conditions?lang=${lang}`}>{t.terms}</Link>
              <Link className="link-underline transition-colors hover:text-white" href={`/confidentialite?lang=${lang}`}>{t.privacy}</Link>
              <Link className="link-underline transition-colors hover:text-white" href={`/remboursement?lang=${lang}`}>{t.refund}</Link>
              <a
                href={config.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 transition-colors hover:border-gold/60 hover:text-white"
              >
                <span className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110">
                  <TikTokIcon size={16} />
                </span>
                {t.tiktok}
              </a>
            </nav>
          </div>
          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
            <span>
              © {new Date().getFullYear()} TOGOLOVE. {t.rights}
            </span>
            <a href={`mailto:${config.supportEmail}`} className="link-underline transition-colors hover:text-gold">
              {config.supportEmail}
            </a>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
