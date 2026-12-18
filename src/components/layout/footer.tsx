import Link from "next/link";
import { ArrowLink } from "@/components/ui/arrow-link";
import { navigation, site } from "@/config/site";

export function Footer() {
  return (
    <footer className="gutter border-t border-line bg-background pt-12 pb-16 text-foreground">
      <div className="grid gap-10 lg:grid-cols-2">
        <p className="h2 max-w-xl">Pão bom não tem pressa. Encomende com um dia de antecedência.</p>
        <div className="self-end lg:justify-self-end">
          <ArrowLink href="/contato" className="h3">
            Fazer encomenda
          </ArrowLink>
        </div>
      </div>

      <div className="mt-24 grid grid-cols-2 gap-10 lg:mt-40 lg:grid-cols-4">
        <FooterColumn title="Conecte-se">
          {site.social.map((s) => (
            <li key={s.label}>
              <ArrowLink href={s.href}>{s.label}</ArrowLink>
            </li>
          ))}
        </FooterColumn>
        <FooterColumn title="Fale com a gente">
          <li>{site.phone}</li>
          <li>
            <ArrowLink href={`mailto:${site.email}`}>E-mail</ArrowLink>
          </li>
        </FooterColumn>
        <FooterColumn title="Navegue">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="underline-draw">
                {item.label}
              </Link>
            </li>
          ))}
        </FooterColumn>
        <FooterColumn title={site.name}>
          {site.tagline.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </FooterColumn>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="caption mb-4 opacity-60">{title}</p>
      <ul className="space-y-1">{children}</ul>
    </div>
  );
}
