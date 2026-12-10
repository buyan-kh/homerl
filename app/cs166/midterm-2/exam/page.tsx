import { ExamQuiz } from "@/components/ExamQuiz";

export default function Midterm2ExamPage() {
  return (
    <main className="flex flex-1 flex-col px-4 py-6 sm:px-8">
      <ExamQuiz deckSlug="cs166/midterm-2" title="Midterm 2" />
    </main>
  );
}
