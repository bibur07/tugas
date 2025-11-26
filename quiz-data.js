// Data Kuis - Smart Classroom
const quizData = {
    title: "Matematika - Aljabar",
    subject: "Matematika",
    difficulty: "Medium",
    duration: 600, // 10 menit dalam detik
    totalQuestions: 10,
    questions: [
        {
            id: 1,
            type: "multiple_choice",
            question: "Jika 2x + 4 = 10, maka nilai x adalah...",
            options: [
                { id: "a", text: "2" },
                { id: "b", text: "3" },
                { id: "c", text: "4" },
                { id: "d", text: "5" }
            ],
            correctAnswer: "b",
            explanation: "2x + 4 = 10 → 2x = 6 → x = 3",
            score: 10
        },
        {
            id: 2,
            type: "multiple_choice",
            question: "Hasil dari (x + 3)(x - 2) adalah...",
            options: [
                { id: "a", text: "x² + x - 6" },
                { id: "b", text: "x² - x + 6" },
                { id: "c", text: "x² + x + 6" },
                { id: "d", text: "x² - x - 6" }
            ],
            correctAnswer: "a",
            explanation: "(x + 3)(x - 2) = x² - 2x + 3x - 6 = x² + x - 6",
            score: 10
        },
        {
            id: 3,
            type: "text_input",
            question: "Jika y = 2x + 5 dan x = 4, maka nilai y adalah...",
            correctAnswer: "13",
            explanation: "y = 2(4) + 5 = 8 + 5 = 13",
            score: 10
        },
        {
            id: 4,
            type: "true_false",
            question: "Persamaan 3x - 6 = 0 memiliki solusi x = 2",
            correctAnswer: "true",
            explanation: "3x - 6 = 0 → 3x = 6 → x = 2. Pernyataan benar.",
            score: 10
        },
        {
            id: 5,
            type: "multiple_choice",
            question: "Faktorisasi dari x² - 9 adalah...",
            options: [
                { id: "a", text: "(x - 3)(x - 3)" },
                { id: "b", text: "(x + 3)(x + 3)" },
                { id: "c", text: "(x + 3)(x - 3)" },
                { id: "d", text: "(x - 9)(x + 1)" }
            ],
            correctAnswer: "c",
            explanation: "x² - 9 = x² - 3² = (x + 3)(x - 3) (selisih dua kuadrat)",
            score: 10
        },
        {
            id: 6,
            type: "multiple_choice",
            question: "Jika 3(x - 2) = 15, maka x = ...",
            options: [
                { id: "a", text: "5" },
                { id: "b", text: "6" },
                { id: "c", text: "7" },
                { id: "d", text: "8" }
            ],
            correctAnswer: "c",
            explanation: "3(x - 2) = 15 → x - 2 = 5 → x = 7",
            score: 10
        },
        {
            id: 7,
            type: "text_input",
            question: "Gradien dari persamaan garis 2x + 3y = 6 adalah...",
            correctAnswer: "-2/3",
            explanation: "2x + 3y = 6 → 3y = -2x + 6 → y = -2/3 x + 2. Gradien = -2/3",
            score: 10
        },
        {
            id: 8,
            type: "multiple_choice",
            question: "Sistem persamaan x + y = 5 dan x - y = 1 memiliki solusi...",
            options: [
                { id: "a", text: "x = 2, y = 3" },
                { id: "b", text: "x = 3, y = 2" },
                { id: "c", text: "x = 4, y = 1" },
                { id: "d", text: "x = 1, y = 4" }
            ],
            correctAnswer: "b",
            explanation: "x + y = 5 dan x - y = 1. Dijumlahkan: 2x = 6 → x = 3. Substitusi: 3 + y = 5 → y = 2",
            score: 10
        },
        {
            id: 9,
            type: "true_false",
            question: "Fungsi f(x) = x² - 4x + 3 memiliki nilai minimum di x = 2",
            correctAnswer: "true",
            explanation: "f'(x) = 2x - 4 = 0 → x = 2. Karena f''(x) = 2 > 0, maka x = 2 adalah titik minimum.",
            score: 10
        },
        {
            id: 10,
            type: "multiple_choice",
            question: "Jika log₂(x) = 3, maka x = ...",
            options: [
                { id: "a", text: "6" },
                { id: "b", text: "8" },
                { id: "c", text: "9" },
                { id: "d", text: "12" }
            ],
            correctAnswer: "b",
            explanation: "log₂(x) = 3 berarti 2³ = x, jadi x = 8",
            score: 10
        }
    ]
};

// AI Recommendations berdasarkan performa
const aiRecommendations = {
    excellent: {
        score: 90,
        message: "🎉 Luar biasa! Pemahaman Anda tentang aljabar sangat baik!",
        suggestions: [
            "Lanjutkan ke materi Fungsi Kuadrat tingkat lanjut",
            "Coba kuis Trigonometri untuk tantangan baru",
            "Latihan soal olimpiade matematika"
        ]
    },
    good: {
        score: 70,
        message: "👍 Bagus! Anda sudah memahami konsep dasar aljabar dengan baik.",
        suggestions: [
            "Perkuat pemahaman tentang faktorisasi",
            "Latihan lebih banyak soal sistem persamaan",
            "Tonton video 'Aljabar Menengah' untuk pendalaman"
        ]
    },
    average: {
        score: 50,
        message: "📚 Cukup baik, tapi masih perlu latihan lebih banyak.",
        suggestions: [
            "Ulangi materi persamaan linear",
            "Latihan soal dasar aljabar setiap hari",
            "Minta bantuan guru untuk konsep yang sulit"
        ]
    },
    needsImprovement: {
        score: 30,
        message: "💪 Jangan menyerah! Mari kita perkuat dasar-dasar aljabar.",
        suggestions: [
            "Mulai dari operasi dasar aljabar",
            "Tonton video pembelajaran step-by-step",
            "Bergabung dengan grup belajar matematika",
            "Konsultasi dengan guru matematika"
        ]
    }
};

// Fungsi untuk mendapatkan rekomendasi AI
function getAIRecommendation(score) {
    if (score >= 90) return aiRecommendations.excellent;
    if (score >= 70) return aiRecommendations.good;
    if (score >= 50) return aiRecommendations.average;
    return aiRecommendations.needsImprovement;
}

// Export data untuk digunakan di script utama
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { quizData, getAIRecommendation };
}