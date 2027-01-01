"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button-clean";
import { TextField } from "@/components/ui/text-field-clean";
import { MasteryShell } from "@/components/leetcode/mastery/MasteryShell";
import { useMastery, useTodayKey } from "@/components/leetcode/mastery/useMastery";
import { MASTERY_PATTERNS, MASTERY_PATTERN_BY_ID } from "@/data/leetcode/mastery-patterns";
import { MASTERY_PROBLEM_BY_ID } from "@/data/leetcode/mastery-problems";
import {
  dueReviews,
  loadTodayPlan,
  pickEncodeProblem,
  pickInterleaveProblem,
  saveDailyPlan,
  seenPatternIds,
  type DailyPlan,
} from "@/lib/leetcode-mastery";

function StepTimer({ minutes, label }: { minutes: number; label: string }) {
  const total = minutes * 60;
  const [left, setLeft] = useState(total);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setLeft((value) => {
        if (value <= 1) {
          setRunning(false);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  return (
    <div className="flex flex-wrap items-center gap-2">
      <p className="font-mono text-sm tabular-nums text-stone-700">
        {label}: {mm}:{ss}
      </p>
      <Button type="button" size="sm" variant="secondary" onClick={() => setRunning((on) => !on)}>
        {running ? "Pause" : "Start"}
      </Button>
      <Button
        type="button"
        size="sm"
        variant="ghost"
        onClick={() => {
          setRunning(false);
          setLeft(total);
        }}
      >
        Reset
      </Button>
    </div>
  );
}

export function DailyPlanView() {
  const state = useMastery();
  const today = useTodayKey();
  const plan = loadTodayPlan(state, today);
  const due = dueReviews(state, today);
  const encode = plan.encodeProblemId ? MASTERY_PROBLEM_BY_ID[plan.encodeProblemId] : null;
  const interleave = plan.interleaveProblemId ? MASTERY_PROBLEM_BY_ID[plan.interleaveProblemId] : null;
  const goal = plan.patternId ? MASTERY_PATTERN_BY_ID[plan.patternId] : null;

  const stepsDone = [
    !!plan.patternId,
    !!plan.encodeProblemId && plan.encodeDrew && plan.encodeWhy.trim().length > 0,
    plan.retrieveDone,
    !!plan.interleaveProblemId && plan.interleaveRevealed,
    plan.loggedMistakes,
  ].filter(Boolean).length;

  function update(patch: Partial<DailyPlan>) {
    if (!today) return;
    saveDailyPlan({ ...plan, ...patch, date: today });
  }

  function choosePattern(patternId: string) {
    const nextProblem = pickEncodeProblem(state, patternId);
    update({
      patternId,
      encodeProblemId: nextProblem?.id ?? plan.encodeProblemId,
    });
  }

  function startInterleave() {
    const problem = pickInterleaveProblem(state, plan.encodeProblemId);
    update({
      interleaveProblemId: problem?.id ?? null,
      interleaveGuess: null,
      interleaveRevealed: false,
    });
  }

  return (
    <MasteryShell
      title="Daily plan"
      description="Prime a pattern, encode one new problem, retrieve due reviews, then mix a problem from patterns you have already seen. Finish by logging mistakes."
    >
      <p className="font-mono text-xs text-stone-500">
        {today} · {stepsDone} of 5 steps marked
      </p>

      <section className="flex w-full flex-col gap-3 rounded-lg border border-border bg-card p-4">
        <h2 className="text-lg font-semibold text-stone-900">1. Prime · 5 min</h2>
        <p className="text-sm leading-6 text-stone-600">Pick one pattern goal for today.</p>
        <StepTimer minutes={5} label="Prime" />
        <div className="flex flex-wrap gap-2">
          {MASTERY_PATTERNS.map((pattern) => {
            const on = plan.patternId === pattern.id;
            return (
              <button
                key={pattern.id}
                type="button"
                onClick={() => choosePattern(pattern.id)}
                className={`min-h-11 rounded-lg border px-3 text-sm ${
                  on ? "border-stone-900 bg-stone-900 text-white" : "border-border bg-white text-stone-800"
                }`}
              >
                {pattern.title}
              </button>
            );
          })}
        </div>
        {goal ? <p className="text-sm text-stone-700">Today&apos;s goal: {goal.title}.</p> : null}
      </section>

      <section className="flex w-full flex-col gap-3 rounded-lg border border-border bg-card p-4">
        <h2 className="text-lg font-semibold text-stone-900">2. Encode · 25 min</h2>
        <p className="text-sm leading-6 text-stone-600">
          Take one new problem. Draw the input and the moves, then write why the pattern fits.
        </p>
        <StepTimer minutes={25} label="Encode" />
        {encode ? (
          <>
            <a href={encode.url} target="_blank" rel="noreferrer" className="text-base font-medium text-stone-900 underline-offset-2 hover:underline">
              {encode.title}
            </a>
            <p className="font-mono text-xs text-stone-500">{encode.difficulty}</p>
            <button
              type="button"
              onClick={() => update({ encodeDrew: !plan.encodeDrew })}
              className={`min-h-11 self-start rounded-lg border px-3 text-sm ${
                plan.encodeDrew ? "border-stone-900 bg-stone-900 text-white" : "border-border bg-white text-stone-800"
              }`}
            >
              {plan.encodeDrew ? "Drawing done" : "I drew it"}
            </button>
            <TextField
              label="Why this pattern?"
              hint="One sentence, as if you were teaching it."
              value={plan.encodeWhy}
              onChange={(event) => update({ encodeWhy: event.target.value })}
            />
          </>
        ) : (
          <p className="text-sm leading-6 text-stone-600">
            {plan.patternId ? "No unseen problem left in this pattern. Pick another goal, or work the problem list." : "Pick a pattern goal first."}
          </p>
        )}
      </section>

      <section className="flex w-full flex-col gap-3 rounded-lg border border-border bg-card p-4">
        <h2 className="text-lg font-semibold text-stone-900">3. Retrieve · 15 min</h2>
        <p className="text-sm leading-6 text-stone-600">Do the reviews that are due today, from a blank editor.</p>
        <StepTimer minutes={15} label="Retrieve" />
        <p className="text-sm text-stone-700">{due.length} due now.</p>
        <a href="/leetcode/review" className="inline-flex min-h-11 items-center text-sm font-medium text-stone-900 underline">
          Open due today
        </a>
        <button
          type="button"
          onClick={() => update({ retrieveDone: !plan.retrieveDone })}
          className={`min-h-11 self-start rounded-lg border px-3 text-sm ${
            plan.retrieveDone ? "border-stone-900 bg-stone-900 text-white" : "border-border bg-white text-stone-800"
          }`}
        >
          {plan.retrieveDone ? "Retrieve done" : "Mark retrieve done"}
        </button>
      </section>

      <section className="flex w-full flex-col gap-3 rounded-lg border border-border bg-card p-4">
        <h2 className="text-lg font-semibold text-stone-900">4. Interleave · 25 min</h2>
        <p className="text-sm leading-6 text-stone-600">
          A random mixed problem from patterns you have already seen. The pattern stays hidden until you reveal it.
        </p>
        <StepTimer minutes={25} label="Interleave" />
        {interleave ? (
          <>
            <a href={interleave.url} target="_blank" rel="noreferrer" className="text-base font-medium text-stone-900 underline-offset-2 hover:underline">
              {interleave.title}
            </a>
            {plan.interleaveRevealed ? (
              <p className="text-sm text-stone-700">Pattern: {MASTERY_PATTERN_BY_ID[interleave.patternId]?.title}</p>
            ) : (
              <Button type="button" variant="secondary" className="min-h-11 self-start" onClick={() => update({ interleaveRevealed: true })}>
                Reveal pattern
              </Button>
            )}
          </>
        ) : seenPatternIds(state).length === 0 ? (
          <p className="text-sm leading-6 text-stone-600">Grade a flashcard or mark a problem so at least one pattern counts as seen.</p>
        ) : (
          <p className="text-sm leading-6 text-stone-600">Pick a mixed problem from the patterns you have already seen.</p>
        )}
        <Button type="button" variant="secondary" className="min-h-11 self-start" onClick={startInterleave}>
          {interleave ? "Pick another mixed problem" : "Pick a mixed problem"}
        </Button>
      </section>

      <section className="flex w-full flex-col gap-3 rounded-lg border border-border bg-card p-4">
        <h2 className="text-lg font-semibold text-stone-900">5. Log mistakes</h2>
        <p className="text-sm leading-6 text-stone-600">Write the miss while it is still fresh: problem, type, and a one-line fix.</p>
        <a href="/leetcode/mistakes" className="inline-flex min-h-11 items-center text-sm font-medium text-stone-900 underline">
          Open mistake log
        </a>
        <button
          type="button"
          onClick={() => update({ loggedMistakes: !plan.loggedMistakes })}
          className={`min-h-11 self-start rounded-lg border px-3 text-sm ${
            plan.loggedMistakes ? "border-stone-900 bg-stone-900 text-white" : "border-border bg-white text-stone-800"
          }`}
        >
          {plan.loggedMistakes ? "Mistakes logged" : "Mark mistakes logged"}
        </button>
      </section>
    </MasteryShell>
  );
}
