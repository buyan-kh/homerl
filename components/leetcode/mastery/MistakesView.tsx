"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button-clean";
import { TextField } from "@/components/ui/text-field-clean";
import { MasteryShell } from "@/components/leetcode/mastery/MasteryShell";
import { useMastery } from "@/components/leetcode/mastery/useMastery";
import { MASTERY_PROBLEMS, MASTERY_PROBLEM_BY_ID } from "@/data/leetcode/mastery-problems";
import { addMistake, MISTAKE_TYPES, mistakeCounts, type MistakeType } from "@/lib/leetcode-mastery";

export function MistakesView() {
  const state = useMastery();
  const counts = mistakeCounts(state);
  const [query, setQuery] = useState("");
  const [problemId, setProblemId] = useState<string | null>(null);
  const [type, setType] = useState<MistakeType>("wrong-pattern");
  const [note, setNote] = useState("");

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q ? MASTERY_PROBLEMS.filter((problem) => problem.title.toLowerCase().includes(q)) : MASTERY_PROBLEMS;
    return list.slice(0, 8);
  }, [query]);

  const weakest = MISTAKE_TYPES.reduce((best, item) => (counts[item.id] > counts[best.id] ? item : best), MISTAKE_TYPES[0]!);
  const selected = problemId ? MASTERY_PROBLEM_BY_ID[problemId] : null;

  function submit() {
    if (!problemId || !note.trim()) return;
    addMistake(problemId, type, note);
    setNote("");
  }

  return (
    <MasteryShell
      title="Mistake log"
      description="Record the problem, the mistake type, and a one-line fix. Counts by type show the weakest area."
    >
      <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-3">
        {MISTAKE_TYPES.map((item) => (
          <div key={item.id} className="rounded-lg border border-border bg-card p-3">
            <p className="text-sm text-stone-600">{item.label}</p>
            <p className="text-2xl font-semibold tabular-nums text-stone-900">{counts[item.id]}</p>
          </div>
        ))}
      </div>
      {state.mistakes.length > 0 ? (
        <p className="text-sm leading-6 text-stone-700">
          Weakest area so far: {weakest.label.toLowerCase()} ({counts[weakest.id]}).
        </p>
      ) : (
        <p className="text-sm leading-6 text-stone-600">No mistakes logged yet.</p>
      )}

      <section className="flex w-full flex-col gap-3 rounded-lg border border-border bg-card p-4">
        <h2 className="text-lg font-semibold text-stone-900">Log an attempt</h2>
        <TextField
          label="Find a problem"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Two Sum"
        />
        <div className="flex flex-col gap-2">
          {matches.map((problem) => {
            const on = problem.id === problemId;
            return (
              <button
                key={problem.id}
                type="button"
                onClick={() => setProblemId(problem.id)}
                className={`min-h-11 rounded-lg border px-3 text-left text-sm ${
                  on ? "border-stone-900 bg-stone-900 text-white" : "border-border bg-white text-stone-800"
                }`}
              >
                {problem.title}
              </button>
            );
          })}
        </div>
        {selected ? <p className="text-sm text-stone-700">Selected: {selected.title}</p> : null}
        <div className="flex flex-wrap gap-2">
          {MISTAKE_TYPES.map((item) => {
            const on = type === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setType(item.id)}
                className={`min-h-11 rounded-lg border px-3 text-sm ${
                  on ? "border-stone-900 bg-stone-900 text-white" : "border-border bg-white text-stone-800"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <TextField
          label="One-line fix"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Check the empty input before the loop."
        />
        <Button type="button" className="min-h-12 w-full" disabled={!problemId || !note.trim()} onClick={submit}>
          Save mistake
        </Button>
      </section>

      {state.mistakes.length > 0 ? (
        <ul className="flex w-full flex-col gap-2">
          {state.mistakes.map((entry) => {
            const problem = MASTERY_PROBLEM_BY_ID[entry.problemId];
            const label = MISTAKE_TYPES.find((item) => item.id === entry.type)?.label ?? entry.type;
            return (
              <li key={entry.id} className="rounded-lg border border-border bg-card p-3">
                <p className="text-sm font-medium text-stone-900">{problem?.title ?? entry.problemId}</p>
                <p className="font-mono text-xs text-stone-500">{label}</p>
                <p className="mt-1 text-sm leading-6 text-stone-700">{entry.note}</p>
              </li>
            );
          })}
        </ul>
      ) : null}
    </MasteryShell>
  );
}
