import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { MatchDetail } from "@/components/app/Matches";
import { getLang, type SearchParams } from "@/lib/i18n";
import { MATCHES } from "@/lib/data";

export default async function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: SearchParams }) {
  const { id } = await params;
  const lang = await getLang(searchParams);
  const match = MATCHES.find((m) => m.id === id);
  if (!match) notFound();
  return (
    <PageShell lang={lang} path={`/matchs/${id}`}>
      <MatchDetail lang={lang} match={match} />
    </PageShell>
  );
}
