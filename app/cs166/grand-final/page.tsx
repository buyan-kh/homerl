import { ExamQuiz } from "@/components/ExamQuiz";

export default function GrandFinalPage() {
  return (
    <main className="flex flex-1 flex-col px-4 py-6 sm:px-8">
      <ExamQuiz deckSlug="cs166/grand-final" title="GRAND_FINAL" allowShuffle />
    </main>
  );
}
