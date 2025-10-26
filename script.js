// Community Impact Tracker - Interactive JavaScript
class CommunityImpactTracker {
    constructor() {
        this.currentSection = 'dashboard';
        this.initiatives = [];
        this.charts = {};
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeCharts();
        this.loadSampleData();
        this.startRealTimeUpdates();
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const section = e.currentTarget.dataset.section;
                this.switchSection(section);
            });
        });

        // Modal functionality
        const modal = document.getElementById('initiativeModal');
        const addBtn = document.getElementById('addInitiativeBtn');
        const closeBtn = document.querySelector('.close');
        const cancelBtn = document.getElementById('cancelBtn');
        const saveBtn = document.getElementById('saveBtn');

        addBtn.addEventListener('click', () => this.openModal());
        closeBtn.addEventListener('click', () => this.closeModal());
        cancelBtn.addEventListener('click', () => this.closeModal());
        saveBtn.addEventListener('click', () => this.saveInitiative());

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal();
            }
        });
    }

    switchSection(sectionName) {
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');

        // Update content
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionName).classList.add('active');

        this.currentSection = sectionName;

        // Initialize charts if switching to dashboard
        if (sectionName === 'dashboard') {
            this.initializeCharts();
        }
    }

    initializeCharts() {
        // Impact Over Time Chart
        const impactCtx = document.getElementById('impactChart');
        if (impactCtx && !this.charts.impact) {
            this.charts.impact = new Chart(impactCtx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Lives Impacted',
                        data: [850, 920, 1050, 1100, 1180, 1247],
                        borderColor: '#667eea',
                        backgroundColor: 'rgba(102, 126, 234, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: {
                                color: 'rgba(0, 0, 0, 0.1)'
                            }
                        },
                        x: {
                            grid: {
                                display: false
                            }
                        }
                    }
                }
            });
        }

        // Project Categories Chart
        const categoryCtx = document.getElementById('categoryChart');
        if (categoryCtx && !this.charts.category) {
            this.charts.category = new Chart(categoryCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Education', 'Health', 'Environment', 'Social Services'],
                    datasets: [{
                        data: [35, 25, 20, 20],
                        backgroundColor: [
                            '#ff6b6b',
                            '#4ecdc4',
                            '#45b7d1',
                            '#f093fb'
                        ],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                padding: 20,
                                usePointStyle: true
                            }
                        }
                    }
                }
            });
        }
    }

    loadSampleData() {
        // Sample initiatives data
        this.initiatives = [
            {
                id: 1,
                name: 'Community Garden Project',
                description: 'Creating sustainable food sources for low-income families',
                category: 'environment',
                status: 'active',
                progress: 85,
                raised: 3200,
                goal: 4000,
                volunteers: 45
            },
            {
                id: 2,
                name: 'Digital Literacy Program',
                description: 'Teaching essential computer skills to seniors and underserved communities',
                category: 'education',
                status: 'planning',
                progress: 25,
                raised: 1800,
                goal: 5000,
                volunteers: 12
            },
            {
                id: 3,
                name: 'Mental Health Support Group',
                description: 'Weekly support meetings for community members facing mental health challenges',
                category: 'health',
                status: 'completed',
                progress: 100,
                raised: 5000,
                goal: 5000,
                volunteers: 28
            }
        ];
    }

    openModal() {
        document.getElementById('initiativeModal').style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        document.getElementById('initiativeModal').style.display = 'none';
        document.body.style.overflow = 'auto';
        document.getElementById('initiativeForm').reset();
    }

    saveInitiative() {
        const form = document.getElementById('initiativeForm');
        const formData = new FormData(form);
        
        const newInitiative = {
            id: Date.now(),
            name: document.getElementById('initiativeName').value,
            description: document.getElementById('initiativeDescription').value,
            category: document.getElementById('initiativeCategory').value,
            status: 'planning',
            progress: 0,
            raised: 0,
            goal: parseInt(document.getElementById('initiativeGoal').value),
            volunteers: 0
        };

        this.initiatives.push(newInitiative);
        this.updateInitiativesDisplay();
        this.closeModal();
        this.showNotification('Initiative added successfully!', 'success');
    }

    updateInitiativesDisplay() {
        const grid = document.querySelector('.initiatives-grid');
        grid.innerHTML = '';

        this.initiatives.forEach(initiative => {
            const card = this.createInitiativeCard(initiative);
            grid.appendChild(card);
        });
    }

    createInitiativeCard(initiative) {
        const card = document.createElement('div');
        card.className = 'initiative-card';
        
        const statusClass = initiative.status === 'active' ? 'active' : 
                           initiative.status === 'completed' ? 'completed' : 'planning';

        card.innerHTML = `
            <div class="initiative-header">
                <h3>${initiative.name}</h3>
                <span class="status ${statusClass}">${initiative.status}</span>
            </div>
            <p>${initiative.description}</p>
            <div class="initiative-stats">
                <div class="stat">
                    <span class="value">${initiative.progress}%</span>
                    <span class="label">Complete</span>
                </div>
                <div class="stat">
                    <span class="value">$${initiative.raised.toLocaleString()}</span>
                    <span class="label">Raised</span>
                </div>
                <div class="stat">
                    <span class="value">${initiative.volunteers}</span>
                    <span class="label">Volunteers</span>
                </div>
            </div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${initiative.progress}%"></div>
            </div>
        `;

        return card;
    }

    startRealTimeUpdates() {
        // Simulate real-time data updates
        setInterval(() => {
            this.updateStats();
            this.updateAIInsights();
        }, 30000); // Update every 30 seconds
    }

    updateStats() {
        // Simulate live data updates
        const stats = document.querySelectorAll('.stat-content h3');
        if (stats.length >= 4) {
            // Update lives impacted
            const currentLives = parseInt(stats[0].textContent.replace(/,/g, ''));
            const newLives = currentLives + Math.floor(Math.random() * 5);
            stats[0].textContent = newLives.toLocaleString();

            // Update active projects
            const currentProjects = parseInt(stats[1].textContent);
            if (Math.random() < 0.1) { // 10% chance of new project
                stats[1].textContent = currentProjects + 1;
            }

            // Update funds raised
            const currentFunds = parseInt(stats[2].textContent.replace(/[$,]/g, ''));
            const newFunds = currentFunds + Math.floor(Math.random() * 100);
            stats[2].textContent = '$' + newFunds.toLocaleString();

            // Update volunteers
            const currentVolunteers = parseInt(stats[3].textContent);
            if (Math.random() < 0.15) { // 15% chance of new volunteer
                stats[3].textContent = currentVolunteers + 1;
            }
        }
    }

    updateAIInsights() {
        // Simulate AI insights updates
        const aiCards = document.querySelectorAll('.ai-card');
        
        // Update impact prediction
        const predictionCard = aiCards[0];
        if (predictionCard) {
            const predictionText = predictionCard.querySelector('p');
            const newPrediction = Math.floor(Math.random() * 50) + 100;
            predictionText.innerHTML = `Based on current trends, your community garden project is predicted to impact <strong>${newPrediction} additional families</strong> by next quarter.`;
        }

        // Update sentiment analysis
        const sentimentCard = aiCards[2];
        if (sentimentCard) {
            const sentimentItems = sentimentCard.querySelectorAll('.sentiment-value');
            if (sentimentItems.length >= 3) {
                const positive = Math.floor(Math.random() * 20) + 70;
                const neutral = Math.floor(Math.random() * 15) + 10;
                const negative = 100 - positive - neutral;
                
                sentimentItems[0].textContent = positive + '%';
                sentimentItems[1].textContent = neutral + '%';
                sentimentItems[2].textContent = negative + '%';
            }
        }
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#27ae60' : '#3498db'};
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
        `;
        notification.textContent = message;

        document.body.appendChild(notification);

        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // AI-powered features simulation
    generateAIRecommendations() {
        const recommendations = [
            "Consider partnering with local schools for the digital literacy program",
            "Increase social media presence to boost volunteer recruitment by 23%",
            "Focus on evening hours for mental health support group meetings",
            "Implement a mentorship program to increase retention",
            "Create a mobile app for easier volunteer coordination",
            "Partner with local businesses for funding opportunities"
        ];

        return recommendations[Math.floor(Math.random() * recommendations.length)];
    }

    analyzeSentiment(text) {
        // Simple sentiment analysis simulation
        const positiveWords = ['great', 'amazing', 'wonderful', 'excellent', 'fantastic', 'love', 'happy'];
        const negativeWords = ['bad', 'terrible', 'awful', 'hate', 'disappointed', 'sad', 'angry'];
        
        const words = text.toLowerCase().split(' ');
        let score = 0;
        
        words.forEach(word => {
            if (positiveWords.includes(word)) score++;
            if (negativeWords.includes(word)) score--;
        });
        
        if (score > 0) return 'positive';
        if (score < 0) return 'negative';
        return 'neutral';
    }

    predictImpact(initiative) {
        // Simple impact prediction based on historical data
        const baseImpact = initiative.volunteers * 2.5;
        const fundingMultiplier = initiative.raised / initiative.goal;
        const timeMultiplier = initiative.progress / 100;
        
        return Math.floor(baseImpact * fundingMultiplier * timeMultiplier);
    }
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.communityTracker = new CommunityImpactTracker();
    
    // Add some interactive features
    console.log('🚀 Community Impact Tracker initialized!');
    console.log('💡 AI Features: Impact prediction, sentiment analysis, smart recommendations');
    console.log('📊 Real-time updates every 30 seconds');
    
    // Simulate some initial activity
    setTimeout(() => {
        window.communityTracker.showNotification('Welcome to Community Impact Tracker!', 'success');
    }, 1000);
});

// Add some fun interactive effects
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects to stat cards
    document.querySelectorAll('.stat-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add click effects to buttons
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = btn.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            btn.style.position = 'relative';
            btn.style.overflow = 'hidden';
            btn.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);
