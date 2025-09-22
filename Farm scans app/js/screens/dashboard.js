// Dashboard Screen for FarmScan
window.DashboardScreen = {
    load() {
        const container = document.getElementById('dashboard-screen');
        const user = window.app.userData;
        const farmerName = user.name || 'Farmer';
        
        container.innerHTML = `
            <div class="p-4 space-y-6">
                <!-- Welcome Section -->
                <div class="bg-gradient-to-r from-primary to-secondary text-white rounded-lg p-6">
                    <div class="flex items-center justify-between">
                        <div>
                            <h1 class="text-xl font-bold">${window.translator.getText('welcome')}, ${farmerName}!</h1>
                            <p class="text-sm opacity-90 mt-1">${this.getGreetingMessage()}</p>
                        </div>
                        <div class="text-right">
                            <div class="text-2xl">🌾</div>
                            <div class="text-xs mt-1">${this.getCurrentDate()}</div>
                        </div>
                    </div>
                </div>

                <!-- Quick Stats -->
                <div class="grid grid-cols-2 gap-4">
                    <div class="bg-white rounded-lg p-4 shadow-sm border">
                        <div class="flex items-center">
                            <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                <i class="fas fa-seedling text-green-600"></i>
                            </div>
                            <div class="ml-3">
                                <div class="text-sm text-gray-600" data-translate="crop_health">${window.translator.getText('crop_health')}</div>
                                <div class="font-bold text-lg text-green-600" id="crop-health-status">85%</div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-white rounded-lg p-4 shadow-sm border">
                        <div class="flex items-center">
                            <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                <i class="fas fa-tint text-blue-600"></i>
                            </div>
                            <div class="ml-3">
                                <div class="text-sm text-gray-600">${window.translator.getText('soil_status')}</div>
                                <div class="font-bold text-lg text-blue-600" id="soil-status">Good</div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Weather Widget -->
                <div class="bg-white rounded-lg p-4 shadow-sm border">
                    <div class="flex items-center justify-between mb-3">
                        <h3 class="font-semibold text-gray-800">Weather Today</h3>
                        <i class="fas fa-sun text-yellow-500 text-xl"></i>
                    </div>
                    <div class="grid grid-cols-3 gap-4 text-center">
                        <div>
                            <div class="text-2xl font-bold text-gray-800" id="temperature">28°C</div>
                            <div class="text-xs text-gray-600">Temp</div>
                        </div>
                        <div>
                            <div class="text-2xl font-bold text-blue-600" id="humidity">65%</div>
                            <div class="text-xs text-gray-600">Humidity</div>
                        </div>
                        <div>
                            <div class="text-2xl font-bold text-gray-600" id="wind">12 km/h</div>
                            <div class="text-xs text-gray-600">Wind</div>
                        </div>
                    </div>
                </div>

                <!-- Quick Actions -->
                <div class="bg-white rounded-lg p-4 shadow-sm border">
                    <h3 class="font-semibold text-gray-800 mb-4" data-translate="quick_actions">${window.translator.getText('quick_actions')}</h3>
                    <div class="grid grid-cols-2 gap-3">
                        <button class="quick-action-btn flex flex-col items-center p-4 bg-green-50 hover:bg-green-100 rounded-lg border border-green-200 transition-all" data-action="scan">
                            <i class="fas fa-camera text-2xl text-green-600 mb-2"></i>
                            <span class="text-sm font-medium text-green-800" data-translate="scan_crop">${window.translator.getText('scan_crop')}</span>
                        </button>
                        
                        <button class="quick-action-btn flex flex-col items-center p-4 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition-all" data-action="soil">
                            <i class="fas fa-seedling text-2xl text-blue-600 mb-2"></i>
                            <span class="text-sm font-medium text-blue-800" data-translate="check_soil">${window.translator.getText('check_soil')}</span>
                        </button>
                        
                        <button class="quick-action-btn flex flex-col items-center p-4 bg-yellow-50 hover:bg-yellow-100 rounded-lg border border-yellow-200 transition-all" data-action="alerts">
                            <i class="fas fa-exclamation-triangle text-2xl text-yellow-600 mb-2"></i>
                            <span class="text-sm font-medium text-yellow-800" data-translate="alerts">${window.translator.getText('alerts')}</span>
                        </button>
                        
                        <button class="quick-action-btn flex flex-col items-center p-4 bg-purple-50 hover:bg-purple-100 rounded-lg border border-purple-200 transition-all" data-action="history">
                            <i class="fas fa-chart-line text-2xl text-purple-600 mb-2"></i>
                            <span class="text-sm font-medium text-purple-800" data-translate="view_history">${window.translator.getText('view_history')}</span>
                        </button>
                    </div>
                </div>

                <!-- Recent Activity -->
                <div class="bg-white rounded-lg p-4 shadow-sm border">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="font-semibold text-gray-800" data-translate="recent_alerts">${window.translator.getText('recent_alerts')}</h3>
                        <button class="text-sm text-primary font-medium">View All</button>
                    </div>
                    <div id="recent-activities">
                        <!-- Activities will be loaded here -->
                    </div>
                </div>

                <!-- Crop Status Chart -->
                <div class="bg-white rounded-lg p-4 shadow-sm border">
                    <h3 class="font-semibold text-gray-800 mb-4">Crop Health Trend</h3>
                    <div class="chart-container" style="height: 200px;">
                        <canvas id="crop-health-chart"></canvas>
                    </div>
                </div>

                <!-- Farm Overview -->
                <div class="bg-white rounded-lg p-4 shadow-sm border">
                    <h3 class="font-semibold text-gray-800 mb-4">Farm Overview</h3>
                    <div class="space-y-3">
                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div class="flex items-center">
                                <div class="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                                <span class="text-sm font-medium">Field A - Rice</span>
                            </div>
                            <span class="text-sm text-green-600 font-semibold">Healthy</span>
                        </div>
                        
                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div class="flex items-center">
                                <div class="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                                <span class="text-sm font-medium">Field B - Wheat</span>
                            </div>
                            <span class="text-sm text-yellow-600 font-semibold">Monitor</span>
                        </div>
                        
                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div class="flex items-center">
                                <div class="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                                <span class="text-sm font-medium">Field C - Corn</span>
                            </div>
                            <span class="text-sm text-green-600 font-semibold">Healthy</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        this.setupEventListeners();
        this.loadRecentActivities();
        this.loadCropHealthChart();
        this.loadRealTimeData();
    },

    setupEventListeners() {
        // Quick action buttons
        document.querySelectorAll('.quick-action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.currentTarget.dataset.action;
                this.handleQuickAction(action);
            });
        });
    },

    handleQuickAction(action) {
        switch (action) {
            case 'scan':
                window.app.navigateToScreen('monitoring');
                break;
            case 'soil':
                window.app.navigateToScreen('soil');
                break;
            case 'alerts':
                window.app.navigateToScreen('alerts');
                break;
            case 'history':
                // Show history modal or navigate to history screen
                this.showHistoryModal();
                break;
        }
    },

    loadRecentActivities() {
        const container = document.getElementById('recent-activities');
        const activities = this.getRecentActivities();
        
        if (activities.length === 0) {
            container.innerHTML = `
                <div class="text-center py-4 text-gray-500">
                    <i class="fas fa-info-circle text-2xl mb-2"></i>
                    <p class="text-sm">${window.translator.getText('no_alerts')}</p>
                </div>
            `;
        } else {
            container.innerHTML = activities.slice(0, 3).map(activity => `
                <div class="flex items-center p-3 border-l-4 ${this.getActivityBorderColor(activity.type)} bg-gray-50 rounded-r-lg mb-2">
                    <div class="flex-shrink-0">
                        <i class="fas fa-${this.getActivityIcon(activity.type)} text-lg ${this.getActivityTextColor(activity.type)}"></i>
                    </div>
                    <div class="ml-3 flex-1">
                        <p class="text-sm font-medium text-gray-800">${activity.title}</p>
                        <p class="text-xs text-gray-600">${this.formatTime(activity.time)}</p>
                    </div>
                </div>
            `).join('');
        }
    },

    loadCropHealthChart() {
        const ctx = document.getElementById('crop-health-chart').getContext('2d');
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Health Score',
                    data: [78, 81, 85, 83, 87, 85, 89],
                    borderColor: '#4CAF50',
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    borderWidth: 2,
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
                        max: 100,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    },

    loadRealTimeData() {
        // Simulate real-time data updates
        setInterval(() => {
            this.updateWeatherData();
            this.updateCropHealth();
        }, 30000); // Update every 30 seconds
    },

    updateWeatherData() {
        // Simulate weather data
        const temp = 25 + Math.random() * 10;
        const humidity = 60 + Math.random() * 20;
        const wind = 8 + Math.random() * 8;
        
        document.getElementById('temperature').textContent = Math.round(temp) + '°C';
        document.getElementById('humidity').textContent = Math.round(humidity) + '%';
        document.getElementById('wind').textContent = Math.round(wind) + ' km/h';
    },

    updateCropHealth() {
        const health = 80 + Math.random() * 15;
        document.getElementById('crop-health-status').textContent = Math.round(health) + '%';
        
        const status = health > 90 ? 'Excellent' : health > 75 ? 'Good' : health > 60 ? 'Fair' : 'Poor';
        document.getElementById('soil-status').textContent = status;
    },

    getRecentActivities() {
        // Mock data - in real app, fetch from API
        return [
            {
                type: 'pest',
                title: 'Pest detected in Field A',
                time: Date.now() - 1800000 // 30 minutes ago
            },
            {
                type: 'soil',
                title: 'Low moisture in Field B',
                time: Date.now() - 3600000 // 1 hour ago
            },
            {
                type: 'weather',
                title: 'Rain expected tomorrow',
                time: Date.now() - 7200000 // 2 hours ago
            }
        ];
    },

    getActivityBorderColor(type) {
        switch (type) {
            case 'pest': return 'border-l-red-500';
            case 'disease': return 'border-l-orange-500';
            case 'soil': return 'border-l-blue-500';
            case 'weather': return 'border-l-green-500';
            default: return 'border-l-gray-500';
        }
    },

    getActivityTextColor(type) {
        switch (type) {
            case 'pest': return 'text-red-500';
            case 'disease': return 'text-orange-500';
            case 'soil': return 'text-blue-500';
            case 'weather': return 'text-green-500';
            default: return 'text-gray-500';
        }
    },

    getActivityIcon(type) {
        switch (type) {
            case 'pest': return 'bug';
            case 'disease': return 'exclamation-triangle';
            case 'soil': return 'seedling';
            case 'weather': return 'cloud-rain';
            default: return 'info-circle';
        }
    },

    getGreetingMessage() {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning! Ready to check your crops?';
        if (hour < 17) return 'Good afternoon! How are your fields doing?';
        return 'Good evening! Time to review today\'s farm data.';
    },

    getCurrentDate() {
        return new Intl.DateTimeFormat(window.translator.getCurrentLanguage(), {
            month: 'short',
            day: 'numeric'
        }).format(new Date());
    },

    formatTime(timestamp) {
        const now = Date.now();
        const diff = now - timestamp;
        
        if (diff < 60000) return 'Just now';
        if (diff < 3600000) return Math.floor(diff / 60000) + 'm ago';
        if (diff < 86400000) return Math.floor(diff / 3600000) + 'h ago';
        return Math.floor(diff / 86400000) + 'd ago';
    },

    showHistoryModal() {
        // Create and show history modal
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content p-6">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-lg font-semibold">Farm History</h3>
                    <button class="close-modal text-gray-500">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="space-y-4">
                    <div class="p-3 bg-green-50 rounded-lg">
                        <div class="font-medium text-green-800">Crop Scan - Field A</div>
                        <div class="text-sm text-green-600">No issues found</div>
                        <div class="text-xs text-gray-500 mt-1">2 hours ago</div>
                    </div>
                    <div class="p-3 bg-yellow-50 rounded-lg">
                        <div class="font-medium text-yellow-800">Soil Check - Field B</div>
                        <div class="text-sm text-yellow-600">Low moisture detected</div>
                        <div class="text-xs text-gray-500 mt-1">4 hours ago</div>
                    </div>
                    <div class="p-3 bg-blue-50 rounded-lg">
                        <div class="font-medium text-blue-800">Weather Alert</div>
                        <div class="text-sm text-blue-600">Rain forecast for tomorrow</div>
                        <div class="text-xs text-gray-500 mt-1">6 hours ago</div>
                    </div>
                </div>
                <button class="btn-primary w-full mt-6">View Full History</button>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add close functionality
        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.remove();
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }
};