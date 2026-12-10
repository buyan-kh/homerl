import { ExamQuiz } from "@/components/ExamQuiz";

export default function Midterm1ExamPage() {
  return (
    <main className="flex flex-1 flex-col px-4 py-6 sm:px-8">
      <ExamQuiz deckSlug="cs166/midterm-1" title="Midterm 1" />
    </main>
  );
}
