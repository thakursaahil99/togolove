import { PageShell } from "@/components/PageShell";
import { AuthForm } from "@/components/app/AuthForm";
import { getLang, type SearchParams } from "@/lib/i18n";

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const lang = await getLang(searchParams);
  return (
    <PageShell lang={lang} path="/connexion">
      <AuthForm mode="login" lang={lang} />
    </PageShell>
  );
}
