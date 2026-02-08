const quizData = {
    questions: [],
    currentQuestionIndex: 0,
    score: 0,
    settings: {
        amount: 10,
        difficulty: 'medium',
        category: 'art-history'
    },
    userAnswers: []
};

const categories = {
    'art-history': 'تاریخ هنر',
    'graphics-advertising': 'گرافیک و تبلیغات',
    'architecture-civilization': 'معماری و تمدن'
};

const questionsDB = {
    'art-history': [
        { q: "نقاشی 'شب پرستاره' اثر کیست؟", a: "ونسان ون گوگ", w: ["پابلو پیکاسو", "لئوناردو داوینچی", "کلود مونه"], d: "medium" },
        { q: "دوره رنسانس در کجا آغاز شد؟", a: "ایتالیا", w: ["فرانسه", "آلمان", "انگلستان"], d: "easy" },
        { q: "مشهورترین اثر میکل آنژ چیست؟", a: "آفرینش آدم", w: ["شام آخر", "مونالیزا", "نگهبانان شب"], d: "medium" },
        { q: "کدام اثر متعلق به داوینچی نیست؟", a: "سقوط ایکاروس", w: ["مونالیزا", "شام آخر", "مرد ویتروویوسی"], d: "hard" },
        { q: "سبک امپرسیونیسم در کدام قرن بود؟", a: "قرن نوزدهم", w: ["قرن هجدهم", "قرن هفدهم", "قرن بیستم"], d: "medium" }
    ],

    'graphics-advertising': [
        { q: "RGB مخفف چیست؟", a: "قرمز، سبز، آبی", w: ["قرمز، زرد، آبی", "قرمز، سبز، سیاه", "قرمز، خاکستری، آبی"], d: "easy" },
        { q: "نرم‌افزار طراحی وکتور Adobe چیست؟", a: "Illustrator", w: ["Photoshop", "InDesign", "XD"], d: "easy" },
        { q: "اصطلاح 'لوگو' از کدام زبان است؟", a: "یونانی", w: ["لاتین", "فرانسوی", "آلمانی"], d: "medium" },
        { q: "کدام اصل طراحی گرافیک نیست؟", a: "تصادفی بودن", w: ["تعادل", "کنتراست", "تکرار"], d: "easy" },
        { q: "USP در تبلیغات چیست؟", a: "مزیت فروش منحصربفرد", w: ["طرح فروش یکپارچه", "استراتژی ویژه", "طرح خدمات"], d: "medium" }
    ],

    'architecture-civilization': [
        { q: "کدام تمدن اهرام مصر را ساخت؟", a: "مصریان باستان", w: ["یونانیان", "رومیان", "بابلیان"], d: "easy" },
        { q: "معروفترین معبد یونان چیست؟", a: "پارتنون", w: ["معبد زئوس", "اپیداروس", "آکروپولیس"], d: "easy" },
        { q: "سبک گوتیک در کدام دوره بود؟", a: "قرون وسطی", w: ["رنسانس", "باروک", "نئوکلاسیک"], d: "medium" },
        { q: "معمار 'ساگارادا فامیلیا' کیست؟", a: "آنتونی گائودی", w: ["فرانک لوید رایت", "لوکوربوزیه", "اسکار نیمایر"], d: "medium" },
        { q: "تمدن مایا در کجا بود؟", a: "آمریکای مرکزی", w: ["آمریکای جنوبی", "آسیای شرقی", "آفریقای شمالی"], d: "medium" }
    ]
};

const elements = {
    pages: {
        start: document.getElementById('start-page'),
        quiz: document.getElementById('quiz-page'),
        result: document.getElementById('result-page')
    },
    inputs: {
        count: document.getElementById('question-count'),
        difficulty: document.getElementById('difficulty'),
        category: document.getElementById('category')
    },
    buttons: {
        start: document.getElementById('start-btn'),
        continue: document.getElementById('continue-btn'),
        next: document.getElementById('next-btn'),
        quit: document.getElementById('quit-btn'),
        restart: document.getElementById('restart-btn'),
        newQuiz: document.getElementById('new-quiz-btn')
    },
    quiz: {
        counter: document.getElementById('question-counter'),
        score: document.getElementById('score-counter'),
        timer: document.getElementById('timer'),
        category: document.getElementById('category-title'),
        question: document.getElementById('question-text'),
        options: document.getElementById('options-container'),
        feedback: document.getElementById('feedback')
    },
    result: {
        finalScore: document.getElementById('final-score'),
        percentage: document.getElementById('score-percentage'),
        correct: document.getElementById('correct-answers'),
        incorrect: document.getElementById('incorrect-answers'),
        total: document.getElementById('total-questions'),
        list: document.getElementById('questions-list')
    }
};

let timer;
let timeLeft = 15;

document.addEventListener('DOMContentLoaded', init);

function init() {
    loadFromStorage();
    setupEvents();
    checkSavedQuiz();
}

function setupEvents() {
    elements.buttons.start.addEventListener('click', startNewQuiz);
    elements.buttons.continue.addEventListener('click', continueQuiz);
    elements.buttons.next.addEventListener('click', nextQuestion);
    elements.buttons.quit.addEventListener('click', quitQuiz);
    elements.buttons.restart.addEventListener('click', restartQuiz);
    elements.buttons.newQuiz.addEventListener('click', goToStart);

    elements.inputs.count.addEventListener('change', saveSettings);
    elements.inputs.difficulty.addEventListener('change', saveSettings);
    elements.inputs.category.addEventListener('change', saveSettings);
}

// شروع کوییز جدید
function startNewQuiz() {
    saveSettings();

    quizData.questions = [];
    quizData.currentQuestionIndex = 0;
    quizData.score = 0;
    quizData.userAnswers = [];

    const { category, amount, difficulty } = quizData.settings;
    let questions = [...questionsDB[category]];

    if (difficulty !== 'any') {
        questions = questions.filter(q => q.d === difficulty);
    }

    if (questions.length < amount) {
        questions = [...questionsDB[category]];
    }

    quizData.questions = shuffleArray(questions).slice(0, amount);
    saveToStorage();
    startQuiz();
}

function continueQuiz() {
    showPage('quiz');
    showQuestion();
    startTimer();
}

function startQuiz() {
    showPage('quiz');
    showQuestion();
    startTimer();
}

// نمایش سوال
function showQuestion() {
    if (quizData.currentQuestionIndex >= quizData.questions.length) {
        showResults();
        return;
    }

    const q = quizData.questions[quizData.currentQuestionIndex];

    elements.quiz.counter.textContent = `سوال ${quizData.currentQuestionIndex + 1}/${quizData.questions.length}`;
    elements.quiz.score.textContent = `امتیاز: ${quizData.score}`;
    elements.quiz.category.textContent = categories[quizData.settings.category];
    elements.quiz.question.textContent = q.q;

    elements.quiz.options.innerHTML = '';
    elements.quiz.feedback.textContent = '';
    elements.quiz.feedback.className = '';
    elements.buttons.next.disabled = true;

    createOptions(q);
    saveToStorage();
}

// ایجاد گزینه‌ها
function createOptions(question) {
    const options = [...question.w, question.a];
    shuffleArray(options);

    const labels = ['الف', 'ب', 'ج', 'د'];

    options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option';
        btn.innerHTML = `<span>${option}</span><span class="option-label">${labels[index]}</span>`;
        btn.addEventListener('click', () => selectOption(option, btn));
        elements.quiz.options.appendChild(btn);
    });
}

// انتخاب گزینه
function selectOption(selected, button) {
    document.querySelectorAll('.option').forEach(opt => {
        opt.disabled = true;
        opt.style.cursor = 'not-allowed';
    });

    const question = quizData.questions[quizData.currentQuestionIndex];
    const isCorrect = selected === question.a;

    quizData.userAnswers.push({
        question: question.q,
        userAnswer: selected,
        correctAnswer: question.a,
        isCorrect: isCorrect
    });

    if (isCorrect) {
        button.classList.add('correct');
        showFeedback('✅ پاسخ صحیح است!', 'correct');
        quizData.score++;
    } else {
        button.classList.add('incorrect');
        showFeedback(`❌ پاسخ نادرست. صحیح: ${question.a}`, 'incorrect');

        document.querySelectorAll('.option').forEach(opt => {
            if (opt.textContent.includes(question.a)) {
                opt.classList.add('correct');
            }
        });
    }

    elements.buttons.next.disabled = false;
    clearInterval(timer);
    saveToStorage();
}

function showFeedback(message, type) {
    elements.quiz.feedback.textContent = message;
    elements.quiz.feedback.className = type;
}

// سوال بعدی
function nextQuestion() {
    quizData.currentQuestionIndex++;

    if (quizData.currentQuestionIndex < quizData.questions.length) {
        resetTimer();
        showQuestion();
        startTimer();
    } else {
        showResults();
    }
}

// نمایش نتایج
function showResults() {
    showPage('result');

    const total = quizData.questions.length;
    const correct = quizData.score;
    const percentage = Math.round((correct / total) * 100);

    elements.result.finalScore.textContent = `امتیاز: ${correct}/${total}`;
    elements.result.correct.textContent = correct;
    elements.result.incorrect.textContent = total - correct;
    elements.result.total.textContent = total;

    updateScoreCircle(percentage);
    showQuestionsReview();
    clearStorage();
}

function updateScoreCircle(percentage) {
    const circle = document.querySelector('.score-circle');
    circle.style.background = `conic-gradient(#667eea 0% ${percentage}%, #e2e8f0 ${percentage}% 100%)`;

    animateNumber(0, percentage, elements.result.percentage);
}

function animateNumber(start, end, element) {
    const duration = 1000;
    const steps = 20;
    const stepTime = duration / steps;
    const increment = (end - start) / steps;
    let current = start;
    let step = 0;

    const interval = setInterval(() => {
        step++;
        current = Math.round(start + (increment * step));

        if (step >= steps || current >= end) {
            current = end;
            clearInterval(interval);
        }

        element.textContent = `${current}٪`;
    }, stepTime);
}

function showQuestionsReview() {
    elements.result.list.innerHTML = '';

    quizData.userAnswers.forEach((answer, index) => {
        const item = document.createElement('div');
        item.className = `question-item ${answer.isCorrect ? 'correct' : 'incorrect'}`;

        item.innerHTML = `
            <p><strong>${index + 1}. ${answer.question}</strong></p>
            <p>پاسخ شما: ${answer.userAnswer}</p>
            <p>پاسخ صحیح: ${answer.correctAnswer}</p>
            <div class="status ${answer.isCorrect ? 'correct' : 'incorrect'}">
                ${answer.isCorrect ? '✅ صحیح' : '❌ نادرست'}
            </div>
        `;

        elements.result.list.appendChild(item);
    });
}

// تایمر
function startTimer() {
    timeLeft = 15;
    updateTimer();

    timer = setInterval(() => {
        timeLeft--;
        updateTimer();

        if (timeLeft <= 0) {
            clearInterval(timer);
            skipQuestion();
        }
    }, 1000);
}

function updateTimer() {
    elements.quiz.timer.textContent = `${timeLeft}`;
    elements.quiz.timer.style.color = timeLeft <= 5 ? '#fc8181' : timeLeft <= 10 ? '#f6ad55' : '#4a5568';
}

function resetTimer() {
    clearInterval(timer);
    timeLeft = 15;
    updateTimer();
}

function skipQuestion() {
    const question = quizData.questions[quizData.currentQuestionIndex];

    quizData.userAnswers.push({
        question: question.q,
        userAnswer: 'زمان تمام شد',
        correctAnswer: question.a,
        isCorrect: false
    });

    document.querySelectorAll('.option').forEach(opt => {
        opt.disabled = true;
        opt.style.cursor = 'not-allowed';
    });

    showFeedback(`زمان تمام شد! صحیح: ${question.a}`, 'incorrect');
    elements.buttons.next.disabled = false;

    document.querySelectorAll('.option').forEach(opt => {
        if (opt.textContent.includes(question.a)) {
            opt.classList.add('correct');
        }
    });
}

// ناوبری
function quitQuiz() {
    if (confirm('کوییز را ترک کنید؟ پیشرفت ذخیره می‌شود.')) {
        saveToStorage();
        showPage('start');
    }
}

function restartQuiz() {
    if (confirm('کوییز را از اول شروع کنید؟')) {
        quizData.currentQuestionIndex = 0;
        quizData.score = 0;
        quizData.userAnswers = [];
        clearStorage();
        startQuiz();
    }
}

function goToStart() {
    showPage('start');
}

// نمایش صفحه
function showPage(pageName) {
    Object.values(elements.pages).forEach(page => page.classList.remove('active'));
    elements.pages[pageName].classList.add('active');
}

// ذخیره‌سازی
function saveSettings() {
    quizData.settings = {
        amount: parseInt(elements.inputs.count.value),
        difficulty: elements.inputs.difficulty.value,
        category: elements.inputs.category.value
    };
    saveToStorage();
}

function saveToStorage() {
    localStorage.setItem('quizData', JSON.stringify(quizData));
}

function loadFromStorage() {
    const saved = localStorage.getItem('quizData');
    if (saved) {
        const data = JSON.parse(saved);
        Object.assign(quizData, data);

        elements.inputs.count.value = quizData.settings.amount;
        elements.inputs.difficulty.value = quizData.settings.difficulty;
        elements.inputs.category.value = quizData.settings.category;
    }
}

function checkSavedQuiz() {
    if (quizData.questions.length > 0 && quizData.currentQuestionIndex < quizData.questions.length) {
        elements.buttons.continue.style.display = 'block';
    }
}

function clearStorage() {
    localStorage.removeItem('quizData');
}

// ابزار کمکی
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}