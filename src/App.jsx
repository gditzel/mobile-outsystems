import { useState } from "react";
import ExamSet2 from "./exams/outsystems-mobile-exam-set2.jsx";
import ExamSet3 from "./exams/outsystems-mobile-exam-set3.jsx";
import ExamSet4 from "./exams/outsystems-mobile-exam-set4.jsx";
import ExamSet5 from "./exams/outsystems-mobile-exam-set5.jsx";
import ExamSet6 from "./exams/outsystems-mobile-exam-set6.jsx";
import ExamSet7 from "./exams/outsystems-mobile-exam-set7.jsx";

const sets = [
  { id: 2, label: "Set 2", Component: ExamSet2 },
  { id: 3, label: "Set 3", Component: ExamSet3 },
  { id: 4, label: "Set 4", Component: ExamSet4 },
  { id: 5, label: "Set 5 (diagramas)", Component: ExamSet5 },
  { id: 6, label: "Set 6", Component: ExamSet6 },
  { id: 7, label: "Set 7", Component: ExamSet7 },
];

export default function App() {
  const [activeSet, setActiveSet] = useState(2);
  const current = sets.find((s) => s.id === activeSet);
  const Exam = current.Component;

  return (
    <div>
      <nav
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: "#0f1320",
          borderTop: "1px solid #1e2535",
          display: "flex",
          justifyContent: "center",
          gap: 6,
          padding: "10px 12px",
          flexWrap: "wrap",
        }}
      >
        {sets.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveSet(s.id)}
            style={{
              padding: "8px 14px",
              fontSize: 12,
              fontFamily: "monospace",
              background: activeSet === s.id ? "#3b82f6" : "#1e2535",
              color: activeSet === s.id ? "#fff" : "#94a3b8",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
            }}
          >
            {s.label}
          </button>
        ))}
      </nav>
      <div style={{ paddingBottom: 60 }}>
        <Exam />
      </div>
    </div>
  );
}
