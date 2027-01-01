"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { CONTENT_LIST } from "@/lib/content-layout";

const LINKS = [
  { href: "/leetcode/flashcards", label: "Flashcards" },
  { href: "/leetcode/problems", label: "Problems" },
  { href: "/leetcode/review", label: "Review" },
  { href: "/leetcode/daily", label: "Daily plan" },
  { href: "/leetcode/mistakes", label: "Mistakes" },
  { href: "/leetcode/drill", label: "Mixed drill" },
] as const;

export function MasteryShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className={CONTENT_LIST}>
      <Link href="/leetcode" className="inline-flex min-h-11 items-center font-mono text-xs text-stone-500 hover:text-stone-800">
        ← LeetCode
      </Link>
      <p className="font-mono text-xs tracking-wide text-stone-500 uppercase">Mastery</p>
      <h1 className="text-2xl font-semibold text-stone-900">{title}</h1>
      <p className="text-sm leading-6 text-muted-foreground">{description}</p>
      <nav aria-label="Mastery sections" className="flex w-full flex-wrap gap-2">
        {LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`inline-flex min-h-11 items-center rounded-lg border px-3 text-sm ${
                active ? "border-stone-900 bg-stone-900 text-white" : "border-border bg-card text-stone-800 hover:bg-muted/40"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
      {children}
    </div>
  );
}
