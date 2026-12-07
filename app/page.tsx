import { Fragment } from "react";
import { Hero } from "@/components/home/Hero";
import { Pillars } from "@/components/home/Pillars";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Requirements } from "@/components/home/Requirements";
import { Privacy } from "@/components/home/Privacy";
import { Faq } from "@/components/home/Faq";
import { Cta } from "@/components/home/Cta";
import { Preloader } from "@/components/fx";
import { SiteFooter } from "@/components/SiteFooter";
import { getLang, type SearchParams } from "@/lib/i18n";

export default async function Home({ searchParams }: { searchParams: SearchParams }) {
  const lang = await getLang(searchParams);
  return (
    <div className="bg-cream text-text">
      <Preloader />
      <Hero lang={lang} />
      {/* Keyed by lang: sections remount on language switch so their in-view
          animations re-run (otherwise re-keyed items stay at opacity 0). */}
      <Fragment key={lang}>
        <Pillars lang={lang} />
        <HowItWorks lang={lang} />
        <Requirements lang={lang} />
        <Privacy lang={lang} />
        <Faq lang={lang} />
        <Cta lang={lang} />
      </Fragment>
      <SiteFooter lang={lang} />
    </div>
  );
}
