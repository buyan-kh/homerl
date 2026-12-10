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
    return parsed;
  } catch {
    return null;
  }
}

function writeSave(deckSlug: string, save: Save | null) {
  if (!save) localStorage.removeItem(storageKey(deckSlug));
  else localStorage.setItem(storageKey(deckSlug), JSON.stringify(save));
}

export function ExamQuiz({ deckSlug, title }: { deckSlug: string; title: string }) {
  const deck = getDeck(deckSlug);
  const questions = deck?.questions ?? [];
  const byId = new Map(questions.map((question) => [question.id, question]));
  const keys = EXAM_KEYS[deckSlug] ?? {};
  const [save, setSave] = useState<Save | null>(null);
  const [ready, setReady] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [more, setMore] = useState(false);

  useEffect(() => {
    setSave(readSave(deckSlug));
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

  function start(ids: string[], keepDrafts: boolean) {
    setRevealed(false);
    setMore(false);
    setSave({
      ids,
      index: 0,
      marks: {},
      drafts: keepDrafts ? (save?.drafts ?? {}) : {},
      phase: ids.length ? "quiz" : "score",
    });
  }

  function restart() {
    start(questions.map((question) => question.id), false);
  }

  const current = save && save.phase === "quiz" ? byId.get(save.ids[save.index] ?? "") : undefined;

  function mark(value: Mark) {
    if (!save || !current) return;
    const marks = { ...save.marks, [current.id]: value };
    const next = save.index + 1;
    setRevealed(false);
    setMore(false);
    if (next >= save.ids.length) setSave({ ...save, marks, phase: "score" });
    else setSave({ ...save, marks, index: next });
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
          {questions.length} questions, in exam order. Reveal the key, then mark it.
        </p>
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
      <h1 className="text-lg leading-7 font-medium whitespace-pre-wrap text-stone-900">
        <ProtocolText text={prompt} />
      </h1>
      {current.choices && current.choices.length > 0 ? (
        <ol className="flex list-none flex-col gap-2 p-0">
          {current.choices.map((choice, index) => {
            const correct = revealed && index === current.correctIndex;
            return (
              <li
                key={choice}
                className={`rounded-lg border px-3 py-3 text-sm leading-6 ${
                  correct ? "border-emerald-600 bg-emerald-50" : "border-stone-200 bg-white"
                }`}
              >
                <span className="mr-2 font-mono text-xs text-stone-500">{String.fromCharCode(65 + index)}.</span>
                <ProtocolText text={choice} />
              </li>
            );
          })}
        </ol>
      ) : null}
      {current.promptImage ? (
        <img
          src={current.promptImage}
          alt={current.promptImageAlt ?? "Diagram for this question"}
          className="h-auto w-full rounded-md border border-stone-200 bg-white"
        />
      ) : null}
      {hasCardDiagram(current.diagram) ? <CardDiagram diagram={current.diagram} /> : null}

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

      {revealed ? (
        <div className="flex flex-col gap-3 rounded-lg border border-stone-200 bg-white p-4">
          <h2 className="text-sm font-semibold text-stone-900">You wrote</h2>
          <p className="text-base leading-7 whitespace-pre-wrap text-stone-800">
            {(save.drafts[current.id] ?? "").trim() ? save.drafts[current.id] : "Nothing yet."}
          </p>
          <h2 className="border-t border-stone-200 pt-3 text-sm font-semibold text-stone-900">Answer</h2>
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

      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-stone-200 bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-lg gap-2 pr-28 sm:pr-0">
          {revealed ? (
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
    </div>
  );
}
