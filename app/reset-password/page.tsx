import { PageShell } from "@/components/PageShell";
import { ResetPasswordForm } from "@/components/app/PasswordForms";
import { pickParam, toLang, type SearchParams } from "@/lib/i18n";

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const lang = toLang(sp.lang);
  return (
    <PageShell lang={lang} path="/reset-password">
      <ResetPasswordForm lang={lang} token={pickParam(sp.token)} initialEmail={pickParam(sp.email) ?? ""} />
    </PageShell>
  );
}
