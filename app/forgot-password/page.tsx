import { PageShell } from "@/components/PageShell";
import { ForgotPasswordForm } from "@/components/app/PasswordForms";
import { getLang, type SearchParams } from "@/lib/i18n";

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const lang = await getLang(searchParams);
  return (
    <PageShell lang={lang} path="/forgot-password">
      <ForgotPasswordForm lang={lang} />
    </PageShell>
  );
}
