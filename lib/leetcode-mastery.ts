"use client";

import { MASTERY_PATTERNS } from "@/data/leetcode/mastery-patterns";
import { MASTERY_PROBLEMS, type MasteryProblem } from "@/data/leetcode/mastery-problems";

const KEY = "homerl-leetcode-mastery-v1";
const EVENT = "homerl-leetcode-mastery";

export const REVIEW_INTERVALS = [1, 3, 7, 21, 60] as const;

export type ProblemStatus = "unseen" | "solved" | "solved-with-help" | "failed";

export type MistakeType = "wrong-pattern" | "off-by-one" | "edge-case" | "complexity" | "syntax" | "other";

export const MISTAKE_TYPES: { id: MistakeType; label: string }[] = [
  { id: "wrong-pattern", label: "Wrong pattern" },
  { id: "off-by-one", label: "Off-by-one" },
  { id: "edge-case", label: "Edge case" },
  { id: "complexity", label: "Complexity" },
  { id: "syntax", label: "Syntax" },
  { id: "other", label: "Other" },
];

export type ReviewItem = {
  key: string;
  kind: "problem" | "flashcard";
  id: string;
  intervalIndex: number;
  due: string;
};

export type MistakeEntry = {
  id: string;
  problemId: string;
  type: MistakeType;
  note: string;
  at: string;
};

export type DailyPlan = {
  date: string;
  patternId: string | null;
  encodeProblemId: string | null;
  encodeDrew: boolean;
  encodeWhy: string;
  retrieveDone: boolean;
  interleaveProblemId: string | null;
  interleaveGuess: string | null;
  interleaveRevealed: boolean;
  loggedMistakes: boolean;
};

export type MasteryState = {
  flashcards: Record<string, { got: number; missed: number; last: "got" | "missed" | null }>;
  problems: Record<string, ProblemStatus>;
  unlocked: Record<string, true>;
  reviews: Record<string, ReviewItem>;
  mistakes: MistakeEntry[];
  daily: DailyPlan | null;
};

const EMPTY: MasteryState = {
  flashcards: {},
  problems: {},
  unlocked: {},
  reviews: {},
  mistakes: [],
  daily: null,
};

let cache: { raw: string | null; value: MasteryState } | null = null;

export function todayKey(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDays(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const next = new Date(y, (m ?? 1) - 1, d ?? 1);
  next.setDate(next.getDate() + days);
  return todayKey(next);
}

export function reviewKey(kind: ReviewItem["kind"], id: string) {
  return `${kind}:${id}`;
}

export function getServerMastery(): MasteryState {
  return EMPTY;
}

function normalize(parsed: Partial<MasteryState> | null): MasteryState {
  if (!parsed) return EMPTY;
  return {
    flashcards: parsed.flashcards ?? {},
    problems: parsed.problems ?? {},
    unlocked: parsed.unlocked ?? {},
    reviews: parsed.reviews ?? {},
    mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
    daily: parsed.daily ?? null,
  };
}

export function loadMastery(): MasteryState {
  if (typeof window === "undefined") return EMPTY;
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return EMPTY;
  }
  if (cache && cache.raw === raw) return cache.value;
  let value = EMPTY;
  if (raw) {
    try {
      value = normalize(JSON.parse(raw) as Partial<MasteryState>);
    } catch {
      value = EMPTY;
    }
  }
  cache = { raw, value };
  return value;
}

function save(next: MasteryState) {
  const raw = JSON.stringify(next);
  localStorage.setItem(KEY, raw);
  cache = { raw, value: next };
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeMastery(cb: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) cb();
  };
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", onStorage);
  };
}

function withUnlock(state: MasteryState, patternId: string): MasteryState {
  if (state.unlocked[patternId]) return state;
  return { ...state, unlocked: { ...state.unlocked, [patternId]: true } };
}

function schedule(state: MasteryState, kind: ReviewItem["kind"], id: string, intervalIndex = 0): MasteryState {
  const key = reviewKey(kind, id);
  const days = REVIEW_INTERVALS[Math.min(intervalIndex, REVIEW_INTERVALS.length - 1)] ?? 1;
  const item: ReviewItem = {
    key,
    kind,
    id,
    intervalIndex,
    due: addDays(todayKey(), days),
  };
  return { ...state, reviews: { ...state.reviews, [key]: item } };
}

export function gradeFlashcard(patternId: string, grade: "got" | "missed") {
  const cur = loadMastery();
  const prev = cur.flashcards[patternId] ?? { got: 0, missed: 0, last: null };
  let next: MasteryState = {
    ...cur,
    flashcards: {
      ...cur.flashcards,
      [patternId]: {
        got: prev.got + (grade === "got" ? 1 : 0),
        missed: prev.missed + (grade === "missed" ? 1 : 0),
        last: grade,
      },
    },
  };
  next = withUnlock(next, patternId);
  const existing = next.reviews[reviewKey("flashcard", patternId)];
  if (grade === "missed") {
    next = schedule(next, "flashcard", patternId, 0);
  } else if (existing) {
    next = passReview(next, existing.key);
  }
  save(next);
}

export function setProblemStatus(problemId: string, status: ProblemStatus) {
  const problem = MASTERY_PROBLEMS.find((item) => item.id === problemId);
  if (!problem) return;
  const cur = loadMastery();
  let next: MasteryState = {
    ...cur,
    problems: { ...cur.problems, [problemId]: status },
  };
  next = withUnlock(next, problem.patternId);
  if (status === "solved-with-help" || status === "failed") {
    next = schedule(next, "problem", problemId, 0);
  } else if (status === "solved") {
    const existing = next.reviews[reviewKey("problem", problemId)];
    if (existing && existing.due <= todayKey()) {
      next = passReview(next, existing.key);
    }
  }
  save(next);
}

function passReview(state: MasteryState, key: string): MasteryState {
  const item = state.reviews[key];
  if (!item) return state;
  const nextIndex = item.intervalIndex + 1;
  if (nextIndex >= REVIEW_INTERVALS.length) {
    const reviews = { ...state.reviews };
    delete reviews[key];
    return { ...state, reviews };
  }
  return schedule(state, item.kind, item.id, nextIndex);
}

export function markReview(key: string, result: "pass" | "fail") {
  const cur = loadMastery();
  const item = cur.reviews[key];
  if (!item) return;
  let next = result === "pass" ? passReview(cur, key) : schedule(cur, item.kind, item.id, 0);
  if (item.kind === "flashcard") {
    const prev = next.flashcards[item.id] ?? { got: 0, missed: 0, last: null };
    next = {
      ...next,
      flashcards: {
        ...next.flashcards,
        [item.id]: {
          got: prev.got + (result === "pass" ? 1 : 0),
          missed: prev.missed + (result === "fail" ? 1 : 0),
          last: result === "pass" ? "got" : "missed",
        },
      },
    };
  } else if (result === "fail") {
    next = { ...next, problems: { ...next.problems, [item.id]: "failed" } };
  } else {
    next = { ...next, problems: { ...next.problems, [item.id]: "solved" } };
  }
  save(next);
}

export function dueReviews(state: MasteryState, today: string): ReviewItem[] {
  if (!today) return [];
  return Object.values(state.reviews)
    .filter((item) => item.due <= today)
    .sort((a, b) => a.due.localeCompare(b.due) || a.key.localeCompare(b.key));
}

export function addMistake(problemId: string, type: MistakeType, note: string) {
  const cur = loadMastery();
  const entry: MistakeEntry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    problemId,
    type,
    note: note.trim(),
    at: new Date().toISOString(),
  };
  save({ ...cur, mistakes: [entry, ...cur.mistakes] });
}

export function mistakeCounts(state: MasteryState): Record<MistakeType, number> {
  const counts = {
    "wrong-pattern": 0,
    "off-by-one": 0,
    "edge-case": 0,
    complexity: 0,
    syntax: 0,
    other: 0,
  } satisfies Record<MistakeType, number>;
  for (const entry of state.mistakes) counts[entry.type] += 1;
  return counts;
}

export function unlockedPatternIds(state: MasteryState): string[] {
  const ids = new Set(Object.keys(state.unlocked));
  for (const pattern of MASTERY_PATTERNS) {
    if (state.flashcards[pattern.id]) ids.add(pattern.id);
  }
  for (const problem of MASTERY_PROBLEMS) {
    const status = state.problems[problem.id];
    if (status && status !== "unseen") ids.add(problem.patternId);
  }
  return MASTERY_PATTERNS.map((pattern) => pattern.id).filter((id) => ids.has(id));
}

export function seenPatternIds(state: MasteryState): string[] {
  return unlockedPatternIds(state);
}

function emptyDaily(date: string): DailyPlan {
  return {
    date,
    patternId: null,
    encodeProblemId: null,
    encodeDrew: false,
    encodeWhy: "",
    retrieveDone: false,
    interleaveProblemId: null,
    interleaveGuess: null,
    interleaveRevealed: false,
    loggedMistakes: false,
  };
}

export function loadTodayPlan(state: MasteryState, today: string): DailyPlan {
  if (today && state.daily && state.daily.date === today) return state.daily;
  return emptyDaily(today);
}

export function saveDailyPlan(plan: DailyPlan) {
  const cur = loadMastery();
  let next: MasteryState = { ...cur, daily: plan };
  if (plan.patternId) next = withUnlock(next, plan.patternId);
  save(next);
}

export function pickEncodeProblem(state: MasteryState, patternId: string | null): MasteryProblem | null {
  const pool = MASTERY_PROBLEMS.filter((problem) => {
    const status = state.problems[problem.id] ?? "unseen";
    if (status !== "unseen") return false;
    if (patternId) return problem.patternId === patternId;
    return true;
  });
  return pool[0] ?? null;
}

export function pickInterleaveProblem(state: MasteryState, avoidId?: string | null): MasteryProblem | null {
  const seen = new Set(seenPatternIds(state));
  const pool = MASTERY_PROBLEMS.filter((problem) => seen.has(problem.patternId) && problem.id !== avoidId);
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)] ?? null;
}

export function pickMixedProblem(state: MasteryState, avoidId?: string | null): MasteryProblem | null {
  const unlocked = new Set(unlockedPatternIds(state));
  const source = unlocked.size > 0 ? unlocked : new Set(MASTERY_PATTERNS.slice(0, 1).map((p) => p.id));
  const pool = MASTERY_PROBLEMS.filter((problem) => source.has(problem.patternId) && problem.id !== avoidId);
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)] ?? null;
}

export function patternChoices(correctId: string, count = 6): string[] {
  const others = MASTERY_PATTERNS.map((pattern) => pattern.id).filter((id) => id !== correctId);
  for (let i = others.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const swap = others[i] as string;
    others[i] = others[j] as string;
    others[j] = swap;
  }
  const picked = [correctId, ...others.slice(0, Math.max(0, count - 1))];
  for (let i = picked.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const swap = picked[i] as string;
    picked[i] = picked[j] as string;
    picked[j] = swap;
  }
  return picked;
}

export function clearMasteryProgress() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
  cache = null;
  window.dispatchEvent(new Event(EVENT));
}

export function masteryStats(state: MasteryState, today: string) {
  const solved = MASTERY_PROBLEMS.filter((problem) => {
    const status = state.problems[problem.id];
    return status === "solved" || status === "solved-with-help";
  }).length;
  const cards = MASTERY_PATTERNS.filter((pattern) => (state.flashcards[pattern.id]?.got ?? 0) > 0).length;
  return {
    solved,
    totalProblems: MASTERY_PROBLEMS.length,
    cards,
    totalCards: MASTERY_PATTERNS.length,
    due: dueReviews(state, today).length,
    mistakes: state.mistakes.length,
  };
}
