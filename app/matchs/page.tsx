import { PageShell } from "@/components/PageShell";
import { MatchList } from "@/components/app/Matches";
import { getLang, type SearchParams } from "@/lib/i18n";
import { MATCHES } from "@/lib/data";

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const lang = await getLang(searchParams);
  return (
    <PageShell lang={lang} path="/matchs">
      <MatchList lang={lang} matches={MATCHES} />
    </PageShell>
  );
}
