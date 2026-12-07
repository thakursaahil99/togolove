import { PageShell } from "@/components/PageShell";
import { ApplicationWizard } from "@/components/app/ApplicationWizard";
import { getLang, type SearchParams } from "@/lib/i18n";

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const lang = await getLang(searchParams);
  return (
    <PageShell lang={lang} path="/postuler">
      <ApplicationWizard lang={lang} />
    </PageShell>
  );
}
