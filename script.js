// DOM Elements
const loginScreen = document.getElementById('login-screen');
const dashboardScreen = document.getElementById('dashboard-screen');
const loginForm = document.getElementById('login-form');
const passwordInput = document.getElementById('password');
const loginError = document.getElementById('login-error');
const logoutBtn = document.getElementById('logout-btn');
const userRoleBadge = document.getElementById('user-role-badge');

// Admin Elements
const adminSection = document.getElementById('admin-section');
const prizeInput = document.getElementById('prize-input');
const setPrizeBtn = document.getElementById('set-prize-btn');
const adminMsg = document.getElementById('admin-msg');
const currentSetPrize = document.getElementById('current-set-prize');

// User Elements
const userSection = document.getElementById('user-section');
const payBtn = document.getElementById('pay-btn');
const paymentStatus = document.getElementById('payment-status');
const drawContainer = document.getElementById('draw-container');
const drawBtn = document.getElementById('draw-btn');
const resultContainer = document.getElementById('result-container');
const prizeResult = document.getElementById('prize-result');
const mysteryBox = document.querySelector('.mystery-box');

// Passwords
const ADMIN_PASS = '88889999';
const USER_PASS = '2026';

// State
let currentUserRole = null; // 'admin' or 'user'
let hasPaid = false;

// Initialize
function init() {
    // Check if prize is already set in localStorage
    const savedPrize = localStorage.getItem('lucky_draw_prize');
    if (savedPrize) {
        currentSetPrize.textContent = savedPrize;
    }
}

// Login Logic
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const pass = passwordInput.value;
    
    if (pass === ADMIN_PASS) {
        login('admin');
    } else if (pass === USER_PASS) {
        login('user');
    } else {
        loginError.textContent = 'ពាក្យសម្ងាត់មិនត្រឹមត្រូវ!';
    }
});

function login(role) {
    currentUserRole = role;
    loginError.textContent = '';
    passwordInput.value = '';
    
    // Switch screens
    loginScreen.classList.remove('active');
    dashboardScreen.classList.add('active');
    
    // Setup dashboard based on role
    if (role === 'admin') {
        userRoleBadge.textContent = 'អ្នកគ្រប់គ្រង (Admin)';
        adminSection.classList.add('section-active');
        userSection.classList.remove('section-active');
    } else {
        userRoleBadge.textContent = 'អ្នកចូលរួម (User)';
        adminSection.classList.remove('section-active');
        userSection.classList.add('section-active');
        resetUserGame();
    }
}

// Logout
logoutBtn.addEventListener('click', () => {
    currentUserRole = null;
    dashboardScreen.classList.remove('active');
    loginScreen.classList.add('active');
    adminSection.classList.remove('section-active');
    userSection.classList.remove('section-active');
});

// Admin: Set Prize
setPrizeBtn.addEventListener('click', () => {
    const prizeName = prizeInput.value.trim();
    if (prizeName) {
        localStorage.setItem('lucky_draw_prize', prizeName);
        currentSetPrize.textContent = prizeName;
        adminMsg.textContent = 'រង្វាន់ត្រូវបានកំណត់ដោយជោគជ័យ!';
        prizeInput.value = '';
        setTimeout(() => adminMsg.textContent = '', 3000);
    } else {
        adminMsg.textContent = 'សូមបញ្ចូលឈ្មោះរង្វាន់!';
        adminMsg.style.color = 'var(--error)';
        setTimeout(() => {
            adminMsg.textContent = '';
            adminMsg.style.color = 'var(--success)';
        }, 3000);
    }
});

// User: Payment Simulation
function resetUserGame() {
    hasPaid = false;
    paymentStatus.textContent = 'មិនទាន់បង់ប្រាក់';
    paymentStatus.className = 'status-badge unpaid';
    payBtn.classList.remove('hidden');
    drawContainer.classList.add('hidden');
    resultContainer.classList.add('hidden');
    mysteryBox.classList.remove('shake');
}

payBtn.addEventListener('click', () => {
    // Simulate payment process
    const originalText = payBtn.textContent;
    payBtn.textContent = 'កំពុងដំណើរការ...';
    payBtn.disabled = true;
    
    setTimeout(() => {
        hasPaid = true;
        paymentStatus.textContent = 'បានបង់ប្រាក់រួចរាល់';
        paymentStatus.className = 'status-badge paid';
        payBtn.classList.add('hidden');
        drawContainer.classList.remove('hidden');
        payBtn.disabled = false;
        payBtn.textContent = originalText;
    }, 1000);
});

// User: Draw Prize
drawBtn.addEventListener('click', () => {
    if (!hasPaid) return;
    
    drawBtn.disabled = true;
    mysteryBox.classList.add('shake');
    
    // Simulate drawing animation
    setTimeout(() => {
        mysteryBox.classList.remove('shake');
        drawContainer.classList.add('hidden');
        
        // Get prize from localStorage or default
        const prize = localStorage.getItem('lucky_draw_prize') || 'រង្វាន់លើកទឹកចិត្ត (សំបុត្រកុន)';
        prizeResult.textContent = prize;
        
        resultContainer.classList.remove('hidden');
    }, 2000);
});

// Run init
init();
