"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { StudyProgressBar } from "@/components/StudyProgressBar";
import { CONTENT_LIST } from "@/lib/content-layout";
import { getCourse } from "@/lib/decks";
import { LEETCODE_LEVELS } from "@/data/leetcode/meta";
import { getServerLcProgress, loadLcProgress, subscribeLcProgress } from "@/lib/leetcode-progress";
import { getServerMastery, loadMastery, masteryStats, subscribeMastery, todayKey } from "@/lib/leetcode-mastery";

const MASTERY_LINKS = [
  {
    href: "/leetcode/daily",
    path: "/leetcode/daily",
    title: "Daily plan",
    description: "Prime a pattern, encode one new problem, retrieve due reviews, mix a hidden-pattern problem, then log mistakes.",
  },
  {
    href: "/leetcode/flashcards",
    path: "/leetcode/flashcards",
    title: "Pattern flashcards",
    description: "Tap to reveal recognition signals, a Python template, complexity, and when the pattern breaks. Grade got it or missed.",
  },
  {
    href: "/leetcode/problems",
    path: "/leetcode/problems",
    title: "Problem list",
    description: "NeetCode 150 problems grouped by pattern, each with a LeetCode link and difficulty.",
  },
  {
    href: "/leetcode/review",
    path: "/leetcode/review",
    title: "Due today",
    description: "Spaced review for missed flashcards and problems marked failed or solved with help. Intervals: 1, 3, 7, 21, 60 days.",
  },
  {
    href: "/leetcode/mistakes",
    path: "/leetcode/mistakes",
    title: "Mistake log",
    description: "Record the problem, the mistake type, and a one-line fix. Counts show the weakest area.",
  },
  {
    href: "/leetcode/drill",
    path: "/leetcode/drill",
    title: "Mixed drill",
    description: "A random problem from unlocked patterns, with the pattern hidden until you guess.",
  },
] as const;

export function LeetCodeHome() {
  const progress = useSyncExternalStore(subscribeLcProgress, loadLcProgress, getServerLcProgress);
  const mastery = useSyncExternalStore(subscribeMastery, loadMastery, getServerMastery);
  const today = useSyncExternalStore(
    (cb) => {
      const id = window.setInterval(cb, 60_000);
      window.addEventListener("focus", cb);
      return () => {
        window.clearInterval(id);
        window.removeEventListener("focus", cb);
      };
    },
    todayKey,
    () => "",
  );
  const stats = masteryStats(mastery, today);
  const course = getCourse("leetcode");

  return (
    <div className={CONTENT_LIST}>
      <Link href="/" className="inline-flex min-h-11 items-center font-mono text-xs text-stone-500 hover:text-stone-800">
        ← All classes
      </Link>
      <p className="font-mono text-xs tracking-wide text-stone-500 uppercase">homeRL</p>
      <h1 className="text-2xl font-semibold text-stone-900">{course?.title ?? "LeetCode"}</h1>
      <p className="text-sm leading-6 text-muted-foreground">{course?.description}</p>

      <section className="flex w-full flex-col gap-3">
        <h2 className="text-lg font-semibold text-stone-900">Mastery</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          Active recall, spaced review, mixed practice, and an error log. Progress stays in this browser.
        </p>
        <p className="font-mono text-xs text-stone-500">
          {stats.cards} of {stats.totalCards} patterns graded · {stats.solved} of {stats.totalProblems} problems marked · {stats.due} due today
        </p>
        {MASTERY_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex w-full flex-col items-start gap-2 rounded-lg border border-border bg-card p-4 text-left shadow-sm transition-colors hover:bg-muted/40"
          >
            <span className="font-mono text-xs text-stone-500">{item.path}</span>
            <h3 className="text-lg font-semibold text-stone-900">{item.title}</h3>
            <p className="text-sm leading-6 text-muted-foreground">{item.description}</p>
          </Link>
        ))}
      </section>

      <section className="flex w-full flex-col gap-3">
        <h2 className="text-lg font-semibold text-stone-900">Coding levels</h2>
        {LEETCODE_LEVELS.map((level) => {
          const solved = level.items.filter((it) => progress.solved[it.id]).length;
          const withSteps = level.items.filter((it) => it.steps > 0).length;
          return (
            <Link
              key={level.slug}
              href={`/leetcode/${level.slug}`}
              className="flex w-full flex-col items-start gap-2 rounded-lg border border-border bg-card p-4 text-left shadow-sm transition-colors hover:bg-muted/40"
            >
              <span className="flex items-center gap-2 font-mono text-xs text-stone-500">
                /leetcode/{level.slug}
                {withSteps > 0 ? (
                  <span className="rounded-sm bg-muted px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                    Break down
                  </span>
                ) : null}
              </span>
              <h2 className="text-lg font-semibold text-stone-900">{level.title}</h2>
              <p className="text-sm leading-6 text-muted-foreground">{level.description}</p>
              <StudyProgressBar label={`${level.title} solved`} learned={solved} total={level.items.length} isLabelHidden style={{ width: "100%" }} />
              <p className="font-mono text-xs text-stone-500">
                {solved} of {level.items.length} solved
              </p>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
