import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Props = { href: string; children: React.ReactNode; className?: string };

export function ArrowLink({ href, children, className }: Props) {
  const external = /^(https?:|mailto:|tel:)/.test(href);
  const classes = cn("underline-draw underline-static inline-flex items-center gap-1", className);
  const content = (
    <>
      {children}
      <ArrowUpRight aria-hidden className="size-[0.85em]" strokeWidth={1.5} />
    </>
  );

  return external ? (
    <a href={href} className={classes} {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
