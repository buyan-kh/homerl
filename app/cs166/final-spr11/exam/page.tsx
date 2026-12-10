import { ExamQuiz } from "@/components/ExamQuiz";

export default function Spring2011ExamPage() {
  return (
    <main className="flex flex-1 flex-col px-4 py-6 sm:px-8">
      <ExamQuiz deckSlug="cs166/final-spr11" title="Spring 2011 Final" />
    </main>
  );
}
