"use client";

import { MasteryShell } from "@/components/leetcode/mastery/MasteryShell";
import { useMastery } from "@/components/leetcode/mastery/useMastery";
import { MASTERY_PATTERNS } from "@/data/leetcode/mastery-patterns";
import { MASTERY_PROBLEMS } from "@/data/leetcode/mastery-problems";
import { setProblemStatus, type ProblemStatus } from "@/lib/leetcode-mastery";

const STATUSES: { id: ProblemStatus; label: string }[] = [
  { id: "solved", label: "Solved" },
  { id: "solved-with-help", label: "With help" },
  { id: "failed", label: "Failed" },
];

function difficultyClass(difficulty: string) {
  if (difficulty === "Easy") return "text-emerald-700";
  if (difficulty === "Hard") return "text-red-700";
  return "text-amber-700";
}

export function ProblemsView() {
  const state = useMastery();
  const clean = MASTERY_PROBLEMS.filter((problem) => state.problems[problem.id] === "solved").length;
  const helped = MASTERY_PROBLEMS.filter((problem) => state.problems[problem.id] === "solved-with-help").length;
  const failed = MASTERY_PROBLEMS.filter((problem) => state.problems[problem.id] === "failed").length;

  return (
    <MasteryShell
      title="Problem list"
      description="NeetCode 150 problems grouped by pattern. Open the LeetCode link, then mark solved, solved with help, or failed. Help and fails go into spaced review."
    >
      <p className="font-mono text-xs text-stone-500">
        {clean} solved · {helped} with help · {failed} failed · {MASTERY_PROBLEMS.length} total
      </p>
      {MASTERY_PATTERNS.map((pattern) => {
        const problems = MASTERY_PROBLEMS.filter((problem) => problem.patternId === pattern.id);
        return (
          <section key={pattern.id} className="flex w-full flex-col gap-2">
            <h2 className="text-lg font-semibold text-stone-900">{pattern.title}</h2>
            <ul className="flex w-full flex-col gap-2">
              {problems.map((problem) => {
                const status = state.problems[problem.id] ?? "unseen";
                return (
                  <li key={problem.id} className="flex w-full flex-col gap-2 rounded-lg border border-border bg-card p-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <a
                        href={problem.url}
                        target="_blank"
                        rel="noreferrer"
                        className="min-h-11 text-base font-medium text-stone-900 underline-offset-2 hover:underline"
                      >
                        {problem.title}
                      </a>
                      <span className={`font-mono text-xs ${difficultyClass(problem.difficulty)}`}>{problem.difficulty}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {STATUSES.map((item) => {
                        const on = status === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setProblemStatus(problem.id, item.id)}
                            className={`min-h-11 rounded-lg border px-3 text-sm ${
                              on ? "border-stone-900 bg-stone-900 text-white" : "border-border bg-white text-stone-800"
                            }`}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </MasteryShell>
  );
}
