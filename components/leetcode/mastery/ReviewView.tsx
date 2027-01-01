"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button-clean";
import { MasteryShell } from "@/components/leetcode/mastery/MasteryShell";
import { useMastery, useTodayKey } from "@/components/leetcode/mastery/useMastery";
import { MASTERY_PATTERN_BY_ID } from "@/data/leetcode/mastery-patterns";
import { MASTERY_PROBLEM_BY_ID } from "@/data/leetcode/mastery-problems";
import { dueReviews, markReview, REVIEW_INTERVALS } from "@/lib/leetcode-mastery";

export function ReviewView() {
  const state = useMastery();
  const today = useTodayKey();
  const due = dueReviews(state, today);
  const upcoming = Object.values(state.reviews)
    .filter((item) => item.due > today)
    .sort((a, b) => a.due.localeCompare(b.due) || a.key.localeCompare(b.key));
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  return (
    <MasteryShell
      title="Due today"
      description="Redo each due problem from a blank editor, then mark pass or fail. A pass moves to the next interval: 1, 3, 7, 21, then 60 days. A fail resets to day 1."
    >
      <p className="font-mono text-xs text-stone-500">
        {due.length} due · intervals {REVIEW_INTERVALS.join(", ")} days
      </p>
      {due.length === 0 ? (
        <p className="text-sm leading-6 text-stone-600">Nothing is due today. A missed flashcard, or a problem marked failed or solved with help, is scheduled for day 1 and appears here when that day arrives.</p>
      ) : (
        <ul className="flex w-full flex-col gap-3">
          {due.map((item) => {
            if (item.kind === "flashcard") {
              const card = MASTERY_PATTERN_BY_ID[item.id];
              if (!card) return null;
              const open = !!revealed[item.key];
              return (
                <li key={item.key} className="flex w-full flex-col gap-3 rounded-lg border border-border bg-card p-4">
                  <p className="font-mono text-xs text-stone-500">Flashcard · {card.title}</p>
                  <p className="text-base font-medium text-stone-900">{card.cue}</p>
                  {open ? (
                    <div className="flex flex-col gap-2 text-sm leading-6 text-stone-800">
                      <ul className="list-disc pl-5">
                        {card.signals.map((signal) => (
                          <li key={signal}>{signal}</li>
                        ))}
                      </ul>
                      <pre className="overflow-x-auto rounded-md bg-stone-950 p-3 font-mono text-xs leading-5 text-stone-100">
                        {card.template}
                      </pre>
                      <p>
                        Time {card.time}. Space {card.space}.
                      </p>
                      <p>{card.breaks}</p>
                    </div>
                  ) : (
                    <Button type="button" variant="secondary" className="min-h-11 self-start" onClick={() => setRevealed((prev) => ({ ...prev, [item.key]: true }))}>
                      Reveal
                    </Button>
                  )}
                  {open ? (
                    <div className="flex gap-2">
                      <Button type="button" variant="secondary" className="min-h-12 flex-1" onClick={() => markReview(item.key, "fail")}>
                        Missed
                      </Button>
                      <Button type="button" className="min-h-12 flex-1" onClick={() => markReview(item.key, "pass")}>
                        Got it
                      </Button>
                    </div>
                  ) : null}
                </li>
              );
            }

            const problem = MASTERY_PROBLEM_BY_ID[item.id];
            if (!problem) return null;
            return (
              <li key={item.key} className="flex w-full flex-col gap-3 rounded-lg border border-border bg-card p-4">
                <p className="font-mono text-xs text-stone-500">Problem · due {item.due}</p>
                <a href={problem.url} target="_blank" rel="noreferrer" className="text-base font-medium text-stone-900 underline-offset-2 hover:underline">
                  {problem.title}
                </a>
                <p className="text-sm leading-6 text-stone-600">Open a blank editor and solve it again before you mark the review.</p>
                <div className="flex gap-2">
                  <Button type="button" variant="secondary" className="min-h-12 flex-1" onClick={() => markReview(item.key, "fail")}>
                    Fail
                  </Button>
                  <Button type="button" className="min-h-12 flex-1" onClick={() => markReview(item.key, "pass")}>
                    Pass
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {upcoming.length > 0 ? (
        <section className="flex w-full flex-col gap-2">
          <h2 className="text-lg font-semibold text-stone-900">Coming up</h2>
          <ul className="flex w-full flex-col gap-2">
            {upcoming.map((item) => {
              const label =
                item.kind === "flashcard"
                  ? MASTERY_PATTERN_BY_ID[item.id]?.title
                  : MASTERY_PROBLEM_BY_ID[item.id]?.title;
              return (
                <li key={item.key} className="rounded-lg border border-border bg-card p-3">
                  <p className="text-sm font-medium text-stone-900">{label ?? item.id}</p>
                  <p className="font-mono text-xs text-stone-500">
                    {item.kind} · due {item.due}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}
    </MasteryShell>
  );
}
