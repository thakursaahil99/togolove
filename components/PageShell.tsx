import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { AmbientOrbs } from "./fx";
import type { Lang } from "@/lib/i18n";

/** Layout for inner pages: flag bar + dark header band + content + footer. */
export function PageShell({ lang, path, children }: { lang: Lang; path: string; children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-text">
      <SiteHeader lang={lang} path={path} />
      <div className="relative flex-1 overflow-hidden">
        <AmbientOrbs />
        <main className="relative mx-auto w-full max-w-3xl px-4 py-8 min-[400px]:px-6 sm:py-10">{children}</main>
      </div>
      <SiteFooter lang={lang} />
    </div>
  );
}
