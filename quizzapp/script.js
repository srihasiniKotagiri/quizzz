const PASS_PERCENT = 75;
const rounds = [
  {
    title: "Round 1: Web Basics",
    questions: [
      {
        question: "What is HTML?",
        options: ["Programming Language", "Markup Language", "Database", "Operating System"],
        answer: 1
      },
      {
        question: "What is CSS used for?",
        options: ["Logic", "Styling", "Database", "Server"],
        answer: 1
      },
      {
        question: "Which tag creates a paragraph?",
        options: ["<div>", "<span>", "<p>", "<header>"],
        answer: 2
      },
      {
        question: "Which element creates a link in HTML?",
        options: ["<link>", "<a>", "<href>", "<src>"],
        answer: 1
      },
      {
        question: "What does JS stand for?",
        options: ["JavaSource", "JavaScript", "Just Script", "JScript"],
        answer: 1
      },
      {
        question: "How do you write a single-line comment in JavaScript?",
        options: ["<!-- comment -->", "// comment", "/* comment */", "## comment"],
        answer: 1
      },
      {
        question: "Which tag is used for the page title?",
        options: ["<title>", "<head>", "<h1>", "<meta>"],
        answer: 0
      },
      {
        question: "What is the correct HTML element for an image?",
        options: ["<img>", "<picture>", "<image>", "<src>"],
        answer: 0
      },
      {
        question: "Which CSS property sets text color?",
        options: ["font-color", "text-color", "color", "font-style"],
        answer: 2
      },
      {
        question: "Which HTML element inserts a line break?",
        options: ["<break>", "<br>", "<lb>", "<newline>"],
        answer: 1
      },
      {
        question: "What does the <head> tag contain?",
        options: ["Page content", "Metadata and title", "Footer only", "Navigation links"],
        answer: 1
      },
      {
        question: "What is the correct CSS property for background color?",
        options: ["background-color", "bgcolor", "color-background", "background"],
        answer: 0
      },
      {
        question: "Which HTML tag is used to create an unordered list?",
        options: ["<list>", "<ul>", "<ol>", "<li>"],
        answer: 1
      },
      {
        question: "Which element is used to embed JavaScript in HTML?",
        options: ["<js>", "<script>", "<javascript>", "<code>"],
        answer: 1
      },
      {
        question: "Which input type shows a password as dots?",
        options: ["text", "password", "email", "hidden"],
        answer: 1
      }
    ]
  },
  {
    title: "Round 2: Web Intermediate",
    questions: [
      {
        question: "What does DOM stand for?",
        options: ["Document Object Model", "Data Object Model", "Display Object Markup", "Document Overlay Module"],
        answer: 0
      },
      {
        question: "Which CSS selector matches an element by ID?",
        options: [".", "#", "*", ">"],
        answer: 1
      },
      {
        question: "Which JavaScript keyword declares a function?",
        options: ["func", "function", "def", "procedure"],
        answer: 1
      },
      {
        question: "What does 'addEventListener' do?",
        options: ["Stops an event", "Adds an event listener", "Creates a new HTML element", "Deletes a function"],
        answer: 1
      },
      {
        question: "Which property changes the font size in CSS?",
        options: ["font-size", "text-size", "size", "font-style"],
        answer: 0
      },
      {
        question: "Which HTML tag is semantic for navigation?",
        options: ["<nav>", "<section>", "<aside>", "<div>"],
        answer: 0
      },
      {
        question: "What does 'responsive design' rely on?",
        options: ["Media queries", "JavaScript only", "Fixed widths", "Flash"],
        answer: 0
      },
      {
        question: "Which tag defines a table row?",
        options: ["<td>", "<th>", "<tr>", "<table>"],
        answer: 2
      },
      {
        question: "What is the output of typeof [] in JavaScript?",
        options: ["array", "object", "list", "undefined"],
        answer: 1
      },
      {
        question: "Which CSS display value enables grid layout?",
        options: ["flex", "grid", "block", "inline"],
        answer: 1
      },
      {
        question: "What does 'console.log' do?",
        options: ["Prints to browser console", "Changes page text", "Submits a form", "Creates a variable"],
        answer: 0
      },
      {
        question: "How do you store data in local storage?",
        options: ["localStorage.setItem()", "storage.set()", "local.setItem()", "setStorage()"],
        answer: 0
      },
      {
        question: "What does the <main> tag represent?",
        options: ["Main navigation", "Page footer", "Main content", "Header area"],
        answer: 2
      },
      {
        question: "Which CSS property adds space inside an element?",
        options: ["margin", "padding", "border", "spacing"],
        answer: 1
      },
      {
        question: "Which HTML attribute adds a tooltip?",
        options: ["title", "tooltip", "alt", "hint"],
        answer: 0
      }
    ]
  },
  {
    title: "Round 3: Web Advanced",
    questions: [
      {
        question: "What is an API?",
        options: ["Application Programming Interface", "Automated Program Input", "Advanced Page Interaction", "Application Page Index"],
        answer: 0
      },
      {
        question: "Which protocol is used to load web pages?",
        options: ["FTP", "SMTP", "HTTP", "SSH"],
        answer: 2
      },
      {
        question: "What does JSON stand for?",
        options: ["JavaScript Object Notation", "Java Standard Object Notation", "JavaScript Oriented Name", "Java Serialized Object Name"],
        answer: 0
      },
      {
        question: "Which command shows Git repository status?",
        options: ["git commit", "git push", "git status", "git init"],
        answer: 2
      },
      {
        question: "Which keyword creates a constant in JavaScript?",
        options: ["let", "var", "const", "static"],
        answer: 2
      },
      {
        question: "Which CSS property creates a flexible container?",
        options: ["display:flex", "float:left", "position:fixed", "display:inline"],
        answer: 0
      },
      {
        question: "What is the binary base number system?",
        options: ["2", "8", "10", "16"],
        answer: 0
      },
      {
        question: "What is the purpose of version control?",
        options: ["Track changes", "Edit images", "Speed up browsers", "Style web pages"],
        answer: 0
      },
      {
        question: "Which tag is used for website footer content?",
        options: ["<footer>", "<bottom>", "<section>", "<copyright>"],
        answer: 0
      },
      {
        question: "What is a responsive layout?",
        options: ["Fixed width layout", "Layout that adapts to screen size", "Only mobile layout", "Only desktop layout"],
        answer: 1
      },
      {
        question: "Which HTML element defines a section in a document?",
        options: ["<div>", "<section>", "<article>", "<aside>"],
        answer: 1
      },
      {
        question: "Which language is interpreted by web browsers?",
        options: ["Python", "JavaScript", "C++", "Java"],
        answer: 1
      },
      {
        question: "Which attribute is used to define alternative text for images?",
        options: ["alt", "title", "src", "href"],
        answer: 0
      },
      {
        question: "What is a bug in programming?",
        options: ["A feature", "A syntax rule", "A mistake or error", "A design template"],
        answer: 2
      },
      {
        question: "Which element is used to create a drop-down list in HTML?",
        options: ["<select>", "<input>", "<option>", "<dropdown>"],
        answer: 0
      }
    ]
  }
];

let roundIndex = 0;
let questionIndex = 0;
let roundScore = 0;
let totalCorrect = 0;
let answered = false;
let roundEnded = false;
let quizComplete = false;

window.addEventListener('DOMContentLoaded', initQuiz);

function initQuiz() {
  const optionButtons = document.querySelectorAll('.options .btn');
  optionButtons.forEach(button => {
    button.addEventListener('click', () => {
      const index = Number(button.dataset.index);
      checkAnswer(index);
    });
  });

  document.getElementById('next-btn').addEventListener('click', nextQuestion);
  restartQuiz();
}

function loadQuestion() {
  const round = rounds[roundIndex];
  const question = round.questions[questionIndex];

  document.getElementById('round-name').innerText = round.title;
  document.getElementById('question').innerText = question.question;
  document.getElementById('question-number').innerText =
    `Question ${questionIndex + 1} of ${round.questions.length}`;
  document.getElementById('feedback').innerText = '';
  document.getElementById('next-btn').innerText = 'Next';

  for (let i = 0; i < 4; i++) {
    const button = document.getElementById('opt' + i);
    button.innerText = question.options[i];
    button.disabled = false;
    button.classList.remove('correct', 'incorrect');
  }

  document.getElementById('round-score').innerText =
    `Round score: ${roundScore} / ${round.questions.length}`;
  document.getElementById('score').innerText =
    `Progress: Round ${roundIndex + 1} of ${rounds.length}`;

  answered = false;
  roundEnded = false;
}

function checkAnswer(index) {
  if (answered || roundEnded || quizComplete) return;

  answered = true;
  const round = rounds[roundIndex];
  const question = round.questions[questionIndex];
  const feedback = document.getElementById('feedback');

  if (index === question.answer) {
    roundScore++;
    totalCorrect++;
    feedback.innerText = 'Correct! Well done.';
    document.getElementById('opt' + index).classList.add('correct');
  } else {
    feedback.innerText = `Wrong. The correct answer is: ${question.options[question.answer]}`;
    document.getElementById('opt' + index).classList.add('incorrect');
    document.getElementById('opt' + question.answer).classList.add('correct');
  }

  for (let i = 0; i < 4; i++) {
    document.getElementById('opt' + i).disabled = true;
  }

  document.getElementById('round-score').innerText =
    `Round score: ${roundScore} / ${round.questions.length}`;
}

function nextQuestion() {
  if (!answered && !roundEnded) return;

  if (roundEnded) {
    const round = rounds[roundIndex];
    const scoreNeeded = Math.ceil((PASS_PERCENT / 100) * round.questions.length);
    const passed = roundScore >= scoreNeeded;

    if (passed && roundIndex < rounds.length - 1) {
      roundIndex++;
      questionIndex = 0;
      roundScore = 0;
      loadQuestion();
    } else if (passed && roundIndex === rounds.length - 1) {
      showFinalSummary();
    } else {
      restartQuiz();
    }

    return;
  }

  questionIndex++;
  const round = rounds[roundIndex];

  if (questionIndex < round.questions.length) {
    loadQuestion();
  } else {
    showRoundResult();
  }
}

function showRoundResult() {
  roundEnded = true;
  const round = rounds[roundIndex];
  const scoreNeeded = Math.ceil((PASS_PERCENT / 100) * round.questions.length);
  const percent = Math.round((roundScore / round.questions.length) * 100);
  const passed = roundScore >= scoreNeeded;

  document.getElementById('feedback').innerText = passed
    ? `Round complete! You scored ${percent}%. You passed and can move to the next round.`
    : `Round complete. You scored ${percent}%. You needed at least ${PASS_PERCENT}% (at least ${scoreNeeded} correct) to pass.`;

  document.getElementById('next-btn').innerText = passed && roundIndex < rounds.length - 1
    ? 'Start Next Round'
    : passed && roundIndex === rounds.length - 1
      ? 'View Summary'
      : 'Restart Quiz';

  for (let i = 0; i < 4; i++) {
    document.getElementById('opt' + i).disabled = true;
  }
}

function showFinalSummary() {
  const totalQuestions = rounds.reduce((sum, round) => sum + round.questions.length, 0);
  const summaryEl = document.getElementById('summary');
  const quizContent = document.getElementById('quiz-content');

  quizContent.classList.add('hidden');
  summaryEl.classList.remove('hidden');
  summaryEl.innerHTML =
    `<h2>Quiz Complete!</h2>` +
    `<p>You answered ${totalCorrect} out of ${totalQuestions} questions correctly.</p>` +
    `<p>Final score: ${Math.round((totalCorrect / totalQuestions) * 100)}%</p>` +
    `<button class="next-btn" type="button" id="restart-btn">Restart Quiz</button>`;

  document.getElementById('restart-btn').addEventListener('click', restartQuiz);
  quizComplete = true;
}

function restartQuiz() {
  const summaryEl = document.getElementById('summary');
  const quizContent = document.getElementById('quiz-content');

  summaryEl.classList.add('hidden');
  quizContent.classList.remove('hidden');

  roundIndex = 0;
  questionIndex = 0;
  roundScore = 0;
  totalCorrect = 0;
  answered = false;
  roundEnded = false;
  quizComplete = false;
  loadQuestion();
}
