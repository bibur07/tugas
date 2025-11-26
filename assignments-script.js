// Assignments Script - Smart Classroom
class AssignmentsApp {
    constructor() {
        this.assignments = this.loadAssignmentsData();
        this.currentFilters = {
            status: 'all',
            subject: 'all',
            sort: 'deadline'
        };

        this.init();
    }

    init() {
        this.bindEvents();
        this.renderAssignments();
        this.updateSummaryStats();
        this.renderUpcomingDeadlines();
        this.setupModalHandlers();
    }

    loadAssignmentsData() {
        // Mock data - in real app this would come from API
        return [
            {
                id: 1,
                title: "Soal Cerita Aljabar",
                subject: "matematika",
                type: "Essay",
                description: "Penyelesaian masalah aljabar dalam bentuk soal cerita. Terapkan konsep persamaan linear dan sistem persamaan untuk menyelesaikan masalah dunia nyata.",
                deadline: "2024-11-15",
                weight: 25,
                teacher: "Bu Siti",
                status: "pending",
                details: {
                    requirements: "5 soal cerita",
                    format: "PDF atau DOC",
                    maxSize: "10MB"
                }
            },
            {
                id: 2,
                title: "Laporan Eksperimen Gerak dan Gaya",
                subject: "fisika",
                type: "Laporan",
                description: "Buatlah laporan lengkap eksperimen tentang gerak dan gaya. Sertakan data pengukuran, analisis, dan kesimpulan.",
                deadline: "2024-11-12",
                weight: 30,
                teacher: "Pak Budi",
                status: "submitted",
                submission: {
                    date: "2024-11-10T14:30:00",
                    file: "laporan_fisika_ahmad.pdf",
                    size: "2.3MB",
                    notes: "Laporan lengkap dengan data pengukuran yang akurat."
                }
            },
            {
                id: 3,
                title: "Presentasi Reaksi Redoks",
                subject: "kimia",
                type: "Presentasi",
                description: "Buatlah presentasi tentang reaksi redoks dalam kehidupan sehari-hari. Gunakan media visual dan contoh praktis.",
                deadline: "2024-11-08",
                weight: 20,
                teacher: "Bu Maya",
                status: "graded",
                submission: {
                    date: "2024-11-07T10:15:00",
                    file: "presentasi_redoks_ahmad.pptx",
                    size: "5.1MB"
                },
                grade: {
                    score: 85,
                    maxScore: 100,
                    letter: "A",
                    feedback: "Presentasi sangat baik! Penjelasan konsep redoks jelas dan contoh yang diberikan sangat relevan dengan kehidupan sehari-hari. Saran: Tambahkan lebih banyak visual diagram reaksi."
                }
            },
            {
                id: 4,
                title: "Analisis Puisi",
                subject: "bahasa",
                type: "Analisis",
                description: "Lakukan analisis struktur dan makna puisi 'Aku' karya Chairil Anwar. Sertakan unsur intrinsik dan ekstrinsik.",
                deadline: "2024-11-05",
                weight: 15,
                teacher: "Bu Rina",
                status: "overdue",
                details: {
                    requirements: "Analisis 3-4 halaman",
                    format: "PDF atau DOCX",
                    maxSize: "5MB"
                }
            }
        ];
    }

    bindEvents() {
        // Filter events
        document.getElementById('statusFilter').addEventListener('change', (e) => {
            this.currentFilters.status = e.target.value;
            this.applyFilters();
        });

        document.getElementById('subjectFilter').addEventListener('change', (e) => {
            this.currentFilters.subject = e.target.value;
            this.applyFilters();
        });

        document.getElementById('sortFilter').addEventListener('change', (e) => {
            this.currentFilters.sort = e.target.value;
            this.applyFilters();
        });

        // Refresh button
        document.getElementById('refreshBtn').addEventListener('click', () => {
            this.refreshAssignments();
        });

        // Clear filters
        document.getElementById('clearFilters').addEventListener('click', () => {
            this.clearFilters();
        });

        // Logout
        document.getElementById('logoutBtn').addEventListener('click', () => {
            this.handleLogout();
        });
    }

    applyFilters() {
        let filteredAssignments = [...this.assignments];

        // Status filter
        if (this.currentFilters.status !== 'all') {
            filteredAssignments = filteredAssignments.filter(assignment =>
                assignment.status === this.currentFilters.status
            );
        }

        // Subject filter
        if (this.currentFilters.subject !== 'all') {
            filteredAssignments = filteredAssignments.filter(assignment =>
                assignment.subject === this.currentFilters.subject
            );
        }

        // Sort
        filteredAssignments.sort((a, b) => {
            switch (this.currentFilters.sort) {
                case 'deadline':
                    return new Date(a.deadline) - new Date(b.deadline);
                case 'subject':
                    return a.subject.localeCompare(b.subject);
                case 'title':
                    return a.title.localeCompare(b.title);
                default:
                    return 0;
            }
        });

        this.renderFilteredAssignments(filteredAssignments);
    }

    renderAssignments() {
        this.renderFilteredAssignments(this.assignments);
    }

    renderFilteredAssignments(assignments) {
        const container = document.getElementById('assignmentsList');
        const emptyState = document.getElementById('emptyState');

        if (assignments.length === 0) {
            container.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }

        container.style.display = 'flex';
        emptyState.style.display = 'none';

        container.innerHTML = assignments.map(assignment => this.createAssignmentCard(assignment)).join('');
        this.bindAssignmentCardEvents();
    }

    createAssignmentCard(assignment) {
        const deadlineDate = new Date(assignment.deadline);
        const now = new Date();
        const isOverdue = deadlineDate < now && assignment.status === 'pending';
        const isUpcoming = deadlineDate > now && (deadlineDate - now) < (7 * 24 * 60 * 60 * 1000); // 7 days

        let deadlineClass = 'past';
        if (isOverdue) deadlineClass = 'overdue';
        else if (isUpcoming) deadlineClass = 'upcoming';

        return `
            <div class="assignment-card" data-id="${assignment.id}" data-status="${assignment.status}" data-subject="${assignment.subject}" data-deadline="${assignment.deadline}">
                <div class="assignment-header">
                    <div class="assignment-info">
                        <h3>${assignment.title}</h3>
                        <div class="assignment-meta">
                            <span class="subject-tag ${assignment.subject}">${this.getSubjectName(assignment.subject)}</span>
                            <span class="assignment-type">${assignment.type}</span>
                            <span class="deadline ${deadlineClass}">
                                <i class="fas fa-${isOverdue ? 'exclamation-triangle' : 'clock'}"></i>
                                ${isOverdue ? 'Terlambat: ' : 'Deadline: '}${this.formatDate(assignment.deadline)}
                            </span>
                        </div>
                    </div>
                    <div class="assignment-status">
                        <span class="status-badge ${assignment.status}">${this.getStatusText(assignment.status)}</span>
                    </div>
                </div>

                <div class="assignment-content">
                    <p>${assignment.description}</p>

                    <div class="assignment-details">
                        <div class="detail-item">
                            <i class="fas fa-${this.getTypeIcon(assignment.type)}"></i>
                            <span>${assignment.details?.requirements || assignment.type}</span>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-star"></i>
                            <span>Bobot: ${assignment.weight}%</span>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-user-check"></i>
                            <span>${assignment.teacher}</span>
                        </div>
                    </div>

                    ${assignment.status === 'submitted' ? this.createSubmissionInfo(assignment) : ''}
                    ${assignment.status === 'graded' ? this.createGradingInfo(assignment) : ''}
                    ${assignment.status === 'overdue' ? this.createOverdueNotice() : ''}
                </div>

                <div class="assignment-actions">
                    <button class="btn-primary view-assignment" data-id="${assignment.id}">
                        <i class="fas fa-eye"></i> Lihat Detail
                    </button>
                    ${this.getActionButton(assignment)}
                </div>
            </div>
        `;
    }

    createSubmissionInfo(assignment) {
        return `
            <div class="submission-info">
                <div class="submission-status">
                    <i class="fas fa-check-circle"></i>
                    <span>Dikumpulkan pada: ${this.formatDateTime(assignment.submission.date)}</span>
                </div>
                <div class="submission-files">
                    <span>File: ${assignment.submission.file} (${assignment.submission.size})</span>
                </div>
            </div>
        `;
    }

    createGradingInfo(assignment) {
        return `
            <div class="grading-info">
                <div class="grade-display">
                    <div class="grade-circle">
                        <span class="grade-value">${assignment.grade.score}</span>
                        <span class="grade-max">/${assignment.grade.maxScore}</span>
                    </div>
                    <div class="grade-feedback">
                        <h4>Nilai: ${assignment.grade.letter}</h4>
                        <p>${assignment.grade.feedback}</p>
                    </div>
                </div>
            </div>
        `;
    }

    createOverdueNotice() {
        return `
            <div class="overdue-notice">
                <i class="fas fa-exclamation-triangle"></i>
                <span>Tugas ini sudah melewati deadline. Pengumpulan akan dikenakan penalti nilai.</span>
            </div>
        `;
    }

    getSubjectName(subject) {
        const subjects = {
            matematika: 'Matematika',
            fisika: 'Fisika',
            kimia: 'Kimia',
            bahasa: 'Bahasa Indonesia'
        };
        return subjects[subject] || subject;
    }

    getStatusText(status) {
        const statuses = {
            pending: 'Belum Dikerjakan',
            submitted: 'Sudah Dikumpulkan',
            graded: 'Sudah Dinilai',
            overdue: 'Terlambat'
        };
        return statuses[status] || status;
    }

    getTypeIcon(type) {
        const icons = {
            'Essay': 'file-alt',
            'Laporan': 'file-pdf',
            'Presentasi': 'presentation',
            'Analisis': 'search'
        };
        return icons[type] || 'file';
    }

    getActionButton(assignment) {
        switch (assignment.status) {
            case 'pending':
            case 'overdue':
                return `<button class="btn-${assignment.status === 'overdue' ? 'warning' : 'success'} submit-assignment" data-id="${assignment.id}">
                    <i class="fas fa-upload"></i> ${assignment.status === 'overdue' ? 'Kumpulkan (Terlambat)' : 'Kumpulkan Tugas'}
                </button>`;
            case 'submitted':
                return `<button class="btn-secondary resubmit-assignment" data-id="${assignment.id}">
                    <i class="fas fa-redo"></i> Kumpulkan Ulang
                </button>`;
            case 'graded':
                return `<button class="btn-info view-feedback" data-id="${assignment.id}">
                    <i class="fas fa-comment"></i> Lihat Feedback
                </button>`;
            default:
                return '';
        }
    }

    bindAssignmentCardEvents() {
        // View assignment details
        document.querySelectorAll('.view-assignment').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const assignmentId = parseInt(e.currentTarget.dataset.id);
                this.showAssignmentDetails(assignmentId);
            });
        });

        // Submit assignment
        document.querySelectorAll('.submit-assignment').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const assignmentId = parseInt(e.currentTarget.dataset.id);
                this.showSubmissionModal(assignmentId);
            });
        });

        // View feedback
        document.querySelectorAll('.view-feedback').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const assignmentId = parseInt(e.currentTarget.dataset.id);
                this.showFeedbackModal(assignmentId);
            });
        });
    }

    showAssignmentDetails(assignmentId) {
        const assignment = this.assignments.find(a => a.id === assignmentId);
        if (!assignment) return;

        const modal = document.getElementById('assignmentModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');

        modalTitle.textContent = assignment.title;

        modalBody.innerHTML = `
            <div class="assignment-detail">
                <div class="detail-section">
                    <h4>Informasi Tugas</h4>
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Mata Pelajaran:</strong> ${this.getSubjectName(assignment.subject)}
                        </div>
                        <div class="detail-item">
                            <strong>Tipe:</strong> ${assignment.type}
                        </div>
                        <div class="detail-item">
                            <strong>Deadline:</strong> ${this.formatDate(assignment.deadline)}
                        </div>
                        <div class="detail-item">
                            <strong>Bobot Nilai:</strong> ${assignment.weight}%
                        </div>
                        <div class="detail-item">
                            <strong>Guru:</strong> ${assignment.teacher}
                        </div>
                        <div class="detail-item">
                            <strong>Status:</strong> ${this.getStatusText(assignment.status)}
                        </div>
                    </div>
                </div>

                <div class="detail-section">
                    <h4>Deskripsi</h4>
                    <p>${assignment.description}</p>
                </div>

                ${assignment.details ? `
                    <div class="detail-section">
                        <h4>Persyaratan</h4>
                        <ul>
                            <li><strong>Format:</strong> ${assignment.details.format || 'Tidak ditentukan'}</li>
                            <li><strong>Ukuran maksimal:</strong> ${assignment.details.maxSize || 'Tidak ditentukan'}</li>
                            <li><strong>Konten:</strong> ${assignment.details.requirements || 'Tidak ditentukan'}</li>
                        </ul>
                    </div>
                ` : ''}

                ${assignment.submission ? `
                    <div class="detail-section">
                        <h4>Pengumpulan</h4>
                        <div class="submission-detail">
                            <p><strong>Waktu:</strong> ${this.formatDateTime(assignment.submission.date)}</p>
                            <p><strong>File:</strong> ${assignment.submission.file} (${assignment.submission.size})</p>
                            ${assignment.submission.notes ? `<p><strong>Catatan:</strong> ${assignment.submission.notes}</p>` : ''}
                        </div>
                    </div>
                ` : ''}

                ${assignment.grade ? `
                    <div class="detail-section">
                        <h4>Penilaian</h4>
                        <div class="grade-detail">
                            <div class="grade-score">
                                <span class="score">${assignment.grade.score}/${assignment.grade.maxScore}</span>
                                <span class="letter">(${assignment.grade.letter})</span>
                            </div>
                            <div class="grade-feedback">
                                <h5>Feedback Guru:</h5>
                                <p>${assignment.grade.feedback}</p>
                            </div>
                        </div>
                    </div>
                ` : ''}
            </div>
        `;

        modal.classList.add('show');
    }

    showSubmissionModal(assignmentId) {
        const assignment = this.assignments.find(a => a.id === assignmentId);
        if (!assignment) return;

        const modal = document.getElementById('submissionModal');
        const form = document.getElementById('submissionForm');

        // Reset form
        form.reset();
        document.getElementById('submissionFile').dataset.assignmentId = assignmentId;

        modal.classList.add('show');
    }

    setupModalHandlers() {
        // Assignment modal close
        document.getElementById('modalClose').addEventListener('click', () => {
            document.getElementById('assignmentModal').classList.remove('show');
        });

        // Submission modal close
        document.getElementById('submissionModalClose').addEventListener('click', () => {
            document.getElementById('submissionModal').classList.remove('show');
        });

        document.getElementById('cancelSubmission').addEventListener('click', () => {
            document.getElementById('submissionModal').classList.remove('show');
        });

        // Submission form
        document.getElementById('submissionForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmission(e.target);
        });

        // Close modals when clicking outside
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('show');
                }
            });
        });
    }

    handleSubmission(form) {
        const formData = new FormData(form);
        const assignmentId = parseInt(document.getElementById('submissionFile').dataset.assignmentId);
        const file = formData.get('submissionFile');
        const notes = formData.get('submissionNotes');

        if (!file) {
            this.showNotification('Pilih file terlebih dahulu!', 'error');
            return;
        }

        // Simulate file upload
        this.showNotification('Mengupload file...', 'info');

        setTimeout(() => {
            // Update assignment status
            const assignment = this.assignments.find(a => a.id === assignmentId);
            if (assignment) {
                assignment.status = 'submitted';
                assignment.submission = {
                    date: new Date().toISOString(),
                    file: file.name,
                    size: this.formatFileSize(file.size),
                    notes: notes || null
                };

                this.renderAssignments();
                this.updateSummaryStats();
                document.getElementById('submissionModal').classList.remove('show');
                this.showNotification('Tugas berhasil dikumpulkan!', 'success');
            }
        }, 2000);
    }

    showFeedbackModal(assignmentId) {
        const assignment = this.assignments.find(a => a.id === assignmentId);
        if (!assignment || !assignment.grade) return;

        // Reuse assignment modal for feedback
        const modal = document.getElementById('assignmentModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');

        modalTitle.textContent = `Feedback: ${assignment.title}`;

        modalBody.innerHTML = `
            <div class="feedback-modal">
                <div class="grade-summary">
                    <div class="grade-circle large">
                        <span class="grade-value">${assignment.grade.score}</span>
                        <span class="grade-max">/${assignment.grade.maxScore}</span>
                    </div>
                    <div class="grade-info">
                        <h3>Nilai: ${assignment.grade.letter}</h3>
                        <p>Dinilai oleh: ${assignment.teacher}</p>
                        <p>Tanggal: ${this.formatDate(assignment.submission.date)}</p>
                    </div>
                </div>

                <div class="feedback-content">
                    <h4>Feedback dari Guru</h4>
                    <div class="feedback-text">
                        ${assignment.grade.feedback}
                    </div>
                </div>

                <div class="submission-review">
                    <h4>File yang Dikumpulkan</h4>
                    <div class="file-info">
                        <i class="fas fa-file"></i>
                        <span>${assignment.submission.file} (${assignment.submission.size})</span>
                    </div>
                    ${assignment.submission.notes ? `
                        <div class="submission-notes">
                            <h5>Catatan Siswa:</h5>
                            <p>${assignment.submission.notes}</p>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;

        modal.classList.add('show');
    }

    updateSummaryStats() {
        const total = this.assignments.length;
        const pending = this.assignments.filter(a => a.status === 'pending').length;
        const submitted = this.assignments.filter(a => a.status === 'submitted').length;
        const graded = this.assignments.filter(a => a.status === 'graded').length;

        document.getElementById('totalAssignments').textContent = total;
        document.getElementById('pendingAssignments').textContent = pending;
        document.getElementById('submittedAssignments').textContent = submitted;
        document.getElementById('gradedAssignments').textContent = graded;
    }

    renderUpcomingDeadlines() {
        const now = new Date();
        const upcoming = this.assignments
            .filter(a => a.status === 'pending' && new Date(a.deadline) > now)
            .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
            .slice(0, 3);

        const container = document.getElementById('upcomingDeadlines');

        if (upcoming.length === 0) {
            container.innerHTML = '<p>Tidak ada deadline mendatang</p>';
            return;
        }

        container.innerHTML = upcoming.map(assignment => {
            const deadline = new Date(assignment.deadline);
            const daysLeft = Math.ceil((deadline - now) / (1000 * 60 * 60 * 24));
            const isUrgent = daysLeft <= 2;

            return `
                <div class="deadline-item ${isUrgent ? 'urgent' : ''}">
                    <div class="deadline-title">${assignment.title}</div>
                    <div class="deadline-date">${daysLeft} hari lagi</div>
                </div>
            `;
        }).join('');
    }

    refreshAssignments() {
        const btn = document.getElementById('refreshBtn');
        const originalText = btn.innerHTML;

        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Memuat...';
        btn.disabled = true;

        setTimeout(() => {
            this.renderAssignments();
            this.updateSummaryStats();
            btn.innerHTML = originalText;
            btn.disabled = false;
            this.showNotification('Data tugas diperbarui!', 'success');
        }, 1500);
    }

    clearFilters() {
        document.getElementById('statusFilter').value = 'all';
        document.getElementById('subjectFilter').value = 'all';
        document.getElementById('sortFilter').value = 'deadline';

        this.currentFilters = {
            status: 'all',
            subject: 'all',
            sort: 'deadline'
        };

        this.renderAssignments();
    }

    // Utility methods
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    }

    formatDateTime(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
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
        if (confirm('Apakah Anda yakin ingin keluar?')) {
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

// Initialize assignments app
document.addEventListener('DOMContentLoaded', () => {
    new AssignmentsApp();
});