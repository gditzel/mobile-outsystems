import ExamView from "./ExamView.jsx";
import questions from "./data/set7.json";

export default function ExamSet7() {
  return (
    <ExamView
      setNumber={7}
      subtitle="Practice Exam · 20 Questions · Official Weights"
      questions={questions}
    />
  );
}