const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const retryBtn = document.getElementById("retry-btn");

const questionCountEl = document.getElementById("question-count");
const questionAxisEl = document.getElementById("question-axis");
const progressFillEl = document.getElementById("progress-fill");
const sceneImageEl = document.getElementById("scene-image");
const movieTagEl = document.getElementById("movie-tag");
const questionTextEl = document.getElementById("question-text");
const choiceABtn = document.getElementById("choice-a");
const choiceBBtn = document.getElementById("choice-b");

const mbtiTypeEl = document.getElementById("mbti-type");
const mbtiSummaryEl = document.getElementById("mbti-summary");
const traitBarsEl = document.getElementById("trait-bars");
const recMovieImageEl = document.getElementById("rec-movie-image");
const recMovieTitleEl = document.getElementById("rec-movie-title");
const recMovieReasonEl = document.getElementById("rec-movie-reason");

let currentIndex = 0;
let scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, P: 0, J: 0 };

function switchScreen(targetScreen) {
  [startScreen, quizScreen, resultScreen].forEach((screen) => {
    screen.classList.remove("active");
  });
  targetScreen.classList.add("active");
}

function resetQuiz() {
  currentIndex = 0;
  scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, P: 0, J: 0 };
}

function setImageWithFallback(imgEl, src, altText) {
  imgEl.src = src;
  imgEl.alt = altText;
  imgEl.onerror = () => {
    imgEl.style.display = "none";
  };
  imgEl.onload = () => {
    imgEl.style.display = "block";
  };
}

function renderQuestion() {
  const q = QUESTIONS[currentIndex];
  const total = QUESTIONS.length;

  questionCountEl.textContent = `질문 ${currentIndex + 1} / ${total}`;
  questionAxisEl.textContent = q.axis.split("").join(" / ");
  progressFillEl.style.width = `${((currentIndex + 1) / total) * 100}%`;

  movieTagEl.textContent = `🎬 ${q.movie}`;
  questionTextEl.textContent = q.question;

  setImageWithFallback(sceneImageEl, q.image, `${q.movie} 장면`);

  choiceABtn.textContent = q.options[0].text;
  choiceBBtn.textContent = q.options[1].text;

  choiceABtn.onclick = () => handleSelect(q.options[0].score);
  choiceBBtn.onclick = () => handleSelect(q.options[1].score);
}


function handleSelect(selectedScore) {
  Object.entries(selectedScore).forEach(([trait, val]) => {
    scores[trait] = (scores[trait] || 0) + val;
  });

  currentIndex += 1;
  if (currentIndex < QUESTIONS.length) {
    renderQuestion();
  } else {
    showResult();
  }
}

function calculateMBTI() {
  const ei = scores.E >= scores.I ? "E" : "I";
  const sn = scores.S >= scores.N ? "S" : "N";
  const tf = scores.T >= scores.F ? "T" : "F";
  const pj = scores.P >= scores.J ? "P" : "J";
  return `${ei}${sn}${tf}${pj}`;
}

function showResult() {
  const mbti = calculateMBTI();
  const movieInfo = MOVIE_RECOMMENDATIONS[mbti] || {
    title: "인셉션",
    image: "assets/images/movies/inception.jpg",
    summary: "나만의 색깔을 가진 개성 있는 유형",
    reason: "영화 속 이야기처럼 나만의 시선으로 세상을 바라보는 유형입니다."
  };

  mbtiTypeEl.textContent = mbti;
  mbtiSummaryEl.textContent = movieInfo.summary;
  setImageWithFallback(recMovieImageEl, movieInfo.image, `${movieInfo.title} 영화 사진`);
  recMovieTitleEl.textContent = `《${movieInfo.title}》`;
  recMovieReasonEl.textContent = movieInfo.reason;

  traitBarsEl.innerHTML = `
    <div class="trait-row"><span>외향 (E) ${scores.E}</span><span>내향 (I) ${scores.I}</span></div>
    <div class="trait-row"><span>감각 (S) ${scores.S}</span><span>직관 (N) ${scores.N}</span></div>
    <div class="trait-row"><span>사고 (T) ${scores.T}</span><span>감정 (F) ${scores.F}</span></div>
    <div class="trait-row"><span>인식 (P) ${scores.P}</span><span>판단 (J) ${scores.J}</span></div>
  `;

  switchScreen(resultScreen);
}

startBtn.addEventListener("click", () => {
  resetQuiz();
  switchScreen(quizScreen);
  renderQuestion();
});

retryBtn.addEventListener("click", () => {
  resetQuiz();
  switchScreen(startScreen);
});