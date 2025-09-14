// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const ctaButton = document.querySelector('.cta-button');

    // Navigation between pages
    function showPage(targetPage) {
        // Hide all pages
        pages.forEach(page => {
            page.classList.remove('active');
        });
        
        // Show target page
        const targetElement = document.getElementById(targetPage);
        if (targetElement) {
            targetElement.classList.add('active');
        }
        
        // Update active nav link
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === targetPage) {
                link.classList.add('active');
            }
        });
        
        // Close mobile menu
        navMenu.classList.remove('active');
        
        // Initialize charts if dashboard page is shown
        if (targetPage === 'dashboard') {
            setTimeout(initializeCharts, 100);
        }
    }

    // Handle navigation clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.dataset.page;
            showPage(targetPage);
        });
    });

    // Handle CTA button click
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            const targetPage = this.dataset.target;
            showPage(targetPage);
        });
    }

    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });

    // Initialize with home page
    showPage('home');
});

// Chart functionality for dashboard
function initializeCharts() {
    // Survey results data with realistic variations (30 total responses)
    const surveyQuestions = [
        { sim: 25, nao: 5 }, // Question 1: 25 Sim, 5 Não
        { sim: 23, nao: 7 }, // Question 2: 23 Sim, 7 Não
        { sim: 22, nao: 8 }, // Question 3: 22 Sim, 8 Não
        { sim: 26, nao: 4 }, // Question 4: 26 Sim, 4 Não
        { sim: 27, nao: 3 }  // Question 5: 27 Sim, 3 Não
    ];

    // Question 1: Em sua jornada de trabalho, você trabalhou com pessoas de diferentes gerações?
    const question1Ctx = document.getElementById('question1Chart');
    if (question1Ctx) {
        drawSurveyPieChart(question1Ctx, surveyQuestions[0]);
    }

    // Question 2: No mercado de trabalho, você já presenciou dificuldades de comunicação ou colaboração entre diferentes gerações?
    const question2Ctx = document.getElementById('question2Chart');
    if (question2Ctx) {
        drawSurveyPieChart(question2Ctx, surveyQuestions[1]);
    }

    // Question 3: Você já presenciou pré-conceitos entre gerações?
    const question3Ctx = document.getElementById('question3Chart');
    if (question3Ctx) {
        drawSurveyPieChart(question3Ctx, surveyQuestions[2]);
    }

    // Question 4: Você já percebeu se os jovens normalmente são invalidados por sua idade ou experiência no mercado de trabalho?
    const question4Ctx = document.getElementById('question4Chart');
    if (question4Ctx) {
        drawSurveyPieChart(question4Ctx, surveyQuestions[3]);
    }

    // Question 5: Você acha que diferente das gerações atuais, as gerações antigas podem obter dificuldade de adaptação em determinados âmbitos devido a tecnologias emergentes?
    const question5Ctx = document.getElementById('question5Chart');
    if (question5Ctx) {
        drawSurveyPieChart(question5Ctx, surveyQuestions[4]);
    }

    // Add hover functionality to all charts
    addChartHoverFunctionality();
}

// Survey Pie Chart Function - Handles mixed responses with interactivity
function drawSurveyPieChart(canvas, responses) {
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 60;
    
    const total = responses.sim + responses.nao;
    const simPercentage = Math.round((responses.sim / total) * 100);
    const naoPercentage = Math.round((responses.nao / total) * 100);
    
    // Colors
    const simColor = '#3b82f6';
    const naoColor = '#ef4444';
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Calculate angles
    const simAngle = (responses.sim / total) * 2 * Math.PI;
    const naoAngle = (responses.nao / total) * 2 * Math.PI;
    
    let currentAngle = -Math.PI / 2; // Start at top
    
    // Draw "Sim" slice
    if (responses.sim > 0) {
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + simAngle);
        ctx.closePath();
        ctx.fillStyle = simColor;
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        // Draw "Sim" percentage label
        if (simPercentage > 10) { // Only show label if slice is big enough
            const labelAngle = currentAngle + simAngle / 2;
            const labelX = centerX + Math.cos(labelAngle) * (radius * 0.7);
            const labelY = centerY + Math.sin(labelAngle) * (radius * 0.7);
            
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 16px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(`${simPercentage}%`, labelX, labelY);
        }
        
        currentAngle += simAngle;
    }
    
    // Draw "Não" slice
    if (responses.nao > 0) {
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + naoAngle);
        ctx.closePath();
        ctx.fillStyle = naoColor;
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        // Draw "Não" percentage label
        if (naoPercentage > 10) { // Only show label if slice is big enough
            const labelAngle = currentAngle + naoAngle / 2;
            const labelX = centerX + Math.cos(labelAngle) * (radius * 0.7);
            const labelY = centerY + Math.sin(labelAngle) * (radius * 0.7);
            
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 16px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(`${naoPercentage}%`, labelX, labelY);
        }
    }
    
    // Draw center total
    ctx.fillStyle = '#333';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(`${total}`, centerX, centerY - 5);
    ctx.font = '12px Arial';
    ctx.fillText('respostas', centerX, centerY + 15);
    
    // Draw legend
    const legendY = centerY + radius + 30;
    
    // "Sim" legend
    ctx.fillStyle = simColor;
    ctx.fillRect(centerX - 120, legendY, 20, 15);
    ctx.fillStyle = '#333';
    ctx.font = '14px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`Sim (${responses.sim} - ${simPercentage}%)`, centerX - 95, legendY + 12);
    
    // "Não" legend
    ctx.fillStyle = naoColor;
    ctx.fillRect(centerX + 20, legendY, 20, 15);
    ctx.fillStyle = '#333';
    ctx.fillText(`Não (${responses.nao} - ${naoPercentage}%)`, centerX + 45, legendY + 12);
    
    // Store data for hover functionality
    canvas.chartData = {
        centerX, centerY, radius, responses, total, simPercentage, naoPercentage,
        simAngle, naoAngle, simColor: '#3b82f6', naoColor: '#ef4444'
    };
}

// Add hover functionality to charts
function addChartHoverFunctionality() {
    const charts = ['question1Chart', 'question2Chart', 'question3Chart', 'question4Chart', 'question5Chart'];
    
    charts.forEach(chartId => {
        const canvas = document.getElementById(chartId);
        if (canvas && canvas.chartData) {
            // Create tooltip element
            const tooltip = document.createElement('div');
            tooltip.className = 'chart-tooltip';
            tooltip.style.cssText = `
                position: absolute;
                background: rgba(0, 0, 0, 0.8);
                color: white;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 12px;
                pointer-events: none;
                z-index: 1000;
                display: none;
                box-shadow: 0 2px 8px rgba(0,0,0,0.2);
            `;
            document.body.appendChild(tooltip);
            
            // Mouse move handler
            canvas.addEventListener('mousemove', function(e) {
                const rect = canvas.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const data = canvas.chartData;
                const dx = x - data.centerX;
                const dy = y - data.centerY;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance <= data.radius) {
                    let angle = Math.atan2(dy, dx);
                    if (angle < 0) angle += 2 * Math.PI;
                    
                    // Adjust angle to start from top (-π/2)
                    angle = (angle + Math.PI / 2) % (2 * Math.PI);
                    
                    let tooltipText = '';
                    let hoveredSection = null;
                    
                    // Check which section is being hovered
                    if (angle < data.simAngle) {
                        // Hovering over "Sim" section
                        tooltipText = `Sim: ${data.responses.sim} respostas (${data.simPercentage}%)`;
                        hoveredSection = 'sim';
                    } else {
                        // Hovering over "Não" section
                        tooltipText = `Não: ${data.responses.nao} respostas (${data.naoPercentage}%)`;
                        hoveredSection = 'nao';
                    }
                    
                    // Show tooltip
                    tooltip.textContent = tooltipText;
                    tooltip.style.display = 'block';
                    tooltip.style.left = (e.clientX + 10) + 'px';
                    tooltip.style.top = (e.clientY - 10) + 'px';
                    
                    // Change cursor
                    canvas.style.cursor = 'pointer';
                    
                    // Highlight hovered section (optional visual feedback)
                    highlightChartSection(canvas, hoveredSection);
                } else {
                    tooltip.style.display = 'none';
                    canvas.style.cursor = 'default';
                    // Redraw original chart
                    const responses = data.responses;
                    drawSurveyPieChart(canvas, responses);
                }
            });
            
            // Mouse leave handler
            canvas.addEventListener('mouseleave', function() {
                tooltip.style.display = 'none';
                canvas.style.cursor = 'default';
                // Redraw original chart
                const responses = canvas.chartData.responses;
                drawSurveyPieChart(canvas, responses);
            });
        }
    });
}

// Highlight chart section on hover
function highlightChartSection(canvas, section) {
    const ctx = canvas.getContext('2d');
    const data = canvas.chartData;
    const centerX = data.centerX;
    const centerY = data.centerY;
    const radius = data.radius;
    
    // Clear and redraw with highlight
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let currentAngle = -Math.PI / 2;
    
    // Draw "Sim" slice
    if (data.responses.sim > 0) {
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + data.simAngle);
        ctx.closePath();
        
        // Highlight if this section is hovered
        if (section === 'sim') {
            ctx.fillStyle = '#2563eb'; // Darker blue for highlight
            ctx.globalAlpha = 1;
        } else {
            ctx.fillStyle = data.simColor;
            ctx.globalAlpha = 0.8;
        }
        
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        currentAngle += data.simAngle;
    }
    
    // Draw "Não" slice
    if (data.responses.nao > 0) {
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + data.naoAngle);
        ctx.closePath();
        
        // Highlight if this section is hovered
        if (section === 'nao') {
            ctx.fillStyle = '#dc2626'; // Darker red for highlight
            ctx.globalAlpha = 1;
        } else {
            ctx.fillStyle = data.naoColor;
            ctx.globalAlpha = 0.8;
        }
        
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 3;
        ctx.stroke();
    }
    
    // Reset alpha
    ctx.globalAlpha = 1;
    
    // Redraw center text and legend
    ctx.fillStyle = '#333';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(`${data.total}`, centerX, centerY - 5);
    ctx.font = '12px Arial';
    ctx.fillText('respostas', centerX, centerY + 15);
    
    // Redraw legend
    const legendY = centerY + radius + 30;
    
    ctx.fillStyle = data.simColor;
    ctx.fillRect(centerX - 120, legendY, 20, 15);
    ctx.fillStyle = '#333';
    ctx.font = '14px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`Sim (${data.responses.sim} - ${data.simPercentage}%)`, centerX - 95, legendY + 12);
    
    ctx.fillStyle = data.naoColor;
    ctx.fillRect(centerX + 20, legendY, 20, 15);
    ctx.fillStyle = '#333';
    ctx.fillText(`Não (${data.responses.nao} - ${data.naoPercentage}%)`, centerX + 45, legendY + 12);
}

// Original Pie Chart Function (kept for compatibility)
function drawPieChart(canvas, data) {
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 20;
    
    let total = 0;
    Object.values(data).forEach(item => total += item.value);
    
    let currentAngle = -Math.PI / 2;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw pie slices
    Object.entries(data).forEach(([label, item]) => {
        const sliceAngle = (item.value / total) * 2 * Math.PI;
        
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fillStyle = item.color;
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Draw labels
        const labelAngle = currentAngle + sliceAngle / 2;
        const labelX = centerX + Math.cos(labelAngle) * (radius * 0.7);
        const labelY = centerY + Math.sin(labelAngle) * (radius * 0.7);
        
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`${item.value}%`, labelX, labelY);
        
        currentAngle += sliceAngle;
    });
    
    // Draw legend
    let legendY = 20;
    Object.entries(data).forEach(([label, item]) => {
        ctx.fillStyle = item.color;
        ctx.fillRect(canvas.width - 120, legendY, 15, 15);
        ctx.fillStyle = '#333';
        ctx.font = '12px Arial';
        ctx.textAlign = 'left';
        ctx.fillText(label, canvas.width - 100, legendY + 12);
        legendY += 25;
    });
}

// Bar Chart Function
function drawBarChart(canvas, data) {
    const ctx = canvas.getContext('2d');
    const padding = 40;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;
    
    const maxValue = Math.max(...Object.values(data));
    const barWidth = chartWidth / Object.keys(data).length;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw bars
    Object.entries(data).forEach(([label, value], index) => {
        const barHeight = (value / maxValue) * chartHeight;
        const x = padding + index * barWidth + barWidth * 0.1;
        const y = canvas.height - padding - barHeight;
        const width = barWidth * 0.8;
        
        // Draw bar
        const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
        gradient.addColorStop(0, '#10b981');
        gradient.addColorStop(1, '#059669');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, width, barHeight);
        
        // Draw value on top
        ctx.fillStyle = '#333';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(value + '%', x + width / 2, y - 5);
        
        // Draw label
        ctx.save();
        ctx.translate(x + width / 2, canvas.height - 10);
        ctx.rotate(-Math.PI / 6);
        ctx.textAlign = 'right';
        ctx.font = '11px Arial';
        ctx.fillText(label, 0, 0);
        ctx.restore();
    });
}

// Line Chart Function
function drawLineChart(canvas, data) {
    const ctx = canvas.getContext('2d');
    const padding = 40;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;
    
    const maxValue = Math.max(...Object.values(data));
    const minValue = Math.min(...Object.values(data));
    const valueRange = maxValue - minValue;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw grid lines
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    
    // Horizontal grid lines
    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(canvas.width - padding, y);
        ctx.stroke();
        
        // Y-axis labels
        const value = maxValue - (valueRange / 5) * i;
        ctx.fillStyle = '#6b7280';
        ctx.font = '10px Arial';
        ctx.textAlign = 'right';
        ctx.fillText(Math.round(value) + '%', padding - 5, y + 3);
    }
    
    // Draw line
    const points = Object.entries(data);
    const stepX = chartWidth / (points.length - 1);
    
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    points.forEach(([label, value], index) => {
        const x = padding + index * stepX;
        const y = padding + chartHeight - ((value - minValue) / valueRange) * chartHeight;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
        
        // Draw points
        ctx.save();
        ctx.fillStyle = '#2563eb';
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.fill();
        ctx.restore();
        
        // Draw labels
        ctx.fillStyle = '#6b7280';
        ctx.font = '11px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(label, x, canvas.height - 10);
    });
    
    ctx.stroke();
}

// Smooth scrolling for better UX
function smoothScrollTo(element) {
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Add loading animation for charts
function showLoadingAnimation(canvas) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#e5e7eb';
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Carregando dados...', canvas.width / 2, canvas.height / 2);
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add animation classes to cards
    const cards = document.querySelectorAll('.solution-card, .dashboard-card, .forms-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Add hover effects for interactive elements
document.addEventListener('DOMContentLoaded', function() {
    const interactiveElements = document.querySelectorAll('.solution-card, .dashboard-card');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});
