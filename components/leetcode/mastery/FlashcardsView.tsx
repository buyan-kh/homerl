"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button-clean";
import { MasteryShell } from "@/components/leetcode/mastery/MasteryShell";
import { useMastery } from "@/components/leetcode/mastery/useMastery";
import { MASTERY_PATTERNS } from "@/data/leetcode/mastery-patterns";
import { gradeFlashcard } from "@/lib/leetcode-mastery";

export function FlashcardsView() {
  const state = useMastery();
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const card = MASTERY_PATTERNS[index];
  const graded = MASTERY_PATTERNS.filter((pattern) => state.flashcards[pattern.id]?.last).length;

  const record = card ? state.flashcards[card.id] : undefined;

  if (!card) return null;

  function grade(value: "got" | "missed") {
    gradeFlashcard(card.id, value);
    const unseen = MASTERY_PATTERNS.findIndex((pattern, i) => i > index && !state.flashcards[pattern.id]?.last && pattern.id !== card.id);
    setRevealed(false);
    setIndex(unseen >= 0 ? unseen : (index + 1) % MASTERY_PATTERNS.length);
  }

  return (
    <MasteryShell
      title="Pattern flashcards"
      description="Read the cue, tap to reveal the recognition signals and a Python template, then mark got it or missed. Missed cards go into spaced review."
    >
      <p className="font-mono text-xs text-stone-500">
        Card {index + 1} of {MASTERY_PATTERNS.length} · {graded} graded
      </p>
      <button
        type="button"
        onClick={() => setRevealed(true)}
        className="flex min-h-48 w-full flex-col items-start gap-3 rounded-lg border border-border bg-card p-4 text-left shadow-sm"
      >
        <span className="font-mono text-xs text-stone-500">{card.title}</span>
        <span className="text-lg font-semibold leading-7 text-stone-900">{card.cue}</span>
        {revealed ? null : <span className="text-sm text-stone-500">Tap to reveal</span>}
      </button>
      {revealed ? (
        <div className="flex w-full flex-col gap-4 rounded-lg border border-stone-200 bg-white p-4">
          <div>
            <h2 className="text-sm font-semibold text-stone-900">Recognition signals</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-stone-800">
              {card.signals.map((signal) => (
                <li key={signal}>{signal}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-stone-900">Python template</h2>
            <pre className="mt-2 overflow-x-auto rounded-md bg-stone-950 p-3 font-mono text-xs leading-5 text-stone-100">
              {card.template}
            </pre>
          </div>
          <p className="text-sm leading-6 text-stone-800">
            Time {card.time}. Space {card.space}.
          </p>
          <p className="text-sm leading-6 text-stone-700">{card.breaks}</p>
          {record?.last ? (
            <p className="font-mono text-xs text-stone-500">Last grade: {record.last === "got" ? "got it" : "missed"}</p>
          ) : null}
        </div>
      ) : null}
      <div className="flex w-full gap-2">
        <Button
          type="button"
          variant="secondary"
          className="min-h-12 flex-1"
          disabled={!revealed}
          onClick={() => grade("missed")}
        >
          Missed
        </Button>
        <Button type="button" className="min-h-12 flex-1" disabled={!revealed} onClick={() => grade("got")}>
          Got it
        </Button>
      </div>
      <div className="flex w-full gap-2">
        <Button
          type="button"
          variant="ghost"
          className="min-h-11 flex-1"
          onClick={() => {
            setRevealed(false);
            setIndex((index - 1 + MASTERY_PATTERNS.length) % MASTERY_PATTERNS.length);
          }}
        >
          Previous
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="min-h-11 flex-1"
          onClick={() => {
            setRevealed(false);
            setIndex((index + 1) % MASTERY_PATTERNS.length);
          }}
        >
          Next
        </Button>
      </div>
    </MasteryShell>
  );
}
