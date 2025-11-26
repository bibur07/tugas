// Lessons Script - Smart Classroom
class LessonsApp {
    constructor() {
        this.currentLesson = 5; // Sistem Persamaan Linear
        this.lessonsData = this.loadLessonsData();
        this.videoPlaying = false;
        this.videoDuration = 1800; // 30 minutes in seconds
        this.videoCurrentTime = 0;
        this.videoInterval = null;

        this.init();
    }

    init() {
        this.bindEvents();
        this.loadCurrentLesson();
        this.updateLessonNavigation();
        this.initializeVideoPlayer();
        this.setupInteractiveElements();
        this.updateProgressDisplay();
    }

    loadLessonsData() {
        // Mock data - in real app this would come from API
        return {
            1: { title: "Pengenalan Variabel dan Konstanta", completed: true, duration: 900 },
            2: { title: "Operasi Aljabar Dasar", completed: true, duration: 1200 },
            3: { title: "Persamaan Linear Sederhana", completed: true, duration: 1500 },
            4: { title: "Bentuk Umum Persamaan Linear", completed: true, duration: 1080 },
            5: { title: "Sistem Persamaan Linear", completed: false, duration: 1800 },
            6: { title: "Metode Eliminasi", completed: false, duration: 1500, locked: true },
            7: { title: "Metode Substitusi", completed: false, duration: 1320, locked: true },
            8: { title: "Pengenalan Fungsi", completed: false, duration: 1200, locked: true },
            9: { title: "Domain dan Range", completed: false, duration: 900, locked: true },
            10: { title: "Grafik Fungsi Linear", completed: false, duration: 1680, locked: true },
            11: { title: "Fungsi Kuadrat", completed: false, duration: 2100, locked: true },
            12: { title: "Aplikasi Fungsi", completed: false, duration: 1500, locked: true }
        };
    }

    bindEvents() {
        // Lesson navigation
        document.querySelectorAll('.lesson-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const lessonId = parseInt(e.currentTarget.dataset.lessonId);
                if (!this.lessonsData[lessonId].locked) {
                    this.navigateToLesson(lessonId);
                } else {
                    this.showNotification('Pelajaran ini terkunci. Selesaikan pelajaran sebelumnya terlebih dahulu.', 'warning');
                }
            });
        });

        // Navigation buttons
        document.getElementById('prevLesson').addEventListener('click', () => {
            this.navigateToPreviousLesson();
        });

        document.getElementById('nextLesson').addEventListener('click', () => {
            this.navigateToNextLesson();
        });

        // Mark complete button
        document.getElementById('markComplete').addEventListener('click', () => {
            this.markLessonComplete();
        });

        // Logout
        document.getElementById('logoutBtn').addEventListener('click', () => {
            this.handleLogout();
        });
    }

    loadCurrentLesson() {
        const lesson = this.lessonsData[this.currentLesson];
        this.updateLessonUI(lesson);
        this.updateLessonNavigation();
    }

    updateLessonUI(lesson) {
        // Update lesson header
        document.querySelector('.lesson-info h1').textContent = lesson.title;

        // Update active lesson in sidebar
        document.querySelectorAll('.lesson-item').forEach(item => {
            item.classList.remove('active');
            if (parseInt(item.dataset.lessonId) === this.currentLesson) {
                item.classList.add('active');
            }
        });

        // Update navigation buttons
        this.updateNavigationButtons();
    }

    updateNavigationButtons() {
        const prevBtn = document.getElementById('prevLesson');
        const nextBtn = document.getElementById('nextLesson');

        // Previous button
        const prevLesson = this.getPreviousLesson();
        prevBtn.disabled = !prevLesson;
        if (prevLesson) {
            prevBtn.style.opacity = '1';
        } else {
            prevBtn.style.opacity = '0.5';
        }

        // Next button
        const nextLesson = this.getNextLesson();
        if (nextLesson) {
            nextBtn.textContent = 'Selanjutnya →';
        } else {
            nextBtn.textContent = 'Selesai';
        }
    }

    updateLessonNavigation() {
        const prevLink = document.getElementById('prevLessonLink');
        const nextLink = document.getElementById('nextLessonLink');

        const prevLesson = this.getPreviousLesson();
        const nextLesson = this.getNextLesson();

        if (prevLesson) {
            prevLink.querySelector('.nav-title').textContent = prevLesson.title;
            prevLink.style.pointerEvents = 'auto';
            prevLink.style.opacity = '1';
        } else {
            prevLink.style.pointerEvents = 'none';
            prevLink.style.opacity = '0.5';
        }

        if (nextLesson) {
            nextLink.querySelector('.nav-title').textContent = nextLesson.title;
            nextLink.style.pointerEvents = 'auto';
            nextLink.style.opacity = '1';
        } else {
            nextLink.querySelector('.nav-title').textContent = 'Kuis Akhir';
            nextLink.style.pointerEvents = 'auto';
            nextLink.style.opacity = '1';
        }
    }

    getPreviousLesson() {
        for (let i = this.currentLesson - 1; i >= 1; i--) {
            if (this.lessonsData[i] && !this.lessonsData[i].locked) {
                return { id: i, ...this.lessonsData[i] };
            }
        }
        return null;
    }

    getNextLesson() {
        for (let i = this.currentLesson + 1; i <= Object.keys(this.lessonsData).length; i++) {
            if (this.lessonsData[i] && !this.lessonsData[i].locked) {
                return { id: i, ...this.lessonsData[i] };
            }
        }
        return null;
    }

    navigateToLesson(lessonId) {
        if (this.lessonsData[lessonId] && !this.lessonsData[lessonId].locked) {
            this.currentLesson = lessonId;
            this.loadCurrentLesson();
            this.resetVideoPlayer();
            this.showNotification(`Berpindah ke pelajaran: ${this.lessonsData[lessonId].title}`, 'info');
        }
    }

    navigateToPreviousLesson() {
        const prevLesson = this.getPreviousLesson();
        if (prevLesson) {
            this.navigateToLesson(prevLesson.id);
        }
    }

    navigateToNextLesson() {
        const nextLesson = this.getNextLesson();
        if (nextLesson) {
            this.navigateToLesson(nextLesson.id);
        } else {
            // No more lessons, redirect to quiz or completion
            this.showNotification('Selamat! Anda telah menyelesaikan semua pelajaran.', 'success');
            setTimeout(() => {
                window.location.href = 'quiz.html';
            }, 2000);
        }
    }

    initializeVideoPlayer() {
        const videoPlaceholder = document.querySelector('.video-placeholder');
        const playPauseBtn = document.getElementById('playPauseBtn');
        const progressBar = document.querySelector('.progress-container .progress-bar');
        const fullscreenBtn = document.getElementById('fullscreenBtn');

        // Video placeholder click
        videoPlaceholder.addEventListener('click', () => {
            this.toggleVideoPlayback();
        });

        // Play/pause button
        playPauseBtn.addEventListener('click', () => {
            this.toggleVideoPlayback();
        });

        // Progress bar click
        progressBar.addEventListener('click', (e) => {
            const rect = progressBar.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const percentage = clickX / rect.width;
            this.seekVideo(percentage);
        });

        // Fullscreen button
        fullscreenBtn.addEventListener('click', () => {
            this.toggleFullscreen();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.toggleVideoPlayback();
            }
        });
    }

    toggleVideoPlayback() {
        const playPauseBtn = document.getElementById('playPauseBtn');
        const videoPlaceholder = document.querySelector('.video-placeholder');

        if (this.videoPlaying) {
            this.pauseVideo();
        } else {
            this.playVideo();
        }
    }

    playVideo() {
        this.videoPlaying = true;
        const playPauseBtn = document.getElementById('playPauseBtn');
        const videoPlaceholder = document.querySelector('.video-placeholder');

        playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        videoPlaceholder.innerHTML = `
            <i class="fas fa-play"></i>
            <span>Video sedang diputar...</span>
        `;

        // Start progress simulation
        this.videoInterval = setInterval(() => {
            this.videoCurrentTime += 1;
            this.updateVideoProgress();

            if (this.videoCurrentTime >= this.videoDuration) {
                this.pauseVideo();
                this.videoCurrentTime = this.videoDuration;
                this.showNotification('Video selesai diputar!', 'success');
            }
        }, 1000);

        this.showNotification('Video mulai diputar', 'info');
    }

    pauseVideo() {
        this.videoPlaying = false;
        const playPauseBtn = document.getElementById('playPauseBtn');
        const videoPlaceholder = document.querySelector('.video-placeholder');

        playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        videoPlaceholder.innerHTML = `
            <i class="fas fa-play-circle"></i>
            <span>Klik untuk memutar video</span>
        `;

        clearInterval(this.videoInterval);
        this.showNotification('Video dijeda', 'info');
    }

    seekVideo(percentage) {
        this.videoCurrentTime = Math.floor(this.videoDuration * percentage);
        this.updateVideoProgress();
    }

    updateVideoProgress() {
        const progressFill = document.querySelector('.progress-container .progress-fill');
        const currentTimeEl = document.getElementById('currentTime');
        const totalTimeEl = document.getElementById('totalTime');

        const percentage = (this.videoCurrentTime / this.videoDuration) * 100;
        progressFill.style.width = `${percentage}%`;

        // Update time display
        const currentMinutes = Math.floor(this.videoCurrentTime / 60);
        const currentSeconds = this.videoCurrentTime % 60;
        const totalMinutes = Math.floor(this.videoDuration / 60);
        const totalSeconds = this.videoDuration % 60;

        currentTimeEl.textContent = `${currentMinutes}:${currentSeconds.toString().padStart(2, '0')}`;
        totalTimeEl.textContent = `${totalMinutes}:${totalSeconds.toString().padStart(2, '0')}`;
    }

    resetVideoPlayer() {
        this.pauseVideo();
        this.videoCurrentTime = 0;
        this.updateVideoProgress();
    }

    toggleFullscreen() {
        const videoContainer = document.querySelector('.video-container');

        if (!document.fullscreenElement) {
            videoContainer.requestFullscreen().catch(err => {
                console.error('Error attempting to enable fullscreen:', err);
            });
        } else {
            document.exitFullscreen();
        }
    }

    setupInteractiveElements() {
        // Exercise solution checker
        const checkSolutionBtn = document.getElementById('checkSolution');
        if (checkSolutionBtn) {
            checkSolutionBtn.addEventListener('click', () => {
                this.checkExerciseSolution();
            });
        }

        // Enter key for solution inputs
        document.getElementById('xValue').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.checkExerciseSolution();
        });

        document.getElementById('yValue').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.checkExerciseSolution();
        });
    }

    checkExerciseSolution() {
        const xValue = parseInt(document.getElementById('xValue').value);
        const yValue = parseInt(document.getElementById('yValue').value);
        const feedback = document.getElementById('solutionFeedback');

        // Correct answer: x = 3, y = 2
        const correct = (xValue === 3 && yValue === 2);

        feedback.style.display = 'block';
        feedback.className = 'solution-feedback';

        if (correct) {
            feedback.classList.add('success');
            feedback.innerHTML = `
                <i class="fas fa-check-circle"></i>
                <strong>Benar!</strong> Jawaban Anda x = 3 dan y = 2 adalah benar.
                Sistem persamaan 2x + 3y = 7 dan x - y = 1 memiliki solusi unik (3, 2).
            `;
            this.showNotification('Selamat! Jawaban Anda benar!', 'success');
        } else {
            feedback.classList.add('error');
            feedback.innerHTML = `
                <i class="fas fa-times-circle"></i>
                <strong>Belum benar.</strong> Coba lagi! Periksa kembali perhitungan Anda.
                <br><small>Petunjuk: Gunakan metode substitusi atau eliminasi.</small>
            `;
            this.showNotification('Jawaban belum benar, coba lagi!', 'error');
        }
    }

    markLessonComplete() {
        const lesson = this.lessonsData[this.currentLesson];
        if (!lesson.completed) {
            lesson.completed = true;
            this.updateLessonStatus();
            this.updateProgressDisplay();
            this.showNotification(`Pelajaran "${lesson.title}" telah ditandai selesai!`, 'success');

            // Unlock next lesson if available
            const nextLesson = this.getNextLesson();
            if (nextLesson && nextLesson.locked) {
                nextLesson.locked = false;
                this.updateLessonNavigation();
                this.showNotification(`Pelajaran berikutnya "${nextLesson.title}" telah terbuka!`, 'info');
            }
        } else {
            this.showNotification('Pelajaran ini sudah selesai.', 'info');
        }
    }

    updateLessonStatus() {
        const lessonItems = document.querySelectorAll('.lesson-item');
        lessonItems.forEach(item => {
            const lessonId = parseInt(item.dataset.lessonId);
            const lesson = this.lessonsData[lessonId];

            item.classList.remove('completed', 'locked', 'active');

            if (lesson.completed) {
                item.classList.add('completed');
                item.querySelector('i').className = 'fas fa-check-circle';
            } else if (lesson.locked) {
                item.classList.add('locked');
                item.querySelector('i').className = 'fas fa-lock';
            } else if (lessonId === this.currentLesson) {
                item.classList.add('active');
                item.querySelector('i').className = 'fas fa-play-circle';
            } else {
                item.querySelector('i').className = 'fas fa-circle';
            }
        });
    }

    updateProgressDisplay() {
        const completedLessons = Object.values(this.lessonsData).filter(lesson => lesson.completed).length;
        const totalLessons = Object.keys(this.lessonsData).length;
        const percentage = Math.round((completedLessons / totalLessons) * 100);

        // Update progress bar
        const progressFill = document.querySelector('.subject-progress .progress-fill');
        const progressText = document.querySelector('.subject-progress span');

        progressFill.style.width = `${percentage}%`;
        progressText.textContent = `${completedLessons}/${totalLessons} pelajaran selesai`;

        // Update chapter progress
        this.updateChapterProgress();
    }

    updateChapterProgress() {
        // Update chapter progress indicators
        const chapters = [
            { lessons: [1, 2, 3], element: document.querySelectorAll('.chapter')[0] },
            { lessons: [4, 5, 6, 7], element: document.querySelectorAll('.chapter')[1] },
            { lessons: [8, 9, 10, 11, 12], element: document.querySelectorAll('.chapter')[2] }
        ];

        chapters.forEach(chapter => {
            const completed = chapter.lessons.filter(id => this.lessonsData[id]?.completed).length;
            const total = chapter.lessons.length;
            const progressElement = chapter.element.querySelector('.chapter-progress');

            if (progressElement) {
                if (completed === total) {
                    progressElement.textContent = `${completed}/${total} ✓`;
                    progressElement.style.color = '#27ae60';
                } else {
                    progressElement.textContent = `${completed}/${total}`;
                    progressElement.style.color = '#3498db';
                }
            }
        });
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
                <button class="notification-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;

        // Add to page
        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => notification.classList.add('show'), 100);

        // Auto remove after 4 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 4000);

        // Close button
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        });
    }

    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    handleLogout() {
        if (confirm('Apakah Anda yakin ingin keluar? Progress akan tersimpan.')) {
            this.showNotification('Berhasil keluar. Sampai jumpa!', 'success');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1000);
        }
    }
}

// Notification Styles
const notificationStyles = `
.notification {
    position: fixed;
    top: 90px;
    right: 20px;
    min-width: 300px;
    max-width: 500px;
    background: white;
    border-radius: 10px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    z-index: 10000;
    transform: translateX(100%);
    transition: transform 0.3s ease;
}

.notification.show {
    transform: translateX(0);
}

.notification-content {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem 1.5rem;
}

.notification i {
    font-size: 1.2rem;
}

.notification-success .notification-content i { color: #27ae60; }
.notification-error .notification-content i { color: #e74c3c; }
.notification-warning .notification-content i { color: #f39c12; }
.notification-info .notification-content i { color: #3498db; }

.notification-close {
    background: none;
    border: none;
    color: #95a5a6;
    cursor: pointer;
    padding: 0.25rem;
    margin-left: auto;
    border-radius: 50%;
    transition: all 0.3s ease;
}

.notification-close:hover {
    background: #ecf0f1;
    color: #2c3e50;
}
`;

// Add notification styles
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Initialize lessons app
document.addEventListener('DOMContentLoaded', () => {
    new LessonsApp();
});