import { PageShell } from "@/components/layout/page-shell";
import { ArrowLink } from "@/components/ui/arrow-link";

export default function NotFound() {
  return (
    <PageShell theme="trigo">
      <div className="gutter flex min-h-svh flex-col items-start justify-center gap-6">
        <h1 className="h1">Essa fornada acabou.</h1>
        <ArrowLink href="/">Voltar ao início</ArrowLink>
      </div>
    </PageShell>
  );
}
