import ExamView from "./ExamView.jsx";
import questions from "./data/set6.json";

export default function ExamSet6() {
  return (
    <ExamView
      setNumber={6}
      subtitle="Practice Exam · 20 Questions · Official Weights"
      questions={questions}
    />
  );
}