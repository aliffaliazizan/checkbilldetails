// App State
let currentScreen = 'current';
let selectedMonth = null;
let showBottomSheet = false;
let showPreviousStatements = false;

// Data
const screens = {
    current: {
        title: 'Check Bill Details',
        tabActive: 'Current'
    },
    unbilled: {
        title: 'Check Bill Details', 
        tabActive: 'Unbilled'
    }
};

const previousStatements = [
    { month: 'December', date: '16 Dec 2024', amount: 'RM428.00' },
    { month: 'November', date: '16 Nov 2024', amount: 'RM428.00' },
    { month: 'October', date: '16 Oct 2024', amount: 'RM428.00' },
    { month: 'September', date: '16 Sep 2024', amount: 'RM428.00' },
    { month: 'August', date: '16 Aug 2024', amount: 'RM385.00' },
    { month: 'July', date: '16 Jul 2024', amount: 'RM385.00' }
];

// Helper Functions
function getCurrentMessage() {
    return {
        icon: '⚡',
        title: 'Great! All your bills are paid.',
        description: 'Pay ahead and keep a credit balance for future bills.',
        ctaText: 'Make Advance Payment'
    };
}

function createIcon(type, className = 'w-4 h-4') {
    const icons = {
        'arrow-left': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>`,
        'chevron-right': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>`,
        'info': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`,
        'x': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>`
    };
    return icons[type] || '';
}

// Render Functions
function renderStatusBar() {
    return `
        <div class="bg-white px-4 py-2 flex justify-between items-center text-sm">
            <span class="font-medium">9:41</span>
            <div class="flex space-x-1">
                <div class="w-4 h-2 bg-black rounded-sm"></div>
                <div class="w-1 h-2 bg-black rounded-full"></div>
                <div class="w-6 h-3 border border-black rounded-sm">
                    <div class="w-full h-full bg-green-500 rounded-sm"></div>
                </div>
            </div>
        </div>
    `;
}

function renderHeader(title, showBack = false) {
    return `
        <div class="bg-white px-4 py-4 flex items-center space-x-4 border-b border-gray-200">
            ${showBack ? `<button onclick="goBack()" class="text-gray-600 hover:text-gray-800">${createIcon('arrow-left', 'w-6 h-6')}</button>` : createIcon('arrow-left', 'w-6 h-6 text-gray-600')}
            <h1 class="text-xl font-semibold">${title}</h1>
        </div>
    `;
}

function renderBlueCard() {
    return `
        <div class="bg-blue-600 rounded-2xl p-6 text-white relative overflow-hidden">
            <div class="absolute inset-0 opacity-20">
                <div class="absolute top-4 right-4 w-32 h-32 bg-yellow-400 rounded-full blur-xl"></div>
                <div class="absolute bottom-0 right-0 w-40 h-20 bg-blue-400 rounded-full blur-lg"></div>
            </div>
            <div class="relative z-10">
                <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center space-x-3">
                        <span class="text-lg font-bold">0196650005</span>
                        <span class="bg-green-500 text-xs px-2 py-1 rounded-full">Active</span>
                    </div>
                    <button class="flex items-center space-x-1 bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm hover:bg-opacity-30 transition-colors">
                        <span>View Lines</span>
                        ${createIcon('chevron-right', 'w-3 h-3')}
                    </button>
                </div>
                <div class="text-sm opacity-90 mb-4">Account number: 928305874</div>
                <div class="mb-1">
                    <div class="text-sm opacity-90">Total due</div>
                    <div class="text-3xl font-bold">RM0.00</div>
                </div>
                <div class="text-sm opacity-90 mb-6">Next Bill Cycle: 28/08/2025</div>
                <div class="flex items-center justify-between">
                    <span class="text-sm">Auto-Billing: ON</span>
                    <button class="flex items-center space-x-1 bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm hover:bg-opacity-30 transition-colors">
                        <span>Update Auto-Billing</span>
                        ${createIcon('chevron-right', 'w-3 h-3')}
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderTabNavigation() {
    return `
        <div class="flex space-x-1">
            ${['Current', 'Unbilled'].map(tab => `
                <button
                    onclick="setCurrentScreen('${tab.toLowerCase()}')"
                    class="px-6 py-2 rounded-full font-medium text-sm transition-colors ${
                        screens[currentScreen].tabActive === tab
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }"
                >
                    ${tab}
                </button>
            `).join('')}
        </div>
    `;
}

function renderCurrentScreen() {
    return `
        <div class="flex-1 p-4 space-y-6">
            ${renderBlueCard()}
            ${renderTabNavigation()}
            
            <!-- Bill Details Section -->
            <div class="bg-white rounded-xl p-4 space-y-4">
                <div class="flex justify-between">
                    <span class="text-gray-600">Invoice date</span>
                    <span class="font-medium">16/05/2024</span>
                </div>
                <div class="flex justify-between">
                    <span class="text-gray-600">Current bill</span>
                    <span class="font-medium">RM0.00</span>
                </div>
                <div class="flex justify-between">
                    <span class="text-gray-600">Previous overdue</span>
                    <span class="font-medium">RM0.00</span>
                </div>
            </div>

            <!-- Statement Section -->
            <div class="bg-white rounded-xl p-4 space-y-4">
                <h3 class="font-medium text-gray-900">Latest Statement</h3>
                <div class="flex justify-between">
                    <span class="text-gray-600">Statement date</span>
                    <span class="font-medium">16 Dec 2024</span>
                </div>
                <div class="flex justify-between">
                    <span class="text-gray-600">Statement amount</span>
                    <span class="font-medium">RM428.00</span>
                </div>
                <div class="space-y-3">
                    <!-- Primary CTA - View Statement -->
                    <button class="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white py-2.5 px-4 rounded-full font-medium text-sm hover:bg-blue-700 transition-colors">
                        <span>View Statement</span>
                        ${createIcon('chevron-right', 'w-4 h-4')}
                    </button>
                    
                    <!-- Secondary action - View Previous Statements -->
                    <div class="flex justify-center">
                        <button onclick="showPreviousStatements = true; render()" class="flex items-center space-x-1 text-blue-600 hover:text-blue-700 transition-colors">
                            <span class="text-sm">View Previous Statements</span>
                            ${createIcon('chevron-right', 'w-3 h-3')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderUnbilledScreen() {
    return `
        <div class="flex-1 p-4 space-y-6">
            ${renderBlueCard()}
            ${renderTabNavigation()}
            
            <!-- Credit Details -->
            <div class="bg-white rounded-xl p-4 space-y-4">
                <div class="flex justify-between">
                    <span class="text-gray-600">Credit limit</span>
                    <span class="font-medium">RM1000.00</span>
                </div>
                <div class="flex justify-between items-center">
                    <div class="flex items-center">
                        <span class="text-gray-600 mr-2">Unbilled amount</span>
                        <button onclick="showBottomSheet = true; render()" class="hover:bg-gray-100 p-1 rounded-full transition-colors">
                            ${createIcon('info', 'w-4 h-4 text-gray-400')}
                        </button>
                    </div>
                    <span class="font-medium">RM400.00</span>
                </div>
                <div class="flex justify-between">
                    <span class="text-gray-600">Available Credit limit</span>
                    <span class="font-medium">RM600.00</span>
                </div>
            </div>
        </div>
    `;
}

function renderPreviousStatementsScreen() {
    return `
        <div class="flex-1 p-4 space-y-6">
            <!-- Period Toggle -->
            <div class="flex space-x-2">
                <button class="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                    Monthly
                </button>
                <button class="bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm font-medium">
                    Annually
                </button>
            </div>

            <!-- Statements List -->
            <div class="space-y-3">
                ${previousStatements.map((statement, index) => `
                    <div onclick="selectMonth('${statement.month}')" class="bg-white rounded-xl p-4 flex justify-between items-center cursor-pointer transition-colors ${
                        selectedMonth === statement.month ? 'bg-blue-50 border border-blue-200' : ''
                    }">
                        <div>
                            <div class="font-medium">${statement.month}</div>
                            <div class="text-sm text-gray-500">${statement.date}</div>
                        </div>
                        <div class="flex items-center">
                            <span class="font-medium mr-2">${statement.amount}</span>
                            ${createIcon('chevron-right', 'w-5 h-5 text-gray-400')}
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderStickySection() {
    const message = getCurrentMessage();
    return `
        <div class="sticky bottom-0 bg-white border-t border-gray-200 p-4">
            <div class="bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-4">
                <!-- Alert Message -->
                <div class="flex items-start space-x-3">
                    <div class="text-blue-600 mt-1">${message.icon}</div>
                    <div>
                        <div class="font-medium text-blue-900 mb-1">${message.title}</div>
                        <div class="text-sm text-blue-700">${message.description}</div>
                    </div>
                </div>
                
                <!-- CTA Button -->
                <button class="w-full py-3 rounded-full font-semibold text-base bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                    ${message.ctaText}
                </button>
            </div>
        </div>
    `;
}

function renderBottomSheet() {
    if (!showBottomSheet) return '';
    
    return `
        <div class="fixed inset-0 z-50 flex items-end">
            <!-- Backdrop -->
            <div onclick="showBottomSheet = false; render()" class="absolute inset-0 bg-black bg-opacity-50"></div>
            
            <!-- Bottom Sheet -->
            <div class="relative w-full bg-white rounded-t-3xl p-6 animate-slide-up">
                <!-- Content -->
                <div>
                    <!-- Close Button -->
                    <button onclick="showBottomSheet = false; render()" class="mb-4 p-2 hover:bg-gray-100 rounded-full transition-colors">
                        ${createIcon('x', 'w-6 h-6 text-gray-600')}
                    </button>
                    
                    <h2 class="text-2xl font-bold text-gray-900 mb-6">Bill details</h2>
                    
                    <div class="mb-6">
                        <h3 class="text-xl font-semibold text-gray-900 mb-4">Unbilled amount</h3>
                        <div class="flex justify-between items-start mb-4">
                            <p class="text-gray-600 flex-1 leading-relaxed mr-4">
                                Estimated usage amount of your next bill including monthly fixed charges.
                            </p>
                            <span class="font-medium text-right">RM400.00</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Event Handlers
function setCurrentScreen(screen) {
    currentScreen = screen;
    render();
}

function selectMonth(month) {
    selectedMonth = selectedMonth === month ? null : month;
    render();
}

function goBack() {
    if (showPreviousStatements) {
        showPreviousStatements = false;
        render();
    }
}

// Main Render Function
function render() {
    const app = document.getElementById('app');
    
    if (showPreviousStatements) {
        app.innerHTML = `
            <div class="mobile-container scrollbar-stable">
                ${renderStatusBar()}
                ${renderHeader('Previous Statements', true)}
                ${renderPreviousStatementsScreen()}
                ${renderBottomSheet()}
            </div>
        `;
    } else {
        const content = currentScreen === 'current' ? renderCurrentScreen() : renderUnbilledScreen();
        app.innerHTML = `
            <div class="mobile-container scrollbar-stable">
                ${renderStatusBar()}
                ${renderHeader(screens[currentScreen].title)}
                ${content}
                ${renderStickySection()}
                ${renderBottomSheet()}
            </div>
        `;
    }
}

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    render();
});
