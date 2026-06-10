const fs = require("fs");
const path = require("path");

const LETTERS = ["A", "B", "C", "D"];

// 5 correct answers per letter (A=0, B=1, C=2, D=3) in varied order
const TARGET_PATTERN = [2, 0, 3, 1, 2, 0, 3, 1, 0, 2, 1, 3, 0, 2, 3, 1, 3, 0, 1, 2];

function stripPrefix(opt) {
  return opt.replace(/^[A-D]\.\s*/, "");
}

function relabel(opts) {
  return opts.map((text, i) => `${LETTERS[i]}. ${stripPrefix(text)}`);
}

function shuffleQuestion(q, newCorrectIndex) {
  const texts = q.options.map(stripPrefix);
  const correctText = texts[q.correct];
  const wrong = texts.filter((_, i) => i !== q.correct);
  const newTexts = [];
  let w = 0;
  for (let i = 0; i < 4; i++) {
    if (i === newCorrectIndex) newTexts.push(correctText);
    else newTexts.push(wrong[w++]);
  }
  return { ...q, options: relabel(newTexts), correct: newCorrectIndex };
}

function balanceQuestions(questions) {
  return questions.map((q, i) => shuffleQuestion(q, TARGET_PATTERN[i % TARGET_PATTERN.length]));
}

function countDistribution(questions) {
  const counts = [0, 0, 0, 0];
  questions.forEach((q) => counts[q.correct]++);
  return { A: counts[0], B: counts[1], C: counts[2], D: counts[3] };
}

function processJson(filePath) {
  const questions = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const before = countDistribution(questions);
  const balanced = balanceQuestions(questions);
  const after = countDistribution(balanced);
  fs.writeFileSync(filePath, JSON.stringify(balanced, null, 2) + "\n", "utf8");
  console.log(path.basename(filePath), "before:", before, "after:", after);
}

function processJsx(filePath) {
  let content = fs.readFileSync(filePath, "utf8");
  const match = content.match(/const questions = (\[[\s\S]*?\n\]);/);
  if (!match) {
    console.error("Could not parse", filePath);
    return;
  }
  const questions = eval(match[1]);
  const before = countDistribution(questions);
  const balanced = balanceQuestions(questions);
  const after = countDistribution(balanced);
  const newBlock = "const questions = " + JSON.stringify(balanced, null, 2) + ";";
  content = content.replace(/const questions = \[[\s\S]*?\n\];/, newBlock);
  fs.writeFileSync(filePath, content, "utf8");
  console.log(path.basename(filePath), "before:", before, "after:", after);
}

const examsDir = path.join(__dirname, "..", "src", "exams");

["set6.json", "set7.json"].forEach((f) => processJson(path.join(examsDir, "data", f)));

function processJsxRegex(filePath) {
  let content = fs.readFileSync(filePath, "utf8");
  let qIndex = 0;
  content = content.replace(
    /options: \[([\s\S]*?)\],\s*\n\s*correct: (\d),/g,
    (match, optionsBlock, correctStr) => {
      const correct = parseInt(correctStr, 10);
      const opts = [...optionsBlock.matchAll(/"([A-D]\.[^"]*)"/g)].map((m) => m[1]);
      if (opts.length !== 4) return match;
      const newCorrect = TARGET_PATTERN[qIndex % TARGET_PATTERN.length];
      qIndex++;
      const shuffled = shuffleQuestion({ options: opts, correct }, newCorrect);
      const newOptionsBlock = shuffled.options.map((o) => `      "${o}"`).join(",\n");
      return `options: [\n${newOptionsBlock}\n    ],\n    correct: ${shuffled.correct},`;
    }
  );
  fs.writeFileSync(filePath, content, "utf8");
  console.log(path.basename(filePath), "shuffled", qIndex, "questions via regex");
}

[
  "outsystems-mobile-exam-set2.jsx",
  "outsystems-mobile-exam-set3.jsx",
  "outsystems-mobile-exam-set4.jsx",
].forEach((f) => processJsx(path.join(examsDir, f)));

processJsxRegex(path.join(examsDir, "outsystems-mobile-exam-set5.jsx"));
