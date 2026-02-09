const quizData = {
    questions: [],
    currentQuestionIndex: 0,
    score: 0,
    settings: { amount: 10, difficulty: 'medium', category: 'any' },
    userAnswers: []
};

const elements = {
    startPage: document.getElementById('start-page'),
    quizPage: document.getElementById('quiz-page'),
    resultPage: document.getElementById('result-page'),
    startBtn: document.getElementById('start-btn'),
    continueBtn: document.getElementById('continue-btn'),
    nextBtn: document.getElementById('next-btn'),
    optionsContainer: document.getElementById('options-container'),
    questionText: document.getElementById('question-text'),
    timer: document.getElementById('timer'),
    category: document.getElementById('category'),
    questionCount: document.getElementById('question-count'),
    difficulty: document.getElementById('difficulty'),
    categoryTitle: document.getElementById('category-title'),
    questionCounter: document.getElementById('question-counter'),
    scoreCounter: document.getElementById('score-counter'),
    feedback: document.getElementById('feedback'),
    finalScore: document.getElementById('final-score'),
    scorePercentage: document.getElementById('score-percentage'),
    correctAnswers: document.getElementById('correct-answers'),
    incorrectAnswers: document.getElementById('incorrect-answers'),
    totalQuestions: document.getElementById('total-questions'),
    questionsList: document.getElementById('questions-list'),
    hsList: document.getElementById('high-scores-list'),
    hsContainer: document.getElementById('high-scores-container')
};

let timerInterval;
let timeLeft = 15;

document.addEventListener('DOMContentLoaded', () => {
    initCategories();
    loadSession();
    renderHighScores();
    setupEvents();
});

function setupEvents() {
    elements.startBtn.addEventListener('click', startNewGame);
    elements.continueBtn.addEventListener('click', resumeGame);
    elements.nextBtn.addEventListener('click', () => { quizData.currentQuestionIndex++; showQuestion(); });
    document.getElementById('quit-btn').addEventListener('click', () => { if(confirm('خارج می‌شوید؟ پیشرفت شما ذخیره نمی‌شود.')) location.reload(); });
    document.getElementById('restart-btn').addEventListener('click', () => { quizData.currentQuestionIndex = 0; quizData.score = 0; quizData.userAnswers = []; showQuestion(); });
    document.getElementById('new-quiz-btn').addEventListener('click', () => { localStorage.removeItem('quizSession'); location.reload(); });
}

function initCategories() {
    const cats = [
        { id: 9, name: 'دانش عمومی' }, { id: 10, name: 'کتاب' },
        { id: 21, name: 'ورزش' }, { id: 23, name: 'تاریخ' }, { id: 27, name: 'حیوانات' }
    ];
    elements.category.innerHTML = '<option value="any">همه دسته‌بندی‌ها</option>' +
        cats.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
}

async function startNewGame() {
    quizData.settings = { amount: elements.questionCount.value, difficulty: elements.difficulty.value, category: elements.category.value };
    elements.startBtn.disabled = true;
    elements.startBtn.textContent = 'در حال دریافت سوالات...';

    try {
        const url = `https://opentdb.com/api.php?amount=${quizData.settings.amount}&difficulty=${quizData.settings.difficulty !== 'any' ? quizData.settings.difficulty : ''}&category=${quizData.settings.category !== 'any' ? quizData.settings.category : ''}&type=multiple`;
        const res = await fetch(url);
        const data = await res.json();

        if (data.response_code !== 0) throw new Error('سوالی یافت نشد! تنظیمات را تغییر دهید.');

        quizData.questions = data.results.map(q => ({
            question: decode(q.question),
            correct: decode(q.correct_answer),
            options: shuffle([...q.incorrect_answers.map(decode), decode(q.correct_answer)]),
            catName: q.category
        }));

        quizData.currentQuestionIndex = 0;
        quizData.score = 0;
        quizData.userAnswers = [];
        showPage('quiz');
        showQuestion();
    } catch (e) {
        alert(e.message);
    } finally {
        elements.startBtn.disabled = false;
        elements.startBtn.textContent = 'شروع کوییز جدید';
    }
}

function showQuestion() {
    if (quizData.currentQuestionIndex >= quizData.questions.length) return endBatch();

    const q = quizData.questions[quizData.currentQuestionIndex];
    elements.questionText.textContent = q.question;
    elements.categoryTitle.textContent = q.catName;
    elements.questionCounter.textContent = `سوال ${quizData.currentQuestionIndex + 1}/${quizData.questions.length}`;
    elements.scoreCounter.textContent = `امتیاز: ${quizData.score}`;
    elements.nextBtn.disabled = true;
    elements.feedback.style.display = 'none';

    elements.optionsContainer.innerHTML = q.options.map((opt, i) => `
        <button class="option" onclick="checkAnswer('${opt.replace(/'/g, "\\'")}', this)">
            <span class="option-text">${opt}</span>
            <span class="option-label">${['الف','ب','ج','د'][i]}</span>
        </button>
    `).join('');

    startTimer();
    saveSession();
}

function checkAnswer(selected, btn) {
    clearInterval(timerInterval);
    const q = quizData.questions[quizData.currentQuestionIndex];
    const isCorrect = selected === q.correct;

    document.querySelectorAll('.option').forEach(b => b.disabled = true);

    if (isCorrect) {
        btn.classList.add('correct');
        quizData.score++;
        showFeedback('پاسخ صحیح بود!', 'correct');
    } else {
        btn.classList.add('incorrect');
        showFeedback(`نادرست. پاسخ صحیح: ${q.correct}`, 'incorrect');
        highlightCorrect(q.correct);
    }

    quizData.userAnswers.push({ q: q.question, user: selected, correct: q.correct, isCorrect });
    elements.nextBtn.disabled = false;
}

function highlightCorrect(correct) {
    document.querySelectorAll('.option').forEach(b => {
        if (b.querySelector('.option-text').textContent === correct) b.classList.add('correct');
    });
}

function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 15;
    elements.timer.textContent = timeLeft;
    elements.timer.style.color = '#667eea';
    timerInterval = setInterval(() => {
        timeLeft--;
        elements.timer.textContent = timeLeft;
        if (timeLeft <= 5) elements.timer.style.color = '#fc8181';
        if (timeLeft <= 0) { clearInterval(timerInterval); checkAnswer('زمان تمام شد', {classList: {add: ()=>{}}}); }
    }, 1000);
}

function endBatch() {
    showPage('result');
    const total = quizData.questions.length;
    const percent = Math.round((quizData.score / total) * 100);

    elements.scorePercentage.textContent = percent + '%';
    elements.finalScore.textContent = `امتیاز: ${quizData.score}/${total}`;
    elements.correctAnswers.textContent = quizData.score;
    elements.incorrectAnswers.textContent = total - quizData.score;
    elements.totalQuestions.textContent = total;
    document.querySelector('.score-circle').style.background = `conic-gradient(#667eea ${percent}%, #e2e8f0 0)`;

    elements.questionsList.innerHTML = quizData.userAnswers.map(a => `
        <div class="question-item ${a.isCorrect ? 'correct' : 'incorrect'}">
            <p><strong>سوال:</strong> ${a.q}</p>
            <p>پاسخ شما: ${a.user} | صحیح: ${a.correct}</p>
        </div>
    `).join('');

    addHighScore(quizData.score, total);
    localStorage.removeItem('quizSession');
}

// ذخیره سازی
function saveSession() { localStorage.setItem('quizSession', JSON.stringify(quizData)); }
function loadSession() {
    const saved = localStorage.getItem('quizSession');
    if (saved) {
        Object.assign(quizData, JSON.parse(saved));
        if (quizData.questions.length > 0) elements.continueBtn.style.display = 'block';
    }
}
function resumeGame() { showPage('quiz'); showQuestion(); }

function addHighScore(score, total) {
    const list = JSON.parse(localStorage.getItem('quizScores')) || [];
    list.unshift({ score, total, date: new Date().toLocaleDateString('fa-IR') });
    localStorage.setItem('quizScores', JSON.stringify(list.slice(0, 5)));
    renderHighScores();
}

function renderHighScores() {
    const list = JSON.parse(localStorage.getItem('quizScores')) || [];
    if (list.length > 0) {
        elements.hsContainer.style.display = 'block';
        elements.hsList.innerHTML = list.map(s => `
            <li class="high-score-item">
                <span>امتیاز: <strong>${s.score}/${s.total}</strong></span>
                <span>تاریخ: ${s.date}</span>
            </li>
        `).join('');
    }
}

// ابزارها
function decode(h) { const t = document.createElement("textarea"); t.innerHTML = h; return t.value; }
function shuffle(a) { return a.sort(() => Math.random() - 0.5); }
function showPage(n) { document.querySelectorAll('.page').forEach(p => p.classList.remove('active')); elements[n + 'Page'].classList.add('active'); }
function showFeedback(m, t) { elements.feedback.textContent = m; elements.feedback.className = `feedback ${t}`; elements.feedback.style.display = 'block'; }