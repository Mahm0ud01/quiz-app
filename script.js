// The first option is the correct one; options are shuffled before display
const QUESTIONS = [
  { q: 'What does HTML stand for?', options: ['HyperText Markup Language', 'HighText Machine Language', 'Hyperlink and Text Management Language', 'Home Tool Markup Language'] },
  { q: 'Which CSS property changes the text color?', options: ['color', 'font-color', 'text-style', 'foreground'] },
  { q: 'Which keyword declares a variable that cannot be reassigned?', options: ['const', 'let', 'var', 'static'] },
  { q: 'What does typeof [] return in JavaScript?', options: ['"object"', '"array"', '"list"', '"undefined"'] },
  { q: 'Which method adds an item to the end of an array?', options: ['push()', 'pop()', 'shift()', 'unshift()'] },
  { q: 'Which CSS layout is designed for rows and columns together?', options: ['Grid', 'Float', 'Inline', 'Position'] },
  { q: 'Which HTTP method is usually used to create a resource?', options: ['POST', 'GET', 'DELETE', 'HEAD'] },
  { q: 'Which HTTP status code means "Not Found"?', options: ['404', '200', '201', '500'] },
  { q: 'What is Node.js?', options: ['A JavaScript runtime', 'A CSS framework', 'A database', 'A web browser'] },
  { q: 'Which HTML attribute provides alternative text for an image?', options: ['alt', 'title', 'src', 'name'] },
];
const BEST_KEY = 'quiz-best';
const $ = (id) => document.getElementById(id);

let questions = [];
let index = 0;
let score = 0;

// Fisher-Yates shuffle on a copy of the array
function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getBest() {
  try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; }
}

function setBest(value) {
  try { localStorage.setItem(BEST_KEY, value); } catch { /* storage unavailable */ }
}

function show(id) {
  ['start', 'quiz', 'result'].forEach((name) => { $(name).hidden = name !== id; });
}

function start() {
  questions = shuffle(QUESTIONS);
  index = 0;
  score = 0;
  show('quiz');
  showQuestion();
}

function showQuestion() {
  const { q, options } = questions[index];
  $('counter').textContent = `Question ${index + 1} of ${questions.length}`;
  $('progress').style.width = `${(index / questions.length) * 100}%`;
  $('question').textContent = q;
  $('next-btn').hidden = true;
  $('next-btn').textContent = index === questions.length - 1 ? 'See result' : 'Next';

  const buttons = shuffle(options).map((option) => {
    const button = document.createElement('button');
    button.className = 'answer';
    button.textContent = option;
    button.addEventListener('click', () => choose(button, options[0]));
    return button;
  });
  $('answers').replaceChildren(...buttons);
}

function choose(selected, correct) {
  if (selected.textContent === correct) score++;
  else selected.classList.add('wrong');

  [...$('answers').children].forEach((button) => {
    button.disabled = true;
    if (button.textContent === correct) button.classList.add('correct');
  });
  $('next-btn').hidden = false;
}

function next() {
  index++;
  if (index < questions.length) return showQuestion();

  if (score > getBest()) setBest(score);
  $('score').textContent = `${score} / ${questions.length}`;
  $('message').textContent = score >= 8 ? 'Excellent!' : score >= 5 ? 'Good job, keep going.' : 'Keep practicing.';
  $('best').textContent = getBest();
  show('result');
}

$('start-btn').addEventListener('click', start);
$('again-btn').addEventListener('click', start);
$('next-btn').addEventListener('click', next);
$('best').textContent = getBest();
