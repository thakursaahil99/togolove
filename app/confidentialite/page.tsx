import { PageShell } from "@/components/PageShell";
import { LegalPage } from "@/components/app/LegalPage";
import { getLang, type SearchParams } from "@/lib/i18n";

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const lang = await getLang(searchParams);
  return (
    <PageShell lang={lang} path="/confidentialite">
      <LegalPage lang={lang} kind="confidentialite" />
    </PageShell>
  );
}
