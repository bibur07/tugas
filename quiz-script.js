// Quiz Application - Smart Classroom
class QuizApp {
    constructor() {
        this.currentQuestion = 0;
        this.answers = {};
        this.flaggedQuestions = new Set();
        this.timeRemaining = quizData.duration;
        this.timerInterval = null;
        this.startTime = Date.now();
        this.isSubmitted = false;
        
        this.init();
    }

    init() {
        this.renderQuestionNavigation();
        this.renderCurrentQuestion();
        this.startTimer();
        this.bindEvents();
        this.updateNavigationButtons();
    }

    // Timer Functions
    startTimer() {
        this.updateTimerDisplay();
        this.timerInterval = setInterval(() => {
            this.timeRemaining--;
            this.updateTimerDisplay();
            
            // Auto submit ketika waktu habis
            if (this.timeRemaining <= 0) {
                this.autoSubmit();
            }
            
            // Warning ketika waktu tinggal 1 menit
            if (this.timeRemaining === 60) {
                this.showTimeWarning();
            }
        }, 1000);
    }

    updateTimerDisplay() {
        const minutes = Math.floor(this.timeRemaining / 60);
        const seconds = this.timeRemaining % 60;
        const timerElement = document.getElementById('timer');
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        // Ubah warna timer jika waktu tinggal sedikit
        if (this.timeRemaining <= 60) {
            timerElement.parentElement.style.background = '#e74c3c';
            timerElement.parentElement.style.animation = 'pulse 1s infinite';
        } else if (this.timeRemaining <= 300) {
            timerElement.parentElement.style.background = '#f39c12';
        }
    }

    showTimeWarning() {
        alert('⚠️ Perhatian! Waktu tersisa 1 menit!');
    }

    autoSubmit() {
        clearInterval(this.timerInterval);
        alert('⏰ Waktu habis! Kuis akan dikumpulkan otomatis.');
        this.submitQuiz();
    }

    // Question Navigation
    renderQuestionNavigation() {
        const grid = document.getElementById('questionGrid');
        grid.innerHTML = '';
        
        for (let i = 0; i < quizData.totalQuestions; i++) {
            const questionBtn = document.createElement('div');
            questionBtn.className = 'question-number';
            questionBtn.textContent = i + 1;
            questionBtn.dataset.questionIndex = i;
            
            // Set status berdasarkan jawaban dan flag
            this.updateQuestionStatus(questionBtn, i);
            
            questionBtn.addEventListener('click', () => {
                this.goToQuestion(i);
            });
            
            grid.appendChild(questionBtn);
        }
    }

    updateQuestionStatus(element, index) {
        element.classList.remove('unanswered', 'answered', 'flagged', 'current');
        
        if (index === this.currentQuestion) {
            element.classList.add('current');
        } else if (this.flaggedQuestions.has(index)) {
            element.classList.add('flagged');
        } else if (this.answers[index] !== undefined) {
            element.classList.add('answered');
        } else {
            element.classList.add('unanswered');
        }
    }

    goToQuestion(index) {
        if (index >= 0 && index < quizData.totalQuestions) {
            this.currentQuestion = index;
            this.renderCurrentQuestion();
            this.renderQuestionNavigation();
            this.updateNavigationButtons();
        }
    }

    // Question Rendering
    renderCurrentQuestion() {
        const container = document.getElementById('questionContainer');
        const question = quizData.questions[this.currentQuestion];
        
        container.innerHTML = `
            <div class="question-header">
                <div class="question-info">
                    Soal ${this.currentQuestion + 1} dari ${quizData.totalQuestions} | 
                    Nilai: ${question.score} poin
                </div>
            </div>
            <div class="question-text">${question.question}</div>
            <div class="answers-container">
                ${this.renderAnswerOptions(question)}
            </div>
        `;
        
        // Restore jawaban yang sudah dipilih
        this.restoreAnswer();
    }

    renderAnswerOptions(question) {
        switch (question.type) {
            case 'multiple_choice':
                return this.renderMultipleChoice(question);
            case 'text_input':
                return this.renderTextInput(question);
            case 'true_false':
                return this.renderTrueFalse(question);
            default:
                return '<p>Tipe soal tidak dikenali</p>';
        }
    }

    renderMultipleChoice(question) {
        return question.options.map(option => `
            <div class="answer-option" data-value="${option.id}">
                <input type="radio" name="answer" value="${option.id}" id="option_${option.id}">
                <label for="option_${option.id}" class="answer-text">${option.text}</label>
            </div>
        `).join('');
    }

    renderTextInput(question) {
        return `
            <input type="text" class="text-input" placeholder="Masukkan jawaban Anda..." id="textAnswer">
        `;
    }

    renderTrueFalse(question) {
        return `
            <div class="answer-option" data-value="true">
                <input type="radio" name="answer" value="true" id="option_true">
                <label for="option_true" class="answer-text">Benar</label>
            </div>
            <div class="answer-option" data-value="false">
                <input type="radio" name="answer" value="false" id="option_false">
                <label for="option_false" class="answer-text">Salah</label>
            </div>
        `;
    }

    restoreAnswer() {
        const savedAnswer = this.answers[this.currentQuestion];
        if (savedAnswer !== undefined) {
            const question = quizData.questions[this.currentQuestion];
            
            if (question.type === 'text_input') {
                const textInput = document.getElementById('textAnswer');
                if (textInput) textInput.value = savedAnswer;
            } else {
                const radioInput = document.querySelector(`input[value="${savedAnswer}"]`);
                if (radioInput) {
                    radioInput.checked = true;
                    radioInput.closest('.answer-option').classList.add('selected');
                }
            }
        }
    }

    // Answer Handling
    saveAnswer() {
        const question = quizData.questions[this.currentQuestion];
        let answer;
        
        if (question.type === 'text_input') {
            const textInput = document.getElementById('textAnswer');
            answer = textInput ? textInput.value.trim() : '';
        } else {
            const selectedRadio = document.querySelector('input[name="answer"]:checked');
            answer = selectedRadio ? selectedRadio.value : undefined;
        }
        
        if (answer !== undefined && answer !== '') {
            this.answers[this.currentQuestion] = answer;
        } else {
            delete this.answers[this.currentQuestion];
        }
        
        this.renderQuestionNavigation();
    }

    // Navigation Controls
    updateNavigationButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const flagBtn = document.getElementById('flagBtn');
        
        prevBtn.disabled = this.currentQuestion === 0;
        nextBtn.textContent = this.currentQuestion === quizData.totalQuestions - 1 ? 'Selesai' : 'Selanjutnya →';
        
        // Update flag button
        if (this.flaggedQuestions.has(this.currentQuestion)) {
            flagBtn.classList.add('flagged');
            flagBtn.textContent = '🚩 Hapus Tanda';
        } else {
            flagBtn.classList.remove('flagged');
            flagBtn.textContent = '🚩 Tandai Ragu';
        }
    }

    // Event Binding
    bindEvents() {
        // Navigation buttons
        document.getElementById('prevBtn').addEventListener('click', () => {
            this.saveAnswer();
            this.goToQuestion(this.currentQuestion - 1);
        });

        document.getElementById('nextBtn').addEventListener('click', () => {
            this.saveAnswer();
            if (this.currentQuestion < quizData.totalQuestions - 1) {
                this.goToQuestion(this.currentQuestion + 1);
            } else {
                this.showSubmitModal();
            }
        });

        document.getElementById('flagBtn').addEventListener('click', () => {
            this.toggleFlag();
        });

        // Submit buttons
        document.getElementById('submitBtn').addEventListener('click', () => {
            this.showSubmitModal();
        });

        document.getElementById('confirmSubmit').addEventListener('click', () => {
            this.submitQuiz();
        });

        document.getElementById('cancelSubmit').addEventListener('click', () => {
            this.hideSubmitModal();
        });

        // Exit button
        document.getElementById('exitBtn').addEventListener('click', () => {
            if (confirm('Apakah Anda yakin ingin keluar? Jawaban yang belum disimpan akan hilang.')) {
                window.location.href = 'dashboard.html';
            }
        });

        // Answer selection events
        document.addEventListener('change', (e) => {
            if (e.target.name === 'answer') {
                // Update visual selection
                document.querySelectorAll('.answer-option').forEach(option => {
                    option.classList.remove('selected');
                });
                e.target.closest('.answer-option').classList.add('selected');
                this.saveAnswer();
            }
        });

        document.addEventListener('input', (e) => {
            if (e.target.id === 'textAnswer') {
                this.saveAnswer();
            }
        });

        // Prevent accidental page refresh
        window.addEventListener('beforeunload', (e) => {
            if (!this.isSubmitted) {
                e.preventDefault();
                e.returnValue = 'Anda memiliki kuis yang belum selesai. Yakin ingin keluar?';
            }
        });
    }

    toggleFlag() {
        if (this.flaggedQuestions.has(this.currentQuestion)) {
            this.flaggedQuestions.delete(this.currentQuestion);
        } else {
            this.flaggedQuestions.add(this.currentQuestion);
        }
        this.updateNavigationButtons();
        this.renderQuestionNavigation();
    }

    // Submit Modal
    showSubmitModal() {
        this.saveAnswer();
        const modal = document.getElementById('submitModal');
        const answeredCount = Object.keys(this.answers).length;
        
        document.getElementById('answeredCount').textContent = answeredCount;
        document.getElementById('totalQuestions').textContent = quizData.totalQuestions;
        
        modal.classList.add('show');
    }

    hideSubmitModal() {
        document.getElementById('submitModal').classList.remove('show');
    }

    // Quiz Submission and Results
    submitQuiz() {
        this.isSubmitted = true;
        clearInterval(this.timerInterval);
        
        const results = this.calculateResults();
        this.showResults(results);
        this.hideSubmitModal();
    }

    calculateResults() {
        let correctAnswers = 0;
        let totalScore = 0;
        const maxScore = quizData.questions.reduce((sum, q) => sum + q.score, 0);
        const reviewData = [];
        
        quizData.questions.forEach((question, index) => {
            const userAnswer = this.answers[index];
            const isCorrect = this.checkAnswer(question, userAnswer);
            
            if (isCorrect) {
                correctAnswers++;
                totalScore += question.score;
            }
            
            reviewData.push({
                question: question.question,
                userAnswer: userAnswer || 'Tidak dijawab',
                correctAnswer: question.correctAnswer,
                isCorrect: isCorrect,
                explanation: question.explanation
            });
        });
        
        const percentage = Math.round((totalScore / maxScore) * 100);
        const timeSpent = Math.round((Date.now() - this.startTime) / 1000 / 60);
        
        return {
            score: percentage,
            correctAnswers,
            wrongAnswers: quizData.totalQuestions - correctAnswers,
            timeSpent,
            reviewData,
            aiRecommendation: getAIRecommendation(percentage)
        };
    }

    checkAnswer(question, userAnswer) {
        if (!userAnswer) return false;
        
        if (question.type === 'text_input') {
            // Untuk input teks, bisa lebih fleksibel dalam pengecekan
            return userAnswer.toLowerCase().trim() === question.correctAnswer.toLowerCase().trim();
        }
        
        return userAnswer === question.correctAnswer;
    }

    showResults(results) {
        // Hide quiz interface
        document.querySelector('.quiz-container').style.display = 'none';
        document.querySelector('.quiz-header').style.display = 'none';
        
        // Show results page
        const resultPage = document.getElementById('resultPage');
        resultPage.style.display = 'block';
        
        // Update result data
        document.getElementById('scoreValue').textContent = results.score;
        document.getElementById('correctCount').textContent = results.correctAnswers;
        document.getElementById('wrongCount').textContent = results.wrongAnswers;
        document.getElementById('timeSpent').textContent = `${results.timeSpent} menit`;
        
        // Update score circle color based on performance
        const scoreCircle = document.querySelector('.score-circle');
        if (results.score >= 90) {
            scoreCircle.style.background = 'linear-gradient(135deg, #2ecc71, #27ae60)';
        } else if (results.score >= 70) {
            scoreCircle.style.background = 'linear-gradient(135deg, #3498db, #2980b9)';
        } else if (results.score >= 50) {
            scoreCircle.style.background = 'linear-gradient(135deg, #f39c12, #e67e22)';
        } else {
            scoreCircle.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
        }
        
        // Show AI recommendation
        this.renderAIRecommendation(results.aiRecommendation);
        
        // Show answer review
        this.renderAnswerReview(results.reviewData);
        
        // Bind result page events
        this.bindResultEvents();
    }

    renderAIRecommendation(recommendation) {
        const container = document.getElementById('aiRecommendation');
        container.innerHTML = `
            <p style="margin-bottom: 1rem; font-size: 1.1rem;">${recommendation.message}</p>
            <div class="recommendations-list">
                ${recommendation.suggestions.map(suggestion => `
                    <div class="recommendation-item">
                        💡 ${suggestion}
                    </div>
                `).join('')}
            </div>
        `;
    }

    renderAnswerReview(reviewData) {
        const container = document.getElementById('reviewContent');
        container.innerHTML = reviewData.map((item, index) => `
            <div class="review-item ${item.isCorrect ? '' : 'wrong'}">
                <div class="review-question">
                    ${index + 1}. ${item.question}
                </div>
                <div class="review-answer">
                    Jawaban Anda: <span class="${item.isCorrect ? 'review-correct' : 'review-wrong'}">
                        ${item.userAnswer}
                    </span>
                </div>
                ${!item.isCorrect ? `
                    <div class="review-answer">
                        Jawaban Benar: <span class="review-correct">${item.correctAnswer}</span>
                    </div>
                ` : ''}
                <div class="review-explanation">${item.explanation}</div>
            </div>
        `).join('');
    }

    bindResultEvents() {
        document.querySelector('.btn-retry').addEventListener('click', () => {
            location.reload();
        });

        document.querySelector('.btn-dashboard').addEventListener('click', () => {
            window.location.href = 'dashboard.html';
        });
    }
}

// Initialize quiz when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Add pulse animation for timer warning
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
    
    // Start quiz application
    new QuizApp();
});