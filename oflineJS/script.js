const quizData = {
    questions: [],
    currentQuestionIndex: 0,
    score: 0,
    settings: {
        amount: 10,
        difficulty: 'medium',
        category: '9'
    },
    userAnswers: [],
    categories: []
};

// داده سوالات آفلاین
const offlineQuestions = {
    '9': [
        {
            question: "پایتخت ایران چیست؟",
            correct_answer: "تهران",
            incorrect_answers: ["اصفهان", "شیراز", "تبریز"],
            category: "دانش عمومی",
            difficulty: "easy"
        },
        {
            question: "بزرگترین سیاره منظومه شمسی کدام است؟",
            correct_answer: "مشتری",
            incorrect_answers: ["زحل", "نپتون", "اورانوس"],
            category: "دانش عمومی",
            difficulty: "easy"
        },
        {
            question: "کدام یک از حیوانات زیر پستاندار نیست؟",
            correct_answer: "کبوتر",
            incorrect_answers: ["خفاش", "وال", "کانگورو"],
            category: "دانش عمومی",
            difficulty: "medium"
        },
        {
            question: "عنصر شیمیایی O نشانه کدام عنصر است؟",
            correct_answer: "اکسیژن",
            incorrect_answers: ["طلای سفید", "اسمیم", "اورانیوم"],
            category: "دانش عمومی",
            difficulty: "easy"
        },
        {
            question: "کدام کشور به کشور طلوع خورشید معروف است؟",
            correct_answer: "ژاپن",
            incorrect_answers: ["چین", "کره جنوبی", "هند"],
            category: "دانش عمومی",
            difficulty: "medium"
        },
        {
            question: "در کدام فصل زمین به خورشید نزدیک‌تر است؟",
            correct_answer: "زمستان",
            incorrect_answers: ["تابستان", "بهار", "پاییز"],
            category: "دانش عمومی",
            difficulty: "hard"
        },
        {
            question: "طولانی‌ترین رود جهان کدام است؟",
            correct_answer: "نیل",
            incorrect_answers: ["آمازون", "یانگتسه", "میسیسیپی"],
            category: "دانش عمومی",
            difficulty: "medium"
        },
        {
            question: "پرمصرف‌ترین نوشیدنی جهان پس از آب چیست؟",
            correct_answer: "چای",
            incorrect_answers: ["قهوه", "نوشابه", "آبمیوه"],
            category: "دانش عمومی",
            difficulty: "medium"
        },
        {
            question: "کدام سیاره به سیاره سرخ معروف است؟",
            correct_answer: "مریخ",
            incorrect_answers: ["زهره", "مشتری", "زحل"],
            category: "دانش عمومی",
            difficulty: "easy"
        },
        {
            question: "چه تعداد استخوان در بدن انسان بالغ وجود دارد؟",
            correct_answer: "۲۰۶",
            incorrect_answers: ["۱۹۸", "۲۱۵", "۱۸۷"],
            category: "دانش عمومی",
            difficulty: "hard"
        },
        {
            question: "کدام گزینه جزء قاره‌ها نیست؟",
            correct_answer: "گرینلند",
            incorrect_answers: ["آفریقا", "اروپا", "آسیا"],
            category: "دانش عمومی",
            difficulty: "medium"
        },
        {
            question: "واحد پول ژاپن چیست؟",
            correct_answer: "ین",
            incorrect_answers: ["دلار", "یورو", "پوند"],
            category: "دانش عمومی",
            difficulty: "easy"
        },
        {
            question: "بلندترین کوه جهان کدام است؟",
            correct_answer: "اورست",
            incorrect_answers: ["K2", "کنچن‌جونگا", "لهوتسه"],
            category: "دانش عمومی",
            difficulty: "easy"
        },
        {
            question: "کدام گزینه یک میوه نیست؟",
            correct_answer: "هویج",
            incorrect_answers: ["سیب", "موز", "پرتقال"],
            category: "دانش عمومی",
            difficulty: "easy"
        },
        {
            question: "چه تعداد رنگ در رنگین‌کمان وجود دارد؟",
            correct_answer: "۷",
            incorrect_answers: ["۵", "۶", "۸"],
            category: "دانش عمومی",
            difficulty: "easy"
        }
    ],
    '10': [
        {
            question: "نویسنده کتاب 'شازده کوچولو' کیست؟",
            correct_answer: "آنتوان دوسنت اگزوپری",
            incorrect_answers: ["ویکتور هوگو", "مارک تواین", "ارنست همینگوی"],
            category: "کتاب‌ها",
            difficulty: "easy"
        }
    ],
    '11': [
        {
            question: "کارگردان فیلم 'پدرخوانده' کیست؟",
            correct_answer: "فرانسیس فورد کوپولا",
            incorrect_answers: ["استیون اسپیلبرگ", "کوئنتین تارانتینو", "مارتین اسکورسیزی"],
            category: "فیلم",
            difficulty: "medium"
        }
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

// راه‌اندازی برنامه
document.addEventListener('DOMContentLoaded', function() {
    console.log('برنامه در حال راه‌اندازی...');
    initializeApp();
});

async function initializeApp() {
    console.log('مقداردهی اولیه برنامه...');

    // بررسی وجود عناصر ضروری
    if (!elements.buttons.start) {
        console.error(' دکمه شروع پیدا نشد!');
        return;
    }

    console.log(' همه عناصر DOM پیدا شدند');

    loadFromStorage();
    loadCategories(); // بارگذاری دسته‌بندی‌های آفلاین
    setupEventListeners();
    checkSavedQuiz();

    console.log(' برنامه با موفقیت راه‌اندازی شد');
}


function loadCategories() {
    console.log(' بارگذاری دسته‌بندی‌های آفلاین...');

    const categories = [
        {id: '9', name: 'دانش عمومی'},
        {id: '10', name: 'کتاب‌ها'},
        {id: '11', name: 'فیلم'},
        {id: '12', name: 'موسیقی'},
        {id: '17', name: 'علوم و طبیعت'},
        {id: '18', name: 'کامپیوتر'},
        {id: '19', name: 'ریاضیات'},
        {id: '20', name: 'اساطیر'},
        {id: '23', name: 'تاریخ'}
    ];


    elements.inputs.category.innerHTML = '';


    const defaultOption = document.createElement('option');
    defaultOption.value = 'any';
    defaultOption.textContent = 'هر دسته‌ای';
    elements.inputs.category.appendChild(defaultOption);


    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category.id;
        option.textContent = category.name;
        elements.inputs.category.appendChild(option);
    });

    console.log(` ${categories.length} دسته‌بندی بارگذاری شد`);

    // تنظیم دسته‌بندی ذخیره شده
    if (quizData.settings.category && quizData.settings.category !== 'any') {
        elements.inputs.category.value = quizData.settings.category;
    }
}

function setupEventListeners() {
    console.log(' تنظیم event listeners...');

    // دکمه شروع کوییز
    elements.buttons.start.addEventListener('click', function() {
        console.log('دکمه "شروع کوییز" کلیک شد');
        startNewQuiz();
    });

    // دکمه ادامه کوییز قبلی
    elements.buttons.continue.addEventListener('click', function() {
        console.log(' دکمه "ادامه کوییز" کلیک شد');
        continueQuiz();
    });

    // دکمه سوال بعدی
    elements.buttons.next.addEventListener('click', nextQuestion);

    // دکمه انصراف
    elements.buttons.quit.addEventListener('click', quitQuiz);

    // دکمه شروع دوباره
    elements.buttons.restart.addEventListener('click', restartQuiz);

    // دکمه بازگشت به صفحه اصلی
    elements.buttons.newQuiz.addEventListener('click', goToStart);

    // رویدادهای تغییر تنظیمات
    elements.inputs.count.addEventListener('change', saveSettings);
    elements.inputs.difficulty.addEventListener('change', saveSettings);
    elements.inputs.category.addEventListener('change', saveSettings);

    console.log(' همه event listeners تنظیم شدند');
}

// شروع کوییز جدید با داده‌های آفلاین
function startNewQuiz() {
    console.log('شروع کوییز جدید...');

    saveSettings();

    // بازنشانی داده‌ها
    quizData.questions = [];
    quizData.currentQuestionIndex = 0;
    quizData.score = 0;
    quizData.userAnswers = [];

    // تغییر وضعیت دکمه
    const startBtn = elements.buttons.start;
    const originalText = startBtn.textContent;
    startBtn.disabled = true;
    startBtn.textContent = ' در حال آماده‌سازی...';

    try {
        // دریافت سوالات آفلاین
        const questions = getOfflineQuestions();

        if (questions.length === 0) {
            throw new Error('سوالی برای دسته‌بندی انتخابی یافت نشد');
        }

        quizData.questions = questions;
        console.log(`${questions.length} سوال آماده شد`);

        saveToStorage();
        startQuiz();

    } catch (error) {
        console.error('خطا:', error);
        alert('خطا: ' + error.message + '\nلطفا دسته‌بندی دیگری انتخاب کنید.');
    } finally {
        startBtn.disabled = false;
        startBtn.textContent = originalText;
    }
}

// دریافت سوالات آفلاین
function getOfflineQuestions() {
    const { amount, difficulty, category } = quizData.settings;

    let availableQuestions = [];

    // اگر دسته خاصی انتخاب شده
    if (category !== 'any' && offlineQuestions[category]) {
        availableQuestions = [...offlineQuestions[category]];
    }
    // اگر "هر دسته‌ای" انتخاب شده
    else if (category === 'any') {
        Object.values(offlineQuestions).forEach(catQuestions => {
            availableQuestions = [...availableQuestions, ...catQuestions];
        });
    } else {
        // اگر دسته انتخابی در داده‌های آفلاین نیست
        availableQuestions = [...offlineQuestions['9']]; // پیش‌فرض: دانش عمومی
    }

    // فیلتر بر اساس سطح سختی
    if (difficulty !== 'any') {
        availableQuestions = availableQuestions.filter(q => q.difficulty === difficulty);
    }

    // اگر بعد از فیلتر سوالی نماند، همه سوالات را برگردان
    if (availableQuestions.length === 0) {
        availableQuestions = Object.values(offlineQuestions).flat();
    }

    // تصادفی‌سازی و انتخاب تعداد مورد نظر
    const shuffled = shuffleArray(availableQuestions);
    const selected = shuffled.slice(0, Math.min(amount, shuffled.length));

    return selected;
}

// تصادفی‌سازی آرایه
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

function continueQuiz() {
    console.log('ادامه کوییز قبلی...');
    showPage('quiz');
    displayQuestion();
    startTimer();
}

function startQuiz() {
    console.log('شروع کوییز...');
    showPage('quiz');
    displayQuestion();
    startTimer();
}

// نمایش سوال فعلی
function displayQuestion() {
    if (quizData.currentQuestionIndex >= quizData.questions.length) {
        showResults();
        return;
    }

    const currentQuestion = quizData.questions[quizData.currentQuestionIndex];

    // به‌روزرسانی اطلاعات صفحه
    elements.quiz.counter.textContent = `سوال ${quizData.currentQuestionIndex + 1}/${quizData.questions.length}`;
    elements.quiz.score.textContent = `امتیاز: ${quizData.score}`;
    elements.quiz.category.textContent = currentQuestion.category;
    elements.quiz.question.textContent = currentQuestion.question;

    // پاک کردن گزینه‌های قبلی
    elements.quiz.options.innerHTML = '';
    elements.quiz.feedback.textContent = '';
    elements.quiz.feedback.className = '';
    elements.buttons.next.disabled = true;

    // ایجاد گزینه‌های جدید
    createRandomizedOptions(currentQuestion);

    // ذخیره در localStorage
    saveToStorage();

    console.log(`نمایش سوال ${quizData.currentQuestionIndex + 1}`);
}

// ایجاد گزینه‌ها با چینش تصادفی
function createRandomizedOptions(question) {
    const options = [...question.incorrect_answers, question.correct_answer];

    // موقعیت تصادفی برای پاسخ صحیح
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

// انتخاب گزینه توسط کاربر
function selectOption(selected, button) {
    // غیرفعال کردن همه گزینه‌ها
    document.querySelectorAll('.option').forEach(opt => {
        opt.disabled = true;
        opt.style.cursor = 'not-allowed';
    });

    const currentQuestion = quizData.questions[quizData.currentQuestionIndex];
    const isCorrect = selected === currentQuestion.correct_answer;

    // ذخیره پاسخ کاربر
    quizData.userAnswers.push({
        question: currentQuestion.question,
        userAnswer: selected,
        correctAnswer: currentQuestion.correct_answer,
        isCorrect: isCorrect
    });

    // نمایش بازخورد
    if (isCorrect) {
        button.classList.add('correct');
        showFeedback('پاسخ شما صحیح است!', 'correct');
        quizData.score++;
        console.log(' پاسخ صحیح');
    } else {
        button.classList.add('incorrect');
        showFeedback(` پاسخ نادرست. پاسخ صحیح: ${currentQuestion.correct_answer}`, 'incorrect');

        // هایلایت کردن پاسخ صحیح
        document.querySelectorAll('.option').forEach(opt => {
            if (opt.textContent.includes(currentQuestion.correct_answer)) {
                opt.classList.add('correct');
            }
        });
        console.log(' پاسخ نادرست');
    }

    // فعال کردن دکمه سوال بعدی
    elements.buttons.next.disabled = false;

    // توقف تایمر
    clearInterval(timer);

    // ذخیره پیشرفت
    saveToStorage();
}

function showFeedback(message, type) {
    elements.quiz.feedback.textContent = message;
    elements.quiz.feedback.className = type;
}

// رفتن به سوال بعدی
function nextQuestion() {
    quizData.currentQuestionIndex++;
    console.log(` رفتن به سوال ${quizData.currentQuestionIndex + 1}`);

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
    console.log('نمایش نتایج...');
    showPage('result');

    const total = quizData.questions.length;
    const correct = quizData.score;
    const percentage = Math.round((correct / total) * 100);

    // به‌روزرسانی اطلاعات نتایج
    elements.result.finalScore.textContent = `امتیاز: ${correct}/${total}`;
    elements.result.correct.textContent = correct;
    elements.result.incorrect.textContent = total - correct;
    elements.result.total.textContent = total;

    // به‌روزرسانی دایره درصد
    updateScoreCircle(percentage);

    // نمایش مرور سوالات
    showQuestionsReview();

    // پاک کردن localStorage
    // clearStorage();

    console.log(`نتایج: ${correct}/${total} (${percentage}%)`);
}

function updateScoreCircle(percentage) {
    const circle = document.querySelector('.score-circle');
    circle.style.background = `conic-gradient(#667eea 0% ${percentage}%, #e2e8f0 ${percentage}% 100%)`;

    // انیمیشن عدد درصد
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
                ${answer.isCorrect ? 'صحیح' : ' نادرست'}
            </div>
        `;

        elements.result.list.appendChild(item);
    });
}

// مدیریت تایمر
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

    // تغییر رنگ بر اساس زمان باقی‌مانده
    if (timeLeft <= 5) {
        elements.quiz.timer.style.color = '#fc8181';
        elements.quiz.timer.style.fontWeight = 'bold';
    } else if (timeLeft <= 10) {
        elements.quiz.timer.style.color = '#f6ad55';
    } else {
        elements.quiz.timer.style.color = '#4a5568';
        elements.quiz.timer.style.fontWeight = 'normal';
    }
}

function resetTimer() {
    clearInterval(timer);
    timeLeft = 15;
    updateTimer();
}

function skipQuestion() {
    console.log('زمان سوال تمام شد');

    const question = quizData.questions[quizData.currentQuestionIndex];

    quizData.userAnswers.push({
        question: question.question,
        userAnswer: 'زمان تمام شد',
        correctAnswer: question.correct_answer,
        isCorrect: false
    });

    // غیرفعال کردن همه گزینه‌ها
    document.querySelectorAll('.option').forEach(opt => {
        opt.disabled = true;
        opt.style.cursor = 'not-allowed';
    });

    // نمایش پیام
    showFeedback(`زمان تمام شد! پاسخ صحیح: ${question.correct_answer}`, 'incorrect');

    // فعال کردن دکمه سوال بعدی
    elements.buttons.next.disabled = false;

    // هایلایت کردن پاسخ صحیح
    document.querySelectorAll('.option').forEach(opt => {
        if (opt.textContent.includes(question.correct_answer)) {
            opt.classList.add('correct');
        }
    });

    saveToStorage();
}

function quitQuiz() {
    if (confirm('آیا مطمئن هستید که می‌خواهید کوییز را ترک کنید؟\nپیشرفت شما ذخیره خواهد شد.')) {
        saveToStorage();
        showPage('start');
    }
}

function restartQuiz() {
    if (confirm('آیا مطمئن هستید که می‌خواهید کوییز را از اول شروع کنید؟')) {
        quizData.currentQuestionIndex = 0;
        quizData.score = 0;
        quizData.userAnswers = [];
        startQuiz();
    }
}

function goToStart() {
    showPage('start');
}

function showPage(pageName) {
    console.log(`تغییر صفحه به: ${pageName}`);

    // مخفی کردن همه صفحات
    Object.values(elements.pages).forEach(page => {
        page.classList.remove('active');
    });

    // نمایش صفحه مورد نظر
    const targetPage = elements.pages[pageName];
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

// مدیریت ذخیره‌سازی
function saveSettings() {
    quizData.settings = {
        amount: parseInt(elements.inputs.count.value) || 10,
        difficulty: elements.inputs.difficulty.value || 'medium',
        category: elements.inputs.category.value || 'any'
    };

    console.log(' ذخیره تنظیمات:', quizData.settings);
    saveToStorage();
}

function saveToStorage() {
    try {
        localStorage.setItem('quizData', JSON.stringify(quizData));
        console.log(' داده‌ها ذخیره شدند');
    } catch (error) {
        console.error(' خطا در ذخیره‌سازی:', error);
    }
}

function loadFromStorage() {
    try {
        const saved = localStorage.getItem('quizData');
        if (saved) {
            const data = JSON.parse(saved);

            quizData.questions = data.questions || [];
            quizData.currentQuestionIndex = data.currentQuestionIndex || 0;
            quizData.score = data.score || 0;
            quizData.userAnswers = data.userAnswers || [];
            quizData.settings = data.settings || quizData.settings;

            console.log('داده‌های ذخیره شده بازیابی شدند');
        }
    } catch (error) {
        console.error(' خطا در بارگذاری داده‌های ذخیره شده:', error);
    }
}

function checkSavedQuiz() {
    if (quizData.questions.length > 0 && quizData.currentQuestionIndex < quizData.questions.length) {
        elements.buttons.continue.style.display = 'block';
        console.log(' کوییز ذخیره شده برای ادامه موجود است');
    }
}

function clearStorage() {
    localStorage.removeItem('quizData');
    console.log(' داده‌های localStorage پاک شدند');
}