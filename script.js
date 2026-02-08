const quizData = {
    questions: [],
    currentQuestionIndex: 0,
    score: 0,
    settings: {
        amount: 10,
        difficulty: 'medium',
        category: 'any'
    },
    userAnswers: [],
    categories: []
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

// راه‌اندازی برنامه
document.addEventListener('DOMContentLoaded', initializeApp);

async function initializeApp() {
    loadFromStorage();
    await fetchCategories(); // بارگذاری دسته‌بندی‌ها از API
    setupEventListeners();
    checkSavedQuiz();
}

// دریافت دسته‌بندی‌ها از API
async function fetchCategories() {
    try {
        const response = await fetch('https://opentdb.com/api_category.php');
        const data = await response.json();

        if (data.trivia_categories && data.trivia_categories.length > 0) {
            quizData.categories = data.trivia_categories;

            elements.inputs.category.innerHTML = '<option value="any">هر دسته‌ای</option>';

            quizData.categories.forEach(category => {
                const option = document.createElement('option');
                option.value = category.id;
                option.textContent = category.name;
                elements.inputs.category.appendChild(option);
            });

            // تنظیم دسته‌بندی ذخیره شده
            if (quizData.settings.category !== 'any') {
                elements.inputs.category.value = quizData.settings.category;
            }
        }
    } catch (error) {
        console.error('خطا در دریافت دسته‌بندی‌ها:', error);
        alert('خطا در بارگذاری دسته‌بندی‌ها. لطفا صفحه را رفرش کنید.');
    }
}

function setupEventListeners() {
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

// شروع کوییز جدید با API
async function startNewQuiz() {
    saveSettings();

    quizData.questions = [];
    quizData.currentQuestionIndex = 0;
    quizData.score = 0;
    quizData.userAnswers = [];

    elements.buttons.start.disabled = true;
    elements.buttons.start.textContent = 'در حال بارگذاری...';

    try {
        // دریافت سوالات از API
        const questions = await fetchQuestions();

        if (questions.length === 0) {
            throw new Error('سوالی یافت نشد. لطفا تنظیمات را تغییر دهید.');
        }

        quizData.questions = questions;
        saveToStorage();
        startQuiz();

    } catch (error) {
        console.error('خطا:', error);
        alert(error.message || 'خطا در دریافت سوالات. لطفا دوباره تلاش کنید.');
    } finally {
        // بازگرداندن دکمه به حالت عادی
        elements.buttons.start.disabled = false;
        elements.buttons.start.textContent = 'شروع کوییز';
    }
}

// دریافت سوالات از API
async function fetchQuestions() {
    const { amount, difficulty, category } = quizData.settings;

    // ساخت URL API
    let apiUrl = `https://opentdb.com/api.php?amount=${amount}&type=multiple`;

    if (difficulty !== 'any') {
        apiUrl += `&difficulty=${difficulty}`;
    }

    if (category !== 'any') {
        apiUrl += `&category=${category}`;
    }

    console.log('دریافت سوالات از:', apiUrl);

    const response = await fetch(apiUrl);
    const data = await response.json();

    // بررسی خطاهای API
    if (data.response_code === 1) {
        throw new Error('سوال کافی در این دسته‌بندی یافت نشد');
    } else if (data.response_code === 2) {
        throw new Error('پارامترهای API نامعتبر هستند');
    } else if (data.response_code === 3) {
        throw new Error('توکن نشست منقضی شده است');
    } else if (data.response_code === 4) {
        throw new Error('نتایج کافی برای این درخواست وجود ندارد');
    } else if (data.response_code !== 0) {
        throw new Error('خطای ناشناخته از API');
    }

    // پردازش سوالات دریافتی
    return data.results.map(processQuestion);
}

function processQuestion(question) {
    return {
        question: decodeHtml(question.question),
        correct_answer: decodeHtml(question.correct_answer),
        incorrect_answers: question.incorrect_answers.map(decodeHtml),
        category: question.category
    };
}

function decodeHtml(text) {
    const textarea = document.createElement('textarea');
    textarea.innerHTML = text;
    return textarea.value;
}

function continueQuiz() {
    showPage('quiz');
    displayQuestion();
    startTimer();
}

function startQuiz() {
    showPage('quiz');
    displayQuestion();
    startTimer();
}

// نمایش سوال
function displayQuestion() {
    if (quizData.currentQuestionIndex >= quizData.questions.length) {
        showResults();
        return;
    }

    const currentQuestion = quizData.questions[quizData.currentQuestionIndex];

    elements.quiz.counter.textContent = `سوال ${quizData.currentQuestionIndex + 1}/${quizData.questions.length}`;
    elements.quiz.score.textContent = `امتیاز: ${quizData.score}`;
    elements.quiz.category.textContent = currentQuestion.category;
    elements.quiz.question.textContent = currentQuestion.question;

    elements.quiz.options.innerHTML = '';
    elements.quiz.feedback.textContent = '';
    elements.quiz.feedback.className = '';
    elements.buttons.next.disabled = true;

    createRandomizedOptions(currentQuestion);
    saveToStorage();
}

// ایجاد گزینه‌ها با چینش تصادفی
function createRandomizedOptions(question) {
    const options = [...question.incorrect_answers, question.correct_answer];

    // ایجاد موقعیت تصادفی برای پاسخ صحیح
    const correctPosition = Math.floor(Math.random() * 4);
    const shuffledIncorrect = shuffleArray([...question.incorrect_answers]);

    const finalOptions = [];
    let incorrectIndex = 0;

    for (let i = 0; i < 4; i++) {
        if (i === correctPosition) {
            finalOptions.push(question.correct_answer);
        } else {
            finalOptions.push(shuffledIncorrect[incorrectIndex]);
            incorrectIndex++;
        }
    }

    const labels = ['الف', 'ب', 'ج', 'د'];

    finalOptions.forEach((option, index) => {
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

    const currentQuestion = quizData.questions[quizData.currentQuestionIndex];
    const isCorrect = selected === currentQuestion.correct_answer;

    quizData.userAnswers.push({
        question: currentQuestion.question,
        userAnswer: selected,
        correctAnswer: currentQuestion.correct_answer,
        isCorrect: isCorrect
    });

    if (isCorrect) {
        button.classList.add('correct');
        showFeedback('✅ پاسخ صحیح است!', 'correct');
        quizData.score++;
    } else {
        button.classList.add('incorrect');
        showFeedback(`❌ پاسخ نادرست. صحیح: ${currentQuestion.correct_answer}`, 'incorrect');

        document.querySelectorAll('.option').forEach(opt => {
            if (opt.textContent.includes(currentQuestion.correct_answer)) {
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
        displayQuestion();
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
        question: question.question,
        userAnswer: 'زمان تمام شد',
        correctAnswer: question.correct_answer,
        isCorrect: false
    });

    document.querySelectorAll('.option').forEach(opt => {
        opt.disabled = true;
        opt.style.cursor = 'not-allowed';
    });

    showFeedback(`زمان تمام شد! صحیح: ${question.correct_answer}`, 'incorrect');
    elements.buttons.next.disabled = false;

    document.querySelectorAll('.option').forEach(opt => {
        if (opt.textContent.includes(question.correct_answer)) {
            opt.classList.add('correct');
        }
    });

    saveToStorage();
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
        try {
            const data = JSON.parse(saved);
            Object.assign(quizData, data);

            elements.inputs.count.value = quizData.settings.amount;
            elements.inputs.difficulty.value = quizData.settings.difficulty;
            if (quizData.settings.category) {
                elements.inputs.category.value = quizData.settings.category;
            }
        } catch (error) {
            console.error('خطا در بارگذاری داده‌های ذخیره شده:', error);
        }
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

// ابزار کمکی - تصادفی‌سازی آرایه
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}