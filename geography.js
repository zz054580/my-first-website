const capitalQuestions = [
  { country: "Australia", capital: "Canberra", continent: "Oceania", level: "Easy" },
  { country: "Canada", capital: "Ottawa", continent: "North America", level: "Easy" },
  { country: "Japan", capital: "Tokyo", continent: "Asia", level: "Easy" },
  { country: "France", capital: "Paris", continent: "Europe", level: "Easy" },
  { country: "Italy", capital: "Rome", continent: "Europe", level: "Easy" },
  { country: "Egypt", capital: "Cairo", continent: "Africa", level: "Easy" },
  { country: "Brazil", capital: "Brasília", continent: "South America", level: "Easy" },
  { country: "Mexico", capital: "Mexico City", continent: "North America", level: "Easy" },
  { country: "India", capital: "New Delhi", continent: "Asia", level: "Easy" },
  { country: "Germany", capital: "Berlin", continent: "Europe", level: "Easy" },
  { country: "Spain", capital: "Madrid", continent: "Europe", level: "Easy" },
  { country: "China", capital: "Beijing", continent: "Asia", level: "Easy" },
  { country: "Argentina", capital: "Buenos Aires", continent: "South America", level: "Easy" },
  { country: "South Korea", capital: "Seoul", continent: "Asia", level: "Easy" },
  { country: "Kenya", capital: "Nairobi", continent: "Africa", level: "Easy" },
  { country: "United States", capital: "Washington, D.C.", continent: "North America", level: "Easy" },
  { country: "United Kingdom", capital: "London", continent: "Europe", level: "Easy" },
  { country: "Russia", capital: "Moscow", continent: "Europe", level: "Easy" },
  { country: "Thailand", capital: "Bangkok", continent: "Asia", level: "Medium" },
  { country: "Turkey", capital: "Ankara", continent: "Asia", level: "Medium" },
  { country: "Morocco", capital: "Rabat", continent: "Africa", level: "Medium" },
  { country: "Peru", capital: "Lima", continent: "South America", level: "Medium" },
  { country: "Norway", capital: "Oslo", continent: "Europe", level: "Medium" },
  { country: "Sweden", capital: "Stockholm", continent: "Europe", level: "Medium" },
  { country: "Poland", capital: "Warsaw", continent: "Europe", level: "Medium" },
  { country: "Vietnam", capital: "Hanoi", continent: "Asia", level: "Medium" },
  { country: "Indonesia", capital: "Jakarta", continent: "Asia", level: "Medium" },
  { country: "Chile", capital: "Santiago", continent: "South America", level: "Medium" },
  { country: "Nigeria", capital: "Abuja", continent: "Africa", level: "Medium" },
  { country: "New Zealand", capital: "Wellington", continent: "Oceania", level: "Medium" },
  { country: "Greece", capital: "Athens", continent: "Europe", level: "Medium" },
  { country: "Portugal", capital: "Lisbon", continent: "Europe", level: "Medium" },
  { country: "Pakistan", capital: "Islamabad", continent: "Asia", level: "Medium" },
  { country: "Cuba", capital: "Havana", continent: "North America", level: "Medium" },
  { country: "Ethiopia", capital: "Addis Ababa", continent: "Africa", level: "Medium" },
  { country: "Colombia", capital: "Bogotá", continent: "South America", level: "Medium" },
  { country: "Finland", capital: "Helsinki", continent: "Europe", level: "Hard" },
  { country: "Croatia", capital: "Zagreb", continent: "Europe", level: "Hard" },
  { country: "Hungary", capital: "Budapest", continent: "Europe", level: "Hard" },
  { country: "Romania", capital: "Bucharest", continent: "Europe", level: "Hard" },
  { country: "Iceland", capital: "Reykjavík", continent: "Europe", level: "Hard" },
  { country: "Ghana", capital: "Accra", continent: "Africa", level: "Hard" },
  { country: "Senegal", capital: "Dakar", continent: "Africa", level: "Hard" },
  { country: "Tanzania", capital: "Dodoma", continent: "Africa", level: "Hard" },
  { country: "Nepal", capital: "Kathmandu", continent: "Asia", level: "Hard" },
  { country: "Mongolia", capital: "Ulaanbaatar", continent: "Asia", level: "Hard" },
  { country: "Cambodia", capital: "Phnom Penh", continent: "Asia", level: "Hard" },
  { country: "Uruguay", capital: "Montevideo", continent: "South America", level: "Hard" },
  { country: "Ecuador", capital: "Quito", continent: "South America", level: "Hard" },
  { country: "Fiji", capital: "Suva", continent: "Oceania", level: "Hard" },
  { country: "Papua New Guinea", capital: "Port Moresby", continent: "Oceania", level: "Hard" },
  { country: "Laos", capital: "Vientiane", continent: "Asia", level: "Expert" },
  { country: "Kyrgyzstan", capital: "Bishkek", continent: "Asia", level: "Expert" },
  { country: "Tajikistan", capital: "Dushanbe", continent: "Asia", level: "Expert" },
  { country: "Burkina Faso", capital: "Ouagadougou", continent: "Africa", level: "Expert" },
  { country: "Madagascar", capital: "Antananarivo", continent: "Africa", level: "Expert" },
  { country: "Moldova", capital: "Chișinău", continent: "Europe", level: "Expert" },
  { country: "Slovenia", capital: "Ljubljana", continent: "Europe", level: "Expert" },
  { country: "Montenegro", capital: "Podgorica", continent: "Europe", level: "Expert" },
  { country: "Suriname", capital: "Paramaribo", continent: "South America", level: "Expert" },
  { country: "Guyana", capital: "Georgetown", continent: "South America", level: "Expert" }
];

const setupPanel = document.getElementById("setup-panel");
const quizPanel = document.getElementById("quiz-panel");
const resultsPanel = document.getElementById("results-panel");
const countSelect = document.getElementById("question-count");
const continentSelect = document.getElementById("continent");
const difficultySelect = document.getElementById("difficulty");
const availableNote = document.getElementById("available-note");
const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");

let questions = [];
let questionIndex = 0;
let score = 0;
let answered = false;

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getAvailableQuestions() {
  return capitalQuestions.filter((item) => {
    const continentMatches = continentSelect.value === "All" || item.continent === continentSelect.value;
    const difficultyMatches = difficultySelect.value === "All" || item.level === difficultySelect.value;
    return continentMatches && difficultyMatches;
  });
}

function updateAvailableNote() {
  const total = getAvailableQuestions().length;
  const requested = Number(countSelect.value);
  availableNote.textContent = `${total} questions available with these settings. ${total < requested ? `The game will use all ${total} available questions.` : `${requested} questions will be selected at random.`}`;
}

[countSelect, continentSelect, difficultySelect].forEach((control) => {
  control.addEventListener("change", updateAvailableNote);
});
updateAvailableNote();

document.getElementById("start-button").addEventListener("click", () => {
  const pool = shuffle(getAvailableQuestions());
  if (pool.length < 4) {
    availableNote.textContent = "Please choose a broader selection so there are at least 4 questions available.";
    return;
  }
  questions = pool.slice(0, Math.min(Number(countSelect.value), pool.length));
  questionIndex = 0;
  score = 0;
  setupPanel.classList.add("hidden");
  resultsPanel.classList.add("hidden");
  quizPanel.classList.remove("hidden");
  showQuestion();
});

function showQuestion() {
  answered = false;
  const question = questions[questionIndex];
  document.getElementById("question-counter").textContent = `Question ${questionIndex + 1} of ${questions.length}`;
  document.getElementById("score-counter").textContent = `Score: ${score}`;
  document.getElementById("progress-fill").style.width = `${(questionIndex / questions.length) * 100}%`;
  document.getElementById("country-name").textContent = question.country;
  feedback.textContent = "";
  feedback.className = "feedback";
  nextButton.classList.add("hidden");

  const wrongAnswers = shuffle(capitalQuestions.filter((item) => item.capital !== question.capital))
    .slice(0, 3).map((item) => item.capital);
  const choices = shuffle([question.capital, ...wrongAnswers]);

  answersContainer.innerHTML = "";
  choices.forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.textContent = choice;
    button.addEventListener("click", () => selectAnswer(button, choice, question));
    answersContainer.appendChild(button);
  });
}

function selectAnswer(selectedButton, choice, question) {
  if (answered) return;
  answered = true;
  const isCorrect = choice === question.capital;
  if (isCorrect) score++;

  [...answersContainer.children].forEach((button) => {
    button.disabled = true;
    if (button.textContent === question.capital) button.classList.add("correct");
  });
  if (!isCorrect) selectedButton.classList.add("incorrect");

  feedback.textContent = isCorrect
    ? "Correct! Great job."
    : `Not quite. The capital of ${question.country} is ${question.capital}.`;
  feedback.classList.add(isCorrect ? "good" : "bad");
  document.getElementById("score-counter").textContent = `Score: ${score}`;
  nextButton.textContent = questionIndex === questions.length - 1 ? "See results" : "Next question";
  nextButton.classList.remove("hidden");
}

nextButton.addEventListener("click", () => {
  questionIndex++;
  if (questionIndex < questions.length) showQuestion();
  else showResults();
});

function showResults() {
  quizPanel.classList.add("hidden");
  resultsPanel.classList.remove("hidden");
  const total = questions.length;
  const incorrect = total - score;
  const accuracy = Math.round((score / total) * 100);
  document.getElementById("final-score").textContent = `${score} / ${total}`;
  document.getElementById("correct-stat").textContent = score;
  document.getElementById("incorrect-stat").textContent = incorrect;
  document.getElementById("accuracy-stat").textContent = `${accuracy}%`;
  document.getElementById("result-heading").textContent = accuracy >= 80 ? "Excellent work!" : accuracy >= 50 ? "Nice effort!" : "Keep practicing!";
  document.getElementById("result-message").textContent = `You answered ${score} out of ${total} questions correctly.`;
}

document.getElementById("play-again-button").addEventListener("click", () => {
  resultsPanel.classList.add("hidden");
  setupPanel.classList.remove("hidden");
  updateAvailableNote();
});
