import { PageShell } from "@/components/PageShell";
import { StatusView } from "@/components/app/StatusView";
import { pickParam, toLang, type SearchParams } from "@/lib/i18n";
import { STATUSES, type AppStatus } from "@/lib/data";

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const lang = toLang(sp.lang);
  const s = pickParam(sp.status) as AppStatus | undefined;
  const status: AppStatus = s && STATUSES.includes(s) ? s : "approved";
  return (
    <PageShell lang={lang} path="/statut">
      <StatusView lang={lang} status={status} />
    </PageShell>
  );
}
