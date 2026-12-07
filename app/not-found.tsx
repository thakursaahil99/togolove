import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <FadeIn>
        <Link href="/" aria-label="TOGOLOVE" className="inline-block transition-transform duration-500 hover:scale-105">
          <Image src="/images/logo.png" alt="TOGOLOVE" width={160} height={160} className="h-20 w-auto" priority />
        </Link>
      </FadeIn>
      <FadeIn delay={0.15}>
        <p className="text-gold-shimmer mb-2 mt-6 text-[64px] font-bold leading-none">404</p>
        <h1 className="font-display mb-2 text-[28px]">Page introuvable</h1>
        <p className="opacity-75">La page que vous cherchez n&apos;existe pas ou a été déplacée.</p>
        <p className="mt-4 opacity-60">Page not found. It may have been moved or no longer exists.</p>
      </FadeIn>
      <FadeIn delay={0.3} className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/?lang=fr" className="btn-gold rounded-full px-[22px] py-3 font-semibold">
          Retour à l&apos;accueil
        </Link>
        <Link href="/?lang=en" className="btn-ghost rounded-full border border-gold px-[22px] py-3 font-semibold text-gold hover:bg-gold/10">
          Back to home
        </Link>
      </FadeIn>
    </main>
  );
}
