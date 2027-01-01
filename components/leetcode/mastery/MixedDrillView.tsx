"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button-clean";
import { MasteryShell } from "@/components/leetcode/mastery/MasteryShell";
import { useMastery } from "@/components/leetcode/mastery/useMastery";
import { MASTERY_PATTERN_BY_ID } from "@/data/leetcode/mastery-patterns";
import { type MasteryProblem } from "@/data/leetcode/mastery-problems";
import { patternChoices, pickMixedProblem, unlockedPatternIds } from "@/lib/leetcode-mastery";

type Round = {
  problem: MasteryProblem;
  choices: string[];
  guess: string | null;
};

export function MixedDrillView() {
  const state = useMastery();
  const unlocked = unlockedPatternIds(state);
  const [round, setRound] = useState<Round | null>(null);
  const [score, setScore] = useState({ asked: 0, got: 0 });

  function deal(avoidId?: string | null) {
    const problem = pickMixedProblem(state, avoidId);
    if (!problem) {
      setRound(null);
      return;
    }
    setRound({ problem, choices: patternChoices(problem.patternId), guess: null });
  }

  const revealed = !!round?.guess;
  const correct = round && round.guess === round.problem.patternId;

  return (
    <MasteryShell
      title="Mixed drill"
      description="A random problem from unlocked patterns, with the pattern hidden. Guess the pattern, then reveal. Unlock a pattern by grading its flashcard or marking one of its problems."
    >
      <p className="font-mono text-xs text-stone-500">
        {unlocked.length} unlocked · {score.got}/{score.asked} guessed
      </p>
      {!round ? (
        <>
          {unlocked.length === 0 ? (
            <p className="text-sm leading-6 text-stone-600">
              No pattern is unlocked yet, so this first round uses arrays and hashing. Grade a flashcard or mark a problem to unlock more.
            </p>
          ) : null}
          <Button type="button" className="min-h-12 w-full" onClick={() => deal()}>
            Start a mixed problem
          </Button>
        </>
      ) : (
        <div className="flex w-full flex-col gap-3">
          <p className="font-mono text-xs text-stone-500">{round.problem.difficulty}</p>
          <a
            href={round.problem.url}
            target="_blank"
            rel="noreferrer"
            className="text-xl font-semibold text-stone-900 underline-offset-2 hover:underline"
          >
            {round.problem.title}
          </a>
          <p className="text-sm leading-6 text-stone-600">Which pattern is this?</p>
          {revealed ? (
            <div className="flex flex-col gap-3 rounded-lg border border-stone-200 bg-white p-4">
              <p className="text-sm leading-6 text-stone-800">
                {correct ? "Correct." : "Not that one."} Pattern: {MASTERY_PATTERN_BY_ID[round.problem.patternId]?.title}.
              </p>
              <Button type="button" className="min-h-12 w-full" onClick={() => deal(round.problem.id)}>
                Next problem
              </Button>
            </div>
          ) : null}
          <div className="flex w-full flex-col gap-2">
            {round.choices.map((id) => {
              const pattern = MASTERY_PATTERN_BY_ID[id];
              if (!pattern) return null;
              const on = round.guess === id;
              const isRight = id === round.problem.patternId;
              let tone = "border-stone-300 bg-white text-stone-900";
              if (revealed && isRight) tone = "border-emerald-600 bg-emerald-50 text-stone-900";
              else if (revealed && on && !isRight) tone = "border-red-600 bg-red-50 text-stone-900";
              else if (revealed) tone = "border-stone-200 bg-white text-stone-500";
              return (
                <button
                  key={id}
                  type="button"
                  disabled={revealed}
                  onClick={() => {
                    setRound({ ...round, guess: id });
                    setScore((prev) => ({ asked: prev.asked + 1, got: prev.got + (id === round.problem.patternId ? 1 : 0) }));
                  }}
                  className={`flex min-h-14 w-full items-center rounded-lg border px-3 py-3 text-left text-base ${tone}`}
                >
                  {pattern.title}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </MasteryShell>
  );
}
