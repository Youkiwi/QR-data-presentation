// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initMobileMenu();
    initThemeToggle();
    initCharts();
    initAnimations();
    initOptionBoxes();
});

// Navigation
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item:not(.external-link)');
    const sections = document.querySelectorAll('.content-section');

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();

            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));

            this.classList.add('active');
            const sectionId = this.getAttribute('data-section');
            document.getElementById(sectionId).classList.add('active');

            document.getElementById('sidebar').classList.remove('active');
        });
    });
}

// Mobile Menu
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');

    menuToggle.addEventListener('click', function() {
        sidebar.classList.toggle('active');
    });

    document.addEventListener('click', function(e) {
        if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    });
}

// Theme Toggle
function initThemeToggle() {
    const themeBtns = document.querySelectorAll('.theme-btn');

    themeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            themeBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const theme = this.getAttribute('data-theme');
            document.body.setAttribute('data-theme', theme);

            updateChartsTheme(theme);
        });
    });
}

// Initialize Charts
function initCharts() {
    initUserChart();
    initParticipantChart();
    initSubChart();
    initWatchChart();
    initScatterChart();
}

// Participant Histogram
function initParticipantChart() {
    const ctx = document.getElementById('participantChart').getContext('2d');
    window.participantChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['0', '1', '2', '3', '4', '5', '6'],
            datasets: [{
                label: 'Frequency',
                data: [22, 28, 27, 1, 1, 1, 2],
                backgroundColor: '#4f46e5'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Number of Games'
                    }
                },
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Frequency'
                    }
                }
            }
        }
    });
}

// Sub Histogram
function initSubChart() {
    const ctx = document.getElementById('subChart').getContext('2d');
    window.subChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['0', '1', '2', '5'],
            datasets: [{
                label: 'Frequency',
                data: [49, 22, 10, 1],
                backgroundColor: '#10b981'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Number of Games'
                    }
                },
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Frequency'
                    }
                }
            }
        }
    });
}

// Watch Histogram
function initWatchChart() {
    const ctx = document.getElementById('watchChart').getContext('2d');
    window.watchChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['0', '1', '2', '3', '4', '5', '6', '10'],
            datasets: [{
                label: 'Frequency',
                data: [18, 9, 18, 26, 6, 3, 1, 1],
                backgroundColor: '#f59e0b'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Number of Games'
                    }
                },
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Frequency'
                    }
                }
            }
        }
    });
}

// Scatter Plot
function initScatterChart() {
    const ctx = document.getElementById('scatterChart').getContext('2d');
    // Training hours and average hours data
    const scatterData = [
        {x: 0, y: 5}, {x: 0, y: 2}, {x: 0, y: 2}, {x: 0, y: 4}, {x: 6, y: 12},
        {x: 0, y: 0}, {x: 0, y: 6}, {x: 1, y: 3}, {x: 1, y: 10}, {x: 2, y: 9},
        {x: 3, y: 3}, {x: 6, y: 5}, {x: 3, y: 8}, {x: 0, y: 2}, {x: 1, y: 7},
        {x: 3, y: 4}, {x: 0, y: 2}, {x: 1, y: 4}, {x: 2, y: 1}, {x: 0, y: 5},
        {x: 0, y: 5}, {x: 7, y: 5}, {x: 0, y: 5}, {x: 0, y: 2}, {x: 0, y: 2},
        {x: 0, y: 0}, {x: 0, y: 5}, {x: 0, y: 3}, {x: 0, y: 3}, {x: 0, y: 4},
        {x: 1, y: 6}, {x: 0, y: 2}, {x: 0, y: 5}, {x: 0, y: 4}, {x: 0, y: 2},
        {x: 0, y: 0}, {x: 1, y: 3}, {x: 0, y: 5}, {x: 0, y: 2}, {x: 0, y: 6},
        {x: 0, y: 3}, {x: 1, y: 5}, {x: 0, y: 0}, {x: 0, y: 4}, {x: 0, y: 5},
        {x: 0, y: 2}, {x: 1, y: 3}, {x: 0, y: 2}, {x: 0, y: 0}, {x: 1, y: 3},
        {x: 0, y: 2}, {x: 0, y: 5}, {x: 0, y: 4}, {x: 0, y: 2}, {x: 0, y: 0},
        {x: 1, y: 3}, {x: 0, y: 5}, {x: 0, y: 2}, {x: 0, y: 6}, {x: 0, y: 3},
        {x: 1, y: 5}, {x: 0, y: 0}, {x: 0, y: 4}, {x: 0, y: 5}, {x: 0, y: 2},
        {x: 1, y: 3}, {x: 0, y: 2}, {x: 0, y: 0}, {x: 1, y: 3}, {x: 0, y: 2},
        {x: 0, y: 5}, {x: 0, y: 4}, {x: 0, y: 2}, {x: 0, y: 0}, {x: 1, y: 3},
        {x: 0, y: 5}, {x: 0, y: 2}, {x: 0, y: 6}, {x: 0, y: 3}, {x: 1, y: 5}
    ];

    window.scatterChart = new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Training vs Average',
                data: scatterData,
                backgroundColor: '#ef4444',
                pointRadius: 5
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Training Hours for Olympics (past week)'
                    }
                },
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Average Hours per Week on Sports'
                    }
                }
            }
        }
    });
}

// User Distribution Chart (Response Distribution)
function initUserChart() {
    const ctx = document.getElementById('userChart').getContext('2d');
    window.userChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: [
                'Playing/ being sub in a game',
                'Not playing but is watching/ planning to watch a game',
                'No direct participation'
            ],
            datasets: [{
                data: [60, 16, 6],
                backgroundColor: [
                    '#4f46e5',
                    '#10b981',
                    '#f59e0b'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Update Charts Theme
function updateChartsTheme(theme) {
    const textColor = theme === 'dark' ? '#f9fafb' : '#1f2937';
    const gridColor = theme === 'dark' ? '#374151' : '#e5e7eb';

    [window.participantChart, window.subChart, window.watchChart, window.scatterChart, window.userChart].forEach(chart => {
        if (chart) {
            chart.options.scales = chart.options.scales || {};
            if (chart.options.scales.y) {
                chart.options.scales.y.ticks = { color: textColor };
                chart.options.scales.y.grid = { color: gridColor };
            }
            chart.options.scales.x = chart.options.scales.x || {};
            if (chart.options.scales.x) {
                chart.options.scales.x.ticks = { color: textColor };
            }
            chart.update();
        }
    });
}

// Number Animation
function initAnimations() {
    const statValues = document.querySelectorAll('.stat-value');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateValue(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statValues.forEach(el => observer.observe(el));
}

function animateValue(element) {
    const target = parseFloat(element.getAttribute('data-target'));
    const duration = 1500;
    const start = 0;
    const startTime = performance.now();
    const isDecimal = target % 1 !== 0;
    const suffix = element.textContent.includes('%') ? '%' : (element.textContent.includes('$') ? '$' : '');

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const current = start + (target - start) * easeProgress;

        if (suffix === '$') {
            element.textContent = '$' + Math.floor(current).toLocaleString();
        } else if (suffix === '%') {
            element.textContent = Math.floor(current) + '%';
        } else if (isDecimal) {
            element.textContent = current.toFixed(2);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// Analytics Option Boxes
const analyticsData = {
    '1': {
        title: 'Playing & High Devotion',
        vigor: { delta: 0.57, pValue: 0.0084 },
        dedication: { delta: 0.65, pValue: 0.0003 },
        absorption: { delta: 0.48, pValue: 0.0009 }
    },
    '2': {
        title: 'Playing & Medium Devotion',
        vigor: { delta: 0.53, pValue: 0.0084 },
        dedication: { delta: 0.47, pValue: 0.0003 },
        absorption: { delta: 0.42, pValue: 0.0009 }
    },
    '3': {
        title: 'Playing & Low Devotion',
        vigor: { delta: 0.39, pValue: 0.0084 },
        dedication: { delta: 0.44, pValue: 0.0003 },
        absorption: { delta: 0.33, pValue: 0.0009 }
    },
    '4': {
        title: 'Watching but Not Playing',
        vigor: { delta: 0.06, pValue: 0.014 },
        dedication: { delta: -0.19, pValue: 0.237 },
        absorption: { delta: 0.19, pValue: 0.3 }
    },
    '5': {
        title: 'No Direct Participation',
        vigor: { delta: -0.17, pValue: 0.235 },
        dedication: { delta: 0, pValue: 0.296 },
        absorption: { delta: 0.33, pValue: 0.363 }
    }
};

function initOptionBoxes() {
    const optionBoxes = document.querySelectorAll('.option-box');
    const detailCard = document.getElementById('analyticsDetail');
    const detailTitle = document.getElementById('detailTitle');

    // Table elements
    const tableVigorDelta = document.getElementById('tableVigorDelta');
    const tableDedicationDelta = document.getElementById('tableDedicationDelta');
    const tableAbsorptionDelta = document.getElementById('tableAbsorptionDelta');
    const tableVigorP = document.getElementById('tableVigorP');
    const tableDedicationP = document.getElementById('tableDedicationP');
    const tableAbsorptionP = document.getElementById('tableAbsorptionP');

    optionBoxes.forEach(box => {
        box.addEventListener('click', function() {
            const option = this.getAttribute('data-option');
            const data = analyticsData[option];

            // Toggle active state
            optionBoxes.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Update title
            detailTitle.textContent = data.title;

            // Update table
            tableVigorDelta.textContent = data.vigor.delta;
            tableDedicationDelta.textContent = data.dedication.delta;
            tableAbsorptionDelta.textContent = data.absorption.delta;
            tableVigorP.textContent = data.vigor.pValue;
            tableDedicationP.textContent = data.dedication.pValue;
            tableAbsorptionP.textContent = data.absorption.pValue;

            // Show detail card
            detailCard.style.display = 'block';
        });
    });
}
