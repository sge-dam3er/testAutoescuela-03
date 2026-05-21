const originalQuestions = window.QUESTIONS || [];

function shuffleArray(array) {
  const copy = [...array];

  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

function prepareQuestions(source) {
  return shuffleArray(source).map((question) => ({
    ...question,
    shuffledOptions: shuffleArray(Object.keys(question.options)),
  }));
}

let mode = "study";
let questions = [];
let current = 0;
let answersById = {};
let wrongIds = new Set();

const questionText = document.getElementById("questionText");
const questionCounter = document.getElementById("questionCounter");
const answersEl = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");
const scoreText = document.getElementById("scoreText");
const checkBtn = document.getElementById("checkBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const studyModeBtn = document.getElementById("studyModeBtn");
const examModeBtn = document.getElementById("examModeBtn");
const modeBadge = document.getElementById("modeBadge");
const summary = document.getElementById("summary");
const summaryContent = document.getElementById("summaryContent");
const reviewWrongBtn = document.getElementById("reviewWrongBtn");

function getOptionText(question, key) {
  return `${key.toUpperCase()}. ${question.options[key]}`;
}

function setQuestionSet() {
  if (mode === "study") {
    questions = prepareQuestions(originalQuestions);
  } else {
    questions = prepareQuestions(originalQuestions).slice(0, 30);
  }
}

function resetProgress() {
  current = 0;
  answersById = {};
  wrongIds = new Set();
  summary.classList.add("hidden");
}

function startMode(newMode) {
  mode = newMode;
  studyModeBtn.classList.toggle("active", mode === "study");
  examModeBtn.classList.toggle("active", mode === "exam");
  setQuestionSet();
  resetProgress();
  render();
}

function getSelectedAnswer(question) {
  return answersById[question.id] || null;
}

function shouldShowCorrection(question) {
  return mode === "study" && Boolean(getSelectedAnswer(question));
}

function render() {
  if (!questions.length) {
    questionText.textContent = "No hay preguntas cargadas.";
    answersEl.innerHTML = "";
    return;
  }

  const q = questions[current];
  const selected = getSelectedAnswer(q);
  const showCorrection = shouldShowCorrection(q);

  questionText.textContent = q.question;
  questionCounter.textContent = `Pregunta ${current + 1}`;
  modeBadge.textContent = mode === "study" ? "Repaso" : "Modo examen";
  answersEl.innerHTML = "";
  feedback.className = "feedback hidden";
  feedback.textContent = "";

  q.shuffledOptions.forEach((key) => {
    const btn = document.createElement("button");
    btn.className = "answer";
    btn.textContent = getOptionText(q, key);

    if (selected === key) btn.classList.add("selected");

    if (showCorrection) {
      if (key === q.answer) btn.classList.add("correct");
      if (selected === key && selected !== q.answer) btn.classList.add("wrong");
    }

    btn.addEventListener("click", () => chooseAnswer(key));
    answersEl.appendChild(btn);
  });

  if (showCorrection) showFeedback();

  progressText.textContent = `Pregunta ${current + 1} / ${questions.length}`;
  progressBar.style.width = `${((current + 1) / questions.length) * 100}%`;
  prevBtn.disabled = current === 0;
  nextBtn.textContent =
    current === questions.length - 1 ? "Terminar" : "Siguiente";
  checkBtn.style.display = mode === "study" ? "inline-block" : "none";

  updateScore();
}

function chooseAnswer(key) {
  const q = questions[current];
  answersById[q.id] = key;

  if (key !== q.answer) wrongIds.add(q.id);
  else wrongIds.delete(q.id);

  render();
}

function showFeedback() {
  const q = questions[current];
  const selected = getSelectedAnswer(q);
  const isCorrect = selected === q.answer;

  feedback.className = `feedback ${isCorrect ? "good" : "bad"}`;
  feedback.textContent = isCorrect
    ? "Correcto ✅"
    : `Incorrecto. La respuesta correcta es ${q.answer.toUpperCase()}: ${q.options[q.answer]}`;
}

function getStats() {
  const answered = Object.keys(answersById).length;
  const correct = questions.filter(
    (q) => answersById[q.id] === q.answer,
  ).length;
  const wrong = questions.filter(
    (q) => answersById[q.id] && answersById[q.id] !== q.answer,
  ).length;
  const blank = questions.length - answered;

  return { answered, correct, wrong, blank };
}

function updateScore() {
  const { answered, correct, wrong } = getStats();

  if (mode === "exam") {
    scoreText.textContent = `${correct} bien · ${wrong} mal · ${answered}/${questions.length}`;
  } else {
    scoreText.textContent = `${correct} aciertos de ${answered} respondidas`;
  }
}

function checkAnswer() {
  const q = questions[current];
  const selected = getSelectedAnswer(q);

  if (!selected) {
    feedback.className = "feedback bad";
    feedback.textContent = "Elige una respuesta antes de comprobar.";
    return;
  }

  showFeedback();
  render();
}

function nextQuestion() {
  if (current === questions.length - 1) {
    finishQuiz();
    return;
  }

  current += 1;
  render();
}

function prevQuestion() {
  if (current > 0) {
    current -= 1;
    render();
  }
}

function finishQuiz() {
  const { correct, wrong, blank } = getStats();
  summary.classList.remove("hidden");

  if (mode === "exam") {
    const rawScore = correct - wrong;
    const finalScore = Math.max(0, rawScore);
    const grade = ((finalScore / questions.length) * 10).toFixed(2);

    summaryContent.innerHTML = `
      <div class="result-card">
        <p class="result-label">Nota final</p>
        <h2 class="result-grade">${grade}/10</h2>
        <p class="result-subtitle">Puntuación: ${correct} bien - ${wrong} mal = ${rawScore} puntos</p>

        <div class="result-grid">
          <div class="result-stat good">
            <strong>${correct}</strong>
            <span>Preguntas bien</span>
          </div>
          <div class="result-stat bad">
            <strong>${wrong}</strong>
            <span>Preguntas mal</span>
          </div>
          <div class="result-stat neutral">
            <strong>${blank}</strong>
            <span>Sin responder</span>
          </div>
        </div>

        <p class="penalty-note">En modo examen, cada pregunta mal resta una pregunta bien.</p>
      </div>
    `;
  } else {
    const percent = Math.round((correct / questions.length) * 100);

    summaryContent.innerHTML = `
      <div class="result-card">
        <p class="result-label">Resultado del repaso</p>
        <h2 class="result-grade">${percent}%</h2>
        <p class="result-subtitle">Has acertado ${correct} de ${questions.length} preguntas.</p>

        <div class="result-grid">
          <div class="result-stat good">
            <strong>${correct}</strong>
            <span>Preguntas bien</span>
          </div>
          <div class="result-stat bad">
            <strong>${wrong}</strong>
            <span>Preguntas mal</span>
          </div>
          <div class="result-stat neutral">
            <strong>${questions.length}</strong>
            <span>Total</span>
          </div>
        </div>
      </div>
    `;
  }

  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
}

function reviewWrong() {
  const wrongQuestions = originalQuestions.filter((q) => wrongIds.has(q.id));

  if (!wrongQuestions.length) return;

  mode = "study";
  studyModeBtn.classList.add("active");
  examModeBtn.classList.remove("active");

  questions = prepareQuestions(wrongQuestions);
  resetProgress();
  render();
}

checkBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", nextQuestion);
prevBtn.addEventListener("click", prevQuestion);
studyModeBtn.addEventListener("click", () => startMode("study"));
examModeBtn.addEventListener("click", () => startMode("exam"));
reviewWrongBtn.addEventListener("click", reviewWrong);

document.addEventListener("DOMContentLoaded", () => {
  startMode("study");
});
