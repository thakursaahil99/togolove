import { PageShell } from "@/components/PageShell";
import { PaymentReturn } from "@/components/app/Matches";
import { pickParam, toLang, type SearchParams } from "@/lib/i18n";

const OK = ["pending", "paid", "failed", "cancelled"] as const;
type PayStatus = (typeof OK)[number];

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const lang = toLang(sp.lang);
  const s = pickParam(sp.status) as PayStatus | undefined;
  const status: PayStatus = s && OK.includes(s) ? s : "pending";
  return (
    <PageShell lang={lang} path="/paiement/retour">
      <PaymentReturn lang={lang} status={status} />
    </PageShell>
  );
}
