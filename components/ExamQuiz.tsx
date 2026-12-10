"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CardDiagram, hasCardDiagram } from "@/components/CardDiagram";
import { ProtocolText } from "@/components/ProtocolText";
import { Button } from "@/components/ui/button-clean";
import { TextArea } from "@/components/ui/text-area-clean";
import { EXAM_KEYS } from "@/lib/exam-keys";
import { getDeck } from "@/lib/decks";
import type { Question } from "@/lib/types";

type Mark = "got" | "missed";

type Save = {
  ids: string[];
  index: number;
  marks: Record<string, Mark>;
  drafts: Record<string, string>;
  picks: Record<string, number[]>;
  shuffled?: boolean;
  phase: "quiz" | "score";
};

function storageKey(deckSlug: string) {
  return `homerl-exam-v1:${deckSlug}`;
}

function readSave(deckSlug: string): Save | null {
  try {
    const raw = localStorage.getItem(storageKey(deckSlug));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Save;
    if (!parsed || !Array.isArray(parsed.ids) || typeof parsed.marks !== "object") return null;
    if (!parsed.drafts || typeof parsed.drafts !== "object") parsed.drafts = {};
    if (!parsed.picks || typeof parsed.picks !== "object") parsed.picks = {};
    return parsed;
  } catch {
    return null;
  }
}

function shuffleCopy(ids: string[]) {
  const next = [...ids];
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const swap = next[i];
    next[i] = next[j] as string;
    next[j] = swap as string;
  }
  return next;
}

function writeSave(deckSlug: string, save: Save | null) {
  if (!save) localStorage.removeItem(storageKey(deckSlug));
  else localStorage.setItem(storageKey(deckSlug), JSON.stringify(save));
}

function correctSet(question: Question): number[] {
  if (question.correctIndices && question.correctIndices.length > 0) return question.correctIndices;
  if (typeof question.correctIndex === "number") return [question.correctIndex];
  return [];
}

function isChoice(question: Question): boolean {
  return Array.isArray(question.choices) && question.choices.length >= 2 && correctSet(question).length > 0;
}

function isSelectAll(question: Question): boolean {
  return (question.correctIndices?.length ?? 0) > 1;
}

export function ExamQuiz({
  deckSlug,
  title,
  allowShuffle = false,
}: {
  deckSlug: string;
  title: string;
  allowShuffle?: boolean;
}) {
  const deck = getDeck(deckSlug);
  const questions = deck?.questions ?? [];
  const byId = new Map(questions.map((question) => [question.id, question]));
  const keys = EXAM_KEYS[deckSlug] ?? {};
  const [save, setSave] = useState<Save | null>(null);
  const [ready, setReady] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [more, setMore] = useState(false);
  const [pending, setPending] = useState<number[]>([]);
  const [shuffleOn, setShuffleOn] = useState(false);

  useEffect(() => {
    const loaded = readSave(deckSlug);
    setSave(loaded);
    setShuffleOn(Boolean(loaded?.shuffled));
    setReady(true);
  }, [deckSlug]);

  useEffect(() => {
    if (!ready) return;
    writeSave(deckSlug, save);
  }, [deckSlug, ready, save]);

  if (!deck) {
    return (
      <p className="text-sm text-stone-600">
        Unknown exam. <Link href="/cs166">Back to CS 166</Link>
      </p>
    );
  }

  function start(ids: string[], keepDrafts: boolean, shuffle = shuffleOn) {
    setRevealed(false);
    setMore(false);
    const order = shuffle ? shuffleCopy(ids) : [...ids];
    setSave({
      ids: order,
      index: 0,
      marks: {},
      drafts: keepDrafts ? (save?.drafts ?? {}) : {},
      picks: {},
      shuffled: shuffle,
      phase: order.length ? "quiz" : "score",
    });
  }

  function restart() {
    start(questions.map((question) => question.id), false);
  }

  function flipShuffle() {
    const next = !shuffleOn;
    setShuffleOn(next);
    if (!save) return;
    const source = questions.map((question) => question.id);
    setRevealed(false);
    setMore(false);
    setSave({
      ...save,
      shuffled: next,
      ids: next ? shuffleCopy(source) : source,
      index: 0,
      phase: source.length ? "quiz" : "score",
    });
  }

  const current = save && save.phase === "quiz" ? byId.get(save.ids[save.index] ?? "") : undefined;

  useEffect(() => {
    setMore(false);
    setPending([]);
    if (!current || !save) return;
    if (isChoice(current) && save.marks[current.id]) setRevealed(true);
    else setRevealed(false);
  }, [current?.id]);

  function mark(value: Mark) {
    if (!save || !current) return;
    const marks = { ...save.marks, [current.id]: value };
    const next = save.index + 1;
    setRevealed(false);
    setMore(false);
    if (next >= save.ids.length) setSave({ ...save, marks, phase: "score" });
    else setSave({ ...save, marks, index: next });
  }

  function advance() {
    if (!save) return;
    const next = save.index + 1;
    setMore(false);
    if (next >= save.ids.length) setSave({ ...save, phase: "score" });
    else setSave({ ...save, index: next });
  }

  function pickOne(index: number) {
    if (!save || !current || revealed || !isChoice(current) || isSelectAll(current)) return;
    const right = correctSet(current);
    const value: Mark = right.length === 1 && right[0] === index ? "got" : "missed";
    setSave({
      ...save,
      picks: { ...(save.picks ?? {}), [current.id]: [index] },
      marks: { ...save.marks, [current.id]: value },
    });
    setRevealed(true);
  }

  function togglePending(index: number) {
    if (revealed) return;
    setPending((prev) => (prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]));
  }

  function checkMany() {
    if (!save || !current || revealed || !isSelectAll(current)) return;
    const right = correctSet(current);
    const chosen = [...pending].sort((a, b) => a - b);
    const wanted = [...right].sort((a, b) => a - b);
    const value: Mark =
      chosen.length === wanted.length && chosen.every((item, i) => item === wanted[i]) ? "got" : "missed";
    setSave({
      ...save,
      picks: { ...(save.picks ?? {}), [current.id]: chosen },
      marks: { ...save.marks, [current.id]: value },
    });
    setRevealed(true);
  }

  if (!ready || !save) {
    return (
      <div className="mx-auto flex w-full max-w-lg flex-col gap-4">
        <Link href="/cs166" className="inline-flex min-h-11 items-center font-mono text-xs text-stone-500">
          ← CS 166
        </Link>
        <p className="font-mono text-xs tracking-wide text-stone-500 uppercase">Exam</p>
        <h1 className="text-2xl font-semibold text-stone-900">{title}</h1>
        <p className="text-sm leading-6 text-stone-600">
          {questions.length} questions{allowShuffle && !shuffleOn ? ", grouped by source" : ""}. Multiple choice is a tap. Free response: type, then reveal.
        </p>
        {allowShuffle ? (
          <button
            type="button"
            className="min-h-12 w-full rounded-lg border border-stone-300 bg-white px-3 text-base text-stone-900"
            onClick={() => setShuffleOn((on) => !on)}
          >
            Shuffle: {shuffleOn ? "on" : "off"}
          </button>
        ) : null}
        <Button type="button" className="min-h-12 w-full" disabled={!ready} onClick={restart}>
          Start
        </Button>
      </div>
    );
  }

  if (save.phase === "score") {
    const asked = save.ids.length;
    const got = save.ids.filter((id) => save.marks[id] === "got").length;
    const missed = save.ids.filter((id) => save.marks[id] === "missed");
    return (
      <div className="mx-auto flex w-full max-w-lg flex-col gap-4 pb-8">
        <Link href="/cs166" className="inline-flex min-h-11 items-center font-mono text-xs text-stone-500">
          ← CS 166
        </Link>
        <p className="font-mono text-xs tracking-wide text-stone-500 uppercase">Score</p>
        <h1 className="text-2xl font-semibold text-stone-900">{title}</h1>
        <p className="text-4xl font-semibold tabular-nums text-stone-900">
          {got}/{asked}
        </p>
        <p className="text-sm leading-6 text-stone-600">
          {got} got it, {missed.length} missed.
        </p>
        {missed.length > 0 ? (
          <Button type="button" className="min-h-12 w-full" onClick={() => start(missed, true)}>
            Retry missed ({missed.length})
          </Button>
        ) : null}
        <Button type="button" variant="secondary" className="min-h-12 w-full" onClick={restart}>
          Restart
        </Button>
      </div>
    );
  }

  if (!current) {
    return (
      <div className="flex flex-col gap-3">
        <p className="text-sm text-stone-600">That question is gone from this deck.</p>
        <Button type="button" onClick={restart}>
          Restart
        </Button>
      </div>
    );
  }

  const exam = keys[current.id];
  const prompt = exam?.prompt ?? current.prompt;
  const keyText = exam?.key ?? current.answer;
  const choice = isChoice(current);
  const selectAll = choice && isSelectAll(current);
  const picked = save.picks?.[current.id] ?? [];
  const right = correctSet(current);

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-4 pb-28">
      <div className="flex items-center justify-between gap-3">
        <Link href="/cs166" className="inline-flex min-h-11 items-center font-mono text-xs text-stone-500">
          ← CS 166
        </Link>
        <button type="button" className="min-h-11 font-mono text-xs text-stone-500" onClick={restart}>
          {save.index + 1} / {save.ids.length} · Restart
        </button>
      </div>
      {allowShuffle ? (
        <button
          type="button"
          className="min-h-11 self-start rounded-lg border border-stone-300 bg-white px-3 text-sm text-stone-900"
          onClick={flipShuffle}
        >
          Shuffle: {shuffleOn ? "on" : "off"}
        </button>
      ) : null}
      {current.examTag ? <p className="font-mono text-xs text-stone-500">{current.examTag}</p> : null}
      <h1 className="text-lg leading-7 font-medium whitespace-pre-wrap text-stone-900">
        <ProtocolText text={prompt} />
      </h1>
      {choice && current.choices ? (
        <div className="flex w-full flex-col gap-2" role={selectAll ? "group" : "radiogroup"} aria-label="Answer choices">
          {current.choices.map((option, index) => {
            const letter = String.fromCharCode(65 + index);
            const on = selectAll ? (revealed ? picked.includes(index) : pending.includes(index)) : picked.includes(index);
            const isRight = right.includes(index);
            let tone = "border-stone-300 bg-white text-stone-900 active:bg-stone-50";
            if (revealed && isRight) tone = "border-emerald-600 bg-emerald-50 text-stone-900";
            else if (revealed && on && !isRight) tone = "border-red-600 bg-red-50 text-stone-900";
            else if (!revealed && on) tone = "border-stone-900 bg-stone-50 text-stone-900";
            else if (revealed) tone = "border-stone-200 bg-white text-stone-500";
            return (
              <button
                key={`${current.id}-${index}`}
                type="button"
                aria-pressed={selectAll ? on : undefined}
                onClick={() => (selectAll ? togglePending(index) : pickOne(index))}
                className={`flex min-h-14 w-full items-start gap-3 rounded-lg border px-3 py-3 text-left text-base leading-6 ${tone}`}
              >
                <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-md border border-current/20 font-mono text-sm font-semibold">
                  {letter}
                </span>
                <span className="min-w-0 flex-1">
                  <ProtocolText text={option} />
                </span>
              </button>
            );
          })}
        </div>
      ) : null}
      {current.promptImage ? (
        <img
          src={current.promptImage}
          alt={current.promptImageAlt ?? "Diagram for this question"}
          className="h-auto w-full rounded-md border border-stone-200 bg-white"
        />
      ) : null}
      {hasCardDiagram(current.diagram) ? <CardDiagram diagram={current.diagram} /> : null}

      {choice ? null : (
      <TextArea
        label="Your answer"
        hint="Not graded."
        value={save.drafts[current.id] ?? ""}
        minRows={4}
        maxRows={12}
        readOnly={revealed}
        className={revealed ? "hidden" : undefined}
        autoComplete="off"
        enterKeyHint="done"
        style={{ fontSize: "16px", lineHeight: "24px", scrollMarginBottom: "7rem" }}
        onChange={(event) => {
          const text = event.target.value;
          setSave((prev) =>
            prev ? { ...prev, drafts: { ...(prev.drafts ?? {}), [current.id]: text } } : prev,
          );
        }}
      />
      )}

      {revealed ? (
        <div className="flex flex-col gap-3 rounded-lg border border-stone-200 bg-white p-4">
          {choice ? null : (
            <>
              <h2 className="text-sm font-semibold text-stone-900">You wrote</h2>
              <p className="text-base leading-7 whitespace-pre-wrap text-stone-800">
                {(save.drafts[current.id] ?? "").trim() ? save.drafts[current.id] : "Nothing yet."}
              </p>
            </>
          )}
          <h2 className={`text-sm font-semibold text-stone-900 ${choice ? "" : "border-t border-stone-200 pt-3"}`}>Answer</h2>
          <p className="text-base leading-7 whitespace-pre-wrap text-stone-900">
            <ProtocolText text={keyText} />
          </p>
          {hasCardDiagram(current.answerDiagram) ? <CardDiagram diagram={current.answerDiagram} /> : null}
          <button
            type="button"
            className="min-h-11 self-start text-sm font-medium text-stone-600 underline"
            onClick={() => setMore((open) => !open)}
          >
            {more ? "Hide the long explanation" : "More"}
          </button>
          {more ? (
            <div className="border-t border-stone-200 pt-3 text-sm leading-6 whitespace-pre-wrap text-stone-700">
              <ProtocolText text={current.answer} />
              {current.pattern ? (
                <p className="mt-3 text-stone-500">
                  <ProtocolText text={current.pattern} />
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}

      {choice && !selectAll && !revealed ? null : (
      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-stone-200 bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-lg gap-2 pr-28 sm:pr-0">
          {choice && selectAll && !revealed ? (
            <Button type="button" className="min-h-12 w-full" onClick={checkMany}>
              Check
            </Button>
          ) : choice && !revealed ? null : revealed && choice ? (
            <Button type="button" className="min-h-12 w-full" onClick={advance}>
              {save.index + 1 >= save.ids.length ? "See score" : "Next"}
            </Button>
          ) : revealed ? (
            <>
              <Button type="button" variant="secondary" className="min-h-12 flex-1" onClick={() => mark("missed")}>
                Missed it
              </Button>
              <Button type="button" className="min-h-12 flex-1" onClick={() => mark("got")}>
                Got it
              </Button>
            </>
          ) : (
            <Button type="button" className="min-h-12 w-full" onClick={() => setRevealed(true)}>
              Reveal answer
            </Button>
          )}
        </div>
      </div>
      )}
    </div>
  );
}
