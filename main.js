// Quiz Data
const quizQuestions = [
    {
        question: "How often does your family pray together or engage in spiritual activities?",
        options: [
            { text: "Daily", score: 10 },
            { text: "Few times a week", score: 7 },
            { text: "Occasionally", score: 4 },
            { text: "Rarely or never", score: 1 }
        ]
    },
    {
        question: "How would you describe communication in your family?",
        options: [
            { text: "Open, respectful, and frequent", score: 10 },
            { text: "Good but sometimes challenging", score: 7 },
            { text: "Limited or often difficult", score: 4 },
            { text: "Poor or filled with conflict", score: 1 }
        ]
    },
    {
        question: "How do family members handle disagreements?",
        options: [
            { text: "With patience, forgiveness, and understanding", score: 10 },
            { text: "Usually resolve through discussion", score: 7 },
            { text: "Often avoid or escalate conflicts", score: 4 },
            { text: "Hold grudges and resentment builds", score: 1 }
        ]
    },
    {
        question: "How clear are family roles and responsibilities?",
        options: [
            { text: "Well-defined and balanced", score: 10 },
            { text: "Generally understood but flexible", score: 7 },
            { text: "Sometimes unclear or disputed", score: 4 },
            { text: "Confusing or constantly changing", score: 1 }
        ]
    },
    {
        question: "How often do you express gratitude and appreciation to family members?",
        options: [
            { text: "Daily and sincerely", score: 10 },
            { text: "Regularly but could improve", score: 7 },
            { text: "Occasionally", score: 4 },
            { text: "Rarely or never", score: 1 }
        ]
    },
    {
        question: "How does your family balance material pursuits with spiritual growth?",
        options: [
            { text: "Spiritual growth is our priority", score: 10 },
            { text: "Good balance between both", score: 7 },
            { text: "Often prioritize material needs", score: 4 },
            { text: "Material pursuits dominate our lives", score: 1 }
        ]
    },
    {
        question: "How connected do family members feel to Islamic values and teachings?",
        options: [
            { text: "Strongly connected and practicing", score: 10 },
            { text: "Connected but still growing", score: 7 },
            { text: "Somewhat disconnected", score: 4 },
            { text: "Largely disconnected from Islamic values", score: 1 }
        ]
    },
    {
        question: "How do parents lead by example in your family?",
        options: [
            { text: "Consistently demonstrate Islamic values", score: 10 },
            { text: "Generally good role models", score: 7 },
            { text: "Sometimes inconsistent", score: 4 },
            { text: "Poor example or absent leadership", score: 1 }
        ]
    },
    {
        question: "How does your family handle external influences (social media, peer pressure)?",
        options: [
            { text: "United in maintaining Islamic values", score: 10 },
            { text: "Discuss and navigate challenges together", score: 7 },
            { text: "Sometimes struggle with negative influences", score: 4 },
            { text: "Often divided by external pressures", score: 1 }
        ]
    },
    {
        question: "How hopeful are you about your family's future unity and happiness?",
        options: [
            { text: "Very hopeful and confident", score: 10 },
            { text: "Generally optimistic", score: 7 },
            { text: "Uncertain about the future", score: 4 },
            { text: "Pessimistic about family unity", score: 1 }
        ]
    }
];

// Quiz State
let currentQuestionIndex = 0;
let totalScore = 0;
let answers = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeQuiz();
    initializeMobileMenu();
});

// Animation Initialization
function initializeAnimations() {
    // Initialize Splitting.js for text animations
    Splitting();
    
    // Animate hero text on load
    anime.timeline({
        easing: 'easeOutExpo',
        duration: 1000
    })
    .add({
        targets: '.reveal-text',
        opacity: [0, 1],
        translateY: [30, 0],
        delay: anime.stagger(200)
    });
    
    // Animate cards on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    opacity: [0, 1],
                    translateY: [50, 0],
                    duration: 800,
                    easing: 'easeOutQuart'
                });
            }
        });
    });
    
    document.querySelectorAll('.card-hover').forEach(card => {
        observer.observe(card);
    });
}

// Mobile Menu
function initializeMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// Quiz Functions
function initializeQuiz() {
    currentQuestionIndex = 0;
    totalScore = 0;
    answers = [];
    showQuestion();
}

function showQuestion() {
    const question = quizQuestions[currentQuestionIndex];
    const quizContent = document.getElementById('quiz-content');
    
    quizContent.innerHTML = `
        <div class="mb-8">
            <h3 class="font-display text-xl font-semibold mb-6">${question.question}</h3>
            <div class="space-y-3">
                ${question.options.map((option, index) => `
                    <div class="quiz-option p-4 border-2 border-gray-200 rounded-lg" onclick="selectOption(${index})">
                        ${option.text}
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="flex justify-between">
            <button onclick="previousQuestion()" class="px-6 py-3 text-gray-600 hover:text-gray-900 ${currentQuestionIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''}" ${currentQuestionIndex === 0 ? 'disabled' : ''}>
                Previous
            </button>
            <button id="next-btn" onclick="nextQuestion()" class="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 opacity-50 cursor-not-allowed" disabled>
                ${currentQuestionIndex === quizQuestions.length - 1 ? 'Finish' : 'Next'}
            </button>
        </div>
    `;
    
    updateProgress();
}

function selectOption(optionIndex) {
    // Remove previous selections
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Select current option
    document.querySelectorAll('.quiz-option')[optionIndex].classList.add('selected');
    
    // Store answer
    answers[currentQuestionIndex] = {
        questionIndex: currentQuestionIndex,
        optionIndex: optionIndex,
        score: quizQuestions[currentQuestionIndex].options[optionIndex].score
    };
    
    // Enable next button
    const nextBtn = document.getElementById('next-btn');
    nextBtn.classList.remove('opacity-50', 'cursor-not-allowed');
    nextBtn.disabled = false;
}

function nextQuestion() {
    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    } else {
        finishQuiz();
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion();
        
        // Restore previous selection if exists
        if (answers[currentQuestionIndex]) {
            const optionIndex = answers[currentQuestionIndex].optionIndex;
            document.querySelectorAll('.quiz-option')[optionIndex].classList.add('selected');
            
            const nextBtn = document.getElementById('next-btn');
            nextBtn.classList.remove('opacity-50', 'cursor-not-allowed');
            nextBtn.disabled = false;
        }
    }
}

function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
    document.getElementById('current-question').textContent = currentQuestionIndex + 1;
    document.getElementById('progress-percent').textContent = Math.round(progress);
    document.getElementById('progress-bar').style.width = progress + '%';
}

function finishQuiz() {
    // Calculate total score
    totalScore = answers.reduce((sum, answer) => sum + answer.score, 0);
    const percentage = Math.round((totalScore / (quizQuestions.length * 10)) * 100);
    
    // Hide quiz content and show results
    document.getElementById('quiz-content').style.display = 'none';
    document.getElementById('quiz-results').classList.remove('hidden');
    
    // Display score with animation
    anime({
        targets: '#score-display',
        innerHTML: [0, percentage],
        duration: 2000,
        easing: 'easeOutQuart',
        round: 1
    });
    
    // Create results chart
    createResultsChart();
    
    // Generate recommendations
    generateRecommendations(percentage);
}

function createResultsChart() {
    const chartDom = document.getElementById('results-chart');
    const myChart = echarts.init(chartDom);
    
    // Calculate scores for different categories
    const spiritualScore = (answers[0].score + answers[5].score + answers[6].score) / 3 * 10;
    const communicationScore = (answers[1].score + answers[2].score + answers[4].score) / 3 * 10;
    const leadershipScore = (answers[3].score + answers[7].score) / 2 * 10;
    const resilienceScore = (answers[8].score + answers[9].score) / 2 * 10;
    
    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: ['Spirituality', 'Communication', 'Leadership', 'Resilience'],
            axisLabel: {
                color: '#4A5568'
            }
        },
        yAxis: {
            type: 'value',
            max: 100,
            axisLabel: {
                color: '#4A5568'
            }
        },
        series: [{
            name: 'Score',
            type: 'bar',
            data: [spiritualScore, communicationScore, leadershipScore, resilienceScore],
            itemStyle: {
                color: function(params) {
                    const colors = ['#2C5F5D', '#D4AF37', '#9CAF88', '#8B5A3C'];
                    return colors[params.dataIndex];
                }
            },
            animationDelay: function (idx) {
                return idx * 100;
            }
        }]
    };
    
    myChart.setOption(option);
    
    // Animate chart
    myChart.on('finished', function() {
        anime({
            targets: chartDom.querySelectorAll('rect'),
            scaleY: [0, 1],
            duration: 1000,
            delay: anime.stagger(200),
            easing: 'easeOutQuart'
        });
    });
}

function generateRecommendations(score) {
    const recommendationsContainer = document.getElementById('recommendations');
    let recommendations = [];
    
    if (score >= 80) {
        recommendations = [
            {
                title: "Maintain Your Strong Foundation",
                description: "Your family demonstrates excellent Islamic values and strong bonds. Continue your current practices and consider mentoring other families.",
                icon: "🌟",
                color: "bg-green-50 border-green-200"
            },
            {
                title: "Share Your Success",
                description: "Document what works for your family and share these practices with your community. Your experience can help others.",
                icon: "📖",
                color: "bg-blue-50 border-blue-200"
            }
        ];
    } else if (score >= 60) {
        recommendations = [
            {
                title: "Strengthen Spiritual Connection",
                description: "Focus on increasing family prayer time, Quranic study, and dhikr. These practices build the foundation for all other improvements.",
                icon: "🕌",
                color: "bg-yellow-50 border-yellow-200"
            },
            {
                title: "Improve Communication",
                description: "Practice active listening and express gratitude daily. Small changes in how you communicate can significantly improve family harmony.",
                icon: "💬",
                color: "bg-purple-50 border-purple-200"
            },
            {
                title: "Seek Knowledge Together",
                description: "Attend Islamic family workshops or study circles as a family. Learning together strengthens both knowledge and bonds.",
                icon: "📚",
                color: "bg-indigo-50 border-indigo-200"
            }
        ];
    } else {
        recommendations = [
            {
                title: "Urgent Spiritual Revival",
                description: "Your family needs to prioritize Islamic practices immediately. Start with daily prayers together and regular Quranic recitation.",
                icon: "⚠️",
                color: "bg-red-50 border-red-200"
            },
            {
                title: "Professional Guidance",
                description: "Consider seeking help from a qualified Islamic counselor or Imam. Professional guidance can help address deep-rooted issues.",
                icon: "🤝",
                color: "bg-orange-50 border-orange-200"
            },
            {
                title: "Community Support",
                description: "Connect with other practicing Muslim families in your community. Surrounding yourself with positive influences can inspire change.",
                icon: "👥",
                color: "bg-teal-50 border-teal-200"
            },
            {
                title: "Start Small but Consistent",
                description: "Begin with small, consistent changes like eating one meal together daily or having a weekly family discussion about Islamic values.",
                icon: "🌱",
                color: "bg-green-50 border-green-200"
            }
        ];
    }
    
    recommendationsContainer.innerHTML = recommendations.map(rec => `
        <div class="p-6 border-2 rounded-lg ${rec.color}">
            <div class="flex items-start space-x-4">
                <div class="text-2xl">${rec.icon}</div>
                <div>
                    <h4 class="font-display text-lg font-semibold mb-2 text-gray-900">${rec.title}</h4>
                    <p class="text-gray-600">${rec.description}</p>
                </div>
            </div>
        </div>
    `).join('');
    
    // Animate recommendations
    anime({
        targets: '#recommendations > div',
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 800,
        delay: anime.stagger(200),
        easing: 'easeOutQuart'
    });
}

function restartQuiz() {
    document.getElementById('quiz-results').classList.add('hidden');
    document.getElementById('quiz-content').style.display = 'block';
    initializeQuiz();
}

function scrollToQuiz() {
    document.getElementById('quiz-section').scrollIntoView({
        behavior: 'smooth'
    });
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Save quiz results to localStorage
function saveQuizResults(score, answers) {
    const results = {
        score: score,
        answers: answers,
        timestamp: new Date().toISOString(),
        url: window.location.href
    };
    localStorage.setItem('familyQuizResults', JSON.stringify(results));
}

// Load previous quiz results
function loadPreviousResults() {
    const saved = localStorage.getItem('familyQuizResults');
    if (saved) {
        return JSON.parse(saved);
    }
    return null;
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation for page transitions
window.addEventListener('beforeunload', function() {
    document.body.style.opacity = '0.7';
});

// Initialize tooltips and help text
function initializeHelpText() {
    const helpElements = document.querySelectorAll('[data-help]');
    helpElements.forEach(element => {
        element.addEventListener('mouseenter', showHelp);
        element.addEventListener('mouseleave', hideHelp);
    });
}

function showHelp(event) {
    const helpText = event.target.getAttribute('data-help');
    const tooltip = document.createElement('div');
    tooltip.className = 'absolute bg-gray-800 text-white p-2 rounded text-sm z-50';
    tooltip.textContent = helpText;
    tooltip.id = 'help-tooltip';
    
    document.body.appendChild(tooltip);
    
    const rect = event.target.getBoundingClientRect();
    tooltip.style.left = rect.left + 'px';
    tooltip.style.top = (rect.top - tooltip.offsetHeight - 5) + 'px';
}

function hideHelp() {
    const tooltip = document.getElementById('help-tooltip');
    if (tooltip) {
        tooltip.remove();
    }
}

// Export functions for use in other pages
window.familyQuiz = {
    initializeQuiz,
    showQuestion,
    selectOption,
    nextQuestion,
    previousQuestion,
    restartQuiz,
    scrollToQuiz
};