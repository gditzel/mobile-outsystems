import { useState } from "react";

const categoryColors = {
  Offline: "#2980B9",
  "Data Synchronization": "#E74C3C",
  "Mobile Plugins": "#8E44AD",
  Logic: "#27AE60",
  "Native App Generation": "#E67E22",
};

const tabs = [
  { label: "All 20", filter: null },
  { label: "Offline (8)", filter: (q) => q.category === "Offline" },
  { label: "Data Sync (5)", filter: (q) => q.category === "Data Synchronization" },
  { label: "Plugins (2)", filter: (q) => q.category === "Mobile Plugins" },
  { label: "Logic (3)", filter: (q) => q.category === "Logic" },
  { label: "Native App (2)", filter: (q) => q.category === "Native App Generation" },
];

export default function ExamView({ setNumber, subtitle, questions }) {
  const [selected, setSelected] = useState({});
  const [revealed, setRevealed] = useState({});
  const [activeTab, setActiveTab] = useState(0);

  const filtered = tabs[activeTab].filter ? questions.filter(tabs[activeTab].filter) : questions;
  const answeredCount = filtered.filter((q) => revealed[q.id] !== undefined).length;
  const correctCount = filtered.filter((q) => revealed[q.id] !== undefined && selected[q.id] === q.correct).length;
  const pct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : null;
  const passing = pct !== null && pct >= 70;

  const handleSelect = (qid, idx) => {
    if (revealed[qid] !== undefined) return;
    setSelected((p) => ({ ...p, [qid]: idx }));
  };
  const handleReveal = (qid) => {
    if (selected[qid] === undefined) return;
    setRevealed((p) => ({ ...p, [qid]: true }));
  };
  const reset = () => {
    setSelected({});
    setRevealed({});
  };

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: "#0a0c14", minHeight: "100vh", color: "#e2e8f0" }}>
      <div style={{ background: "#0f1320", borderBottom: "1px solid #1e2535", padding: "14px 16px 0", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 780, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
            <div>
              <p style={{ margin: 0, fontSize: 10, color: "#64748b", letterSpacing: 2, textTransform: "uppercase", fontFamily: "monospace" }}>
                OUTSYSTEMS MOBILE SPECIALIST — SET {setNumber}
              </p>
              <h1 style={{ margin: "2px 0 0", fontSize: 16, fontWeight: 700, color: "#f1f5f9" }}>{subtitle}</h1>
              <p style={{ margin: "3px 0 0", fontSize: 11, color: "#475569" }}>Offline 40% 뿯½ Data Sync 25% 뿯½ Logic 15% 뿯½ Plugins 10% 뿯½ Native 10%</p>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 10 }}>
              <div style={{ fontSize: 11, color: "#64748b" }}>{answeredCount}/{filtered.length} answered</div>
              {pct !== null && (
                <div style={{ fontSize: 15, fontWeight: 800, color: passing ? "#22c55e" : "#ef4444" }}>
                  {pct}% {passing ? "PASS" : "FAIL"}
                </div>
              )}
            </div>
          </div>
          <div style={{ display: "flex", gap: 3, overflowX: "auto" }}>
            {tabs.map((t, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveTab(i)}
                style={{
                  padding: "6px 10px",
                  fontSize: 11,
                  fontFamily: "monospace",
                  whiteSpace: "nowrap",
                  background: activeTab === i ? "#3b82f6" : "transparent",
                  color: activeTab === i ? "#fff" : "#64748b",
                  border: "none",
                  borderRadius: "5px 5px 0 0",
                  cursor: "pointer",
                  borderBottom: activeTab === i ? "2px solid #3b82f6" : "2px solid transparent",
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {answeredCount === filtered.length && filtered.length > 0 && (
        <div style={{ maxWidth: 780, margin: "10px auto 0", padding: "0 16px" }}>
          <div
            style={{
              padding: "10px 14px",
              borderRadius: 8,
              background: passing ? "#22c55e18" : "#ef444418",
              border: `1px solid ${passing ? "#22c55e44" : "#ef444444"}`,
            }}
          >
            <p style={{ margin: 0, fontWeight: 700, color: passing ? "#86efac" : "#fca5a5", fontSize: 13 }}>
              {correctCount}/20 correct ({pct}%) — {passing ? "Passed! Exam requires 70% (14/20)" : "Not yet — need 70% (14/20) to pass."}
            </p>
          </div>
        </div>
      )}

      <div style={{ maxWidth: 780, margin: "0 auto", padding: "12px 16px 24px" }}>
        {filtered.map((q) => {
          const isRevealed = revealed[q.id] !== undefined;
          const userAnswer = selected[q.id];
          const isCorrect = userAnswer === q.correct;
          const cc = categoryColors[q.category] || "#3b82f6";

          return (
            <div
              key={q.id}
              style={{
                marginBottom: 13,
                background: "#0f1320",
                borderRadius: 10,
                overflow: "hidden",
                border: `1px solid ${isRevealed ? (isCorrect ? "#22c55e44" : "#ef444444") : "#1e2535"}`,
              }}
            >
              <div style={{ padding: "12px 16px 9px", borderBottom: "1px solid #1e2535" }}>
                <div style={{ display: "flex", gap: 5, alignItems: "center", marginBottom: 6, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 10, fontFamily: "monospace", padding: "2px 6px", background: `${cc}22`, color: cc, borderRadius: 4, border: `1px solid ${cc}44` }}>{q.category}</span>
                  <span style={{ fontSize: 10, fontFamily: "monospace", padding: "2px 6px", background: "#1e2535", color: "#64748b", borderRadius: 4 }}>{q.topic}</span>
                  <span style={{ fontSize: 10, color: "#334155", fontFamily: "monospace", marginLeft: "auto" }}>Q{q.id}/20</span>
                </div>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "#e2e8f0", fontWeight: 500 }}>{q.question}</p>
              </div>

              <div style={{ padding: "9px 16px" }}>
                {q.options.map((opt, idx) => {
                  let bg = "transparent";
                  let border = "1px solid #1e2535";
                  let color = "#94a3b8";
                  if (isRevealed) {
                    if (idx === q.correct) {
                      bg = "#22c55e15";
                      border = "1px solid #22c55e55";
                      color = "#86efac";
                    } else if (idx === userAnswer && !isCorrect) {
                      bg = "#ef444415";
                      border = "1px solid #ef444455";
                      color = "#fca5a5";
                    }
                  } else if (userAnswer === idx) {
                    border = `1px solid ${cc}88`;
                    bg = `${cc}15`;
                    color = "#e2e8f0";
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelect(q.id, idx)}
                      style={{
                        width: "100%",
                        textAlign: "left",
                        padding: "8px 11px",
                        marginBottom: 5,
                        background: bg,
                        border,
                        borderRadius: 6,
                        color,
                        fontSize: 13,
                        lineHeight: 1.4,
                        cursor: isRevealed ? "default" : "pointer",
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
                {!isRevealed && (
                  <button
                    type="button"
                    onClick={() => handleReveal(q.id)}
                    disabled={userAnswer === undefined}
                    style={{
                      marginTop: 3,
                      padding: "6px 14px",
                      fontSize: 12,
                      fontFamily: "monospace",
                      background: userAnswer !== undefined ? cc : "#1e2535",
                      color: userAnswer !== undefined ? "#fff" : "#475569",
                      border: "none",
                      borderRadius: 6,
                      cursor: userAnswer !== undefined ? "pointer" : "not-allowed",
                    }}
                  >
                    {userAnswer === undefined ? "Select an option first" : "Check answer"}
                  </button>
                )}
                {isRevealed && (
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                      padding: "3px 9px",
                      borderRadius: 6,
                      marginTop: 4,
                      background: isCorrect ? "#22c55e22" : "#ef444422",
                      color: isCorrect ? "#86efac" : "#fca5a5",
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    {isCorrect ? "Correct" : "Incorrect"}
                  </div>
                )}
              </div>

              {isRevealed && (
                <div style={{ padding: "10px 16px 12px", borderTop: "1px solid #1e2535", background: "#080b12" }}>
                  <p style={{ margin: "0 0 6px", fontSize: 10, color: "#64748b", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: 1 }}>Explanation</p>
                  <p style={{ margin: 0, fontSize: 13, lineHeight: 1.65, color: "#94a3b8", whiteSpace: "pre-line" }}>{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
        {answeredCount > 0 && (
          <button
            type="button"
            onClick={reset}
            style={{
              display: "block",
              margin: "4px auto 8px",
              padding: "8px 20px",
              background: "#1e2535",
              color: "#94a3b8",
              border: "1px solid #334155",
              borderRadius: 8,
              fontSize: 13,
              cursor: "pointer",
            }}
          >
            Reset questions
          </button>
        )}
      </div>
    </div>
  );
}
