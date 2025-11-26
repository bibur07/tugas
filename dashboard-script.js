// Dashboard Script - Smart Classroom
class DashboardApp {
    constructor() {
        this.currentUser = {
            name: "Ahmad Rahman",
            role: "Siswa Kelas 10",
            avatar: "AR",
            status: "online"
        };

        this.init();
    }

    init() {
        this.bindEvents();
        this.loadDashboardData();
        this.updateUserInfo();
        this.initializeCharts();
        this.setupNotifications();
    }

    bindEvents() {
        // Logout functionality
        document.getElementById('logoutBtn').addEventListener('click', () => {
            this.handleLogout();
        });

        // Navigation highlighting
        this.updateActiveNav();

        // Quick action cards hover effects
        this.setupCardAnimations();

        // Progress bars animation
        this.animateProgressBars();

        // Schedule items interaction
        this.setupScheduleInteractions();
    }

    updateUserInfo() {
        const userName = document.querySelector('.user-name');
        const userRole = document.querySelector('.user-role');
        const userAvatar = document.querySelector('.user-avatar');

        if (userName) userName.textContent = this.currentUser.name;
        if (userRole) userRole.textContent = this.currentUser.role;
        if (userAvatar) userAvatar.textContent = this.currentUser.avatar;
    }

    updateActiveNav() {
        const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
        const navItems = document.querySelectorAll('.nav-item a');

        navItems.forEach(item => {
            const href = item.getAttribute('href');
            if (href === currentPage) {
                item.closest('.nav-item').classList.add('active');
            } else {
                item.closest('.nav-item').classList.remove('active');
            }
        });
    }

    setupCardAnimations() {
        const cards = document.querySelectorAll('.action-card, .progress-card, .activity-item, .schedule-item');

        cards.forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                const icon = e.currentTarget.querySelector('.action-icon, .activity-icon');
                if (icon) {
                    icon.style.transform = 'scale(1.1) rotate(5deg)';
                }
            });

            card.addEventListener('mouseleave', (e) => {
                const icon = e.currentTarget.querySelector('.action-icon, .activity-icon');
                if (icon) {
                    icon.style.transform = 'scale(1) rotate(0deg)';
                }
            });
        });
    }

    animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-fill');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const width = bar.style.width;
                    bar.style.width = '0%';
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 200);
                }
            });
        }, { threshold: 0.5 });

        progressBars.forEach(bar => observer.observe(bar));
    }

    setupScheduleInteractions() {
        const scheduleActions = document.querySelectorAll('.schedule-action');

        scheduleActions.forEach(action => {
            action.addEventListener('click', (e) => {
                e.preventDefault();
                const href = e.currentTarget.getAttribute('href');

                // Add loading state
                e.currentTarget.textContent = 'Memuat...';
                e.currentTarget.style.opacity = '0.7';

                setTimeout(() => {
                    if (href && href !== '#') {
                        window.location.href = href;
                    } else {
                        this.showNotification('Fitur ini akan segera hadir!', 'info');
                        e.currentTarget.textContent = e.currentTarget.dataset.originalText || 'Join';
                        e.currentTarget.style.opacity = '1';
                    }
                }, 1000);
            });
        });
    }

    loadDashboardData() {
        // Simulate loading dashboard data
        this.loadRecentActivities();
        this.loadUpcomingSchedule();
        this.loadProgressData();
        this.loadQuickStats();
    }

    loadRecentActivities() {
        // In a real app, this would fetch from API
        const activities = [
            {
                type: 'completed',
                title: 'Menyelesaikan Kuis Matematika',
                description: 'Nilai: 75/100 • 2 hari yang lalu',
                icon: 'check'
            },
            {
                type: 'in-progress',
                title: 'Melanjutkan Pelajaran Aljabar',
                description: 'Video: Persamaan Linear • 45 menit tersisa',
                icon: 'play'
            },
            {
                type: 'pending',
                title: 'Tugas Soal Cerita',
                description: 'Deadline: 15 November 2024',
                icon: 'clock'
            },
            {
                type: 'completed',
                title: 'Forum Diskusi Matematika',
                description: '3 balasan baru • Kemarin',
                icon: 'check'
            }
        ];

        this.renderActivities(activities);
    }

    renderActivities(activities) {
        const container = document.querySelector('.activity-list');
        if (!container) return;

        container.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon ${activity.type}">
                    <i class="fas fa-${activity.icon}"></i>
                </div>
                <div class="activity-content">
                    <h4>${activity.title}</h4>
                    <p>${activity.description}</p>
                </div>
            </div>
        `).join('');
    }

    loadUpcomingSchedule() {
        // In a real app, this would fetch from API
        const schedule = [
            {
                time: '08:00',
                date: 'Hari Ini',
                title: 'Kuis Fisika - Gerak dan Gaya',
                description: 'Waktu: 45 menit • 20 soal',
                action: 'Mulai',
                href: 'quiz.html'
            },
            {
                time: '14:00',
                date: 'Besok',
                title: 'Deadline Tugas Matematika',
                description: 'Soal Cerita Aljabar - Upload ke sistem',
                action: 'Lihat',
                href: 'assignments.html'
            },
            {
                time: '10:00',
                date: 'Jumat',
                title: 'Live Session Kimia',
                description: 'Pembahasan Reaksi Redoks',
                action: 'Join',
                href: '#'
            }
        ];

        this.renderSchedule(schedule);
    }

    renderSchedule(schedule) {
        const container = document.querySelector('.schedule-list');
        if (!container) return;

        container.innerHTML = schedule.map(item => `
            <div class="schedule-item">
                <div class="schedule-time">
                    <span class="time">${item.time}</span>
                    <span class="date">${item.date}</span>
                </div>
                <div class="schedule-content">
                    <h4>${item.title}</h4>
                    <p>${item.description}</p>
                </div>
                <a href="${item.href}" class="schedule-action" data-original-text="${item.action}">${item.action}</a>
            </div>
        `).join('');
    }

    loadProgressData() {
        // In a real app, this would fetch from API
        const progressData = [
            { subject: 'Matematika', percentage: 78, completed: 15, total: 19 },
            { subject: 'Fisika', percentage: 45, completed: 9, total: 20 },
            { subject: 'Kimia', percentage: 92, completed: 23, total: 25 },
            { subject: 'Bahasa Indonesia', percentage: 60, completed: 12, total: 20 }
        ];

        this.renderProgress(progressData);
    }

    renderProgress(progressData) {
        const container = document.querySelector('.progress-grid');
        if (!container) return;

        container.innerHTML = progressData.map(subject => `
            <div class="progress-card">
                <div class="progress-header">
                    <h3>${subject.subject}</h3>
                    <span class="progress-percentage">${subject.percentage}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${subject.percentage}%"></div>
                </div>
                <div class="progress-details">
                    <span>${subject.completed}/${subject.total} pelajaran selesai</span>
                </div>
            </div>
        `).join('');
    }

    loadQuickStats() {
        // In a real app, this would fetch from API
        const stats = {
            lessons: 5,
            assignments: 3,
            averageScore: 85
        };

        this.renderQuickStats(stats);
    }

    renderQuickStats(stats) {
        const container = document.querySelector('.quick-stats');
        if (!container) return;

        container.innerHTML = `
            <div class="stat-item">
                <i class="fas fa-book-open"></i>
                <span>${stats.lessons} Pelajaran</span>
            </div>
            <div class="stat-item">
                <i class="fas fa-clipboard-check"></i>
                <span>${stats.assignments} Tugas</span>
            </div>
            <div class="stat-item">
                <i class="fas fa-trophy"></i>
                <span>${stats.averageScore}% Rata-rata</span>
            </div>
        `;
    }

    initializeCharts() {
        // Placeholder for chart initialization
        // In a real app, you might use Chart.js or similar
        this.createProgressChart();
    }

    createProgressChart() {
        // Simple CSS-based progress visualization
        // Could be enhanced with actual charting library
    }

    setupNotifications() {
        // Setup notification system
        this.notifications = [];

        // Check for upcoming deadlines
        this.checkDeadlines();

        // Show welcome notification
        setTimeout(() => {
            this.showNotification('Selamat datang kembali, Ahmad! Semangat belajar hari ini! 🎓', 'success');
        }, 1000);
    }

    checkDeadlines() {
        // In a real app, check for upcoming assignments/quiz deadlines
        const upcomingDeadlines = [
            { title: 'Tugas Matematika', time: '2 hari lagi' },
            { title: 'Kuis Fisika', time: 'Hari ini' }
        ];

        if (upcomingDeadlines.length > 0) {
            setTimeout(() => {
                this.showNotification(`Anda memiliki ${upcomingDeadlines.length} deadline mendatang. Cek jadwal Anda!`, 'warning');
            }, 3000);
        }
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

        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 5000);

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
        if (confirm('Apakah Anda yakin ingin keluar?')) {
            // In a real app, clear session/token
            this.showNotification('Berhasil keluar. Sampai jumpa!', 'success');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1000);
        }
    }

    // Utility methods
    formatDate(date) {
        return new Intl.DateTimeFormat('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        }).format(date);
    }

    formatTime(date) {
        return new Intl.DateTimeFormat('id-ID', {
            hour: '2-digit',
            minute: '2-digit'
        }).format(date);
    }
}

// Notification Styles (added dynamically)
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

// Add notification styles to head
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', () => {
    new DashboardApp();
});