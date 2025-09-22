// Soil Health Monitoring Screen for FarmScan PWA
window.SoilScreen = {
    sensorData: {},
    charts: {},
    isLiveMode: true,
    selectedField: 'all',

    load() {
        const container = document.getElementById('soil-screen');
        
        container.innerHTML = `
            <div class="flex flex-col h-full">
                <!-- Header -->
                <div class="bg-primary text-white p-4">
                    <div class="flex items-center justify-between">
                        <div>
                            <h2 class="text-xl font-bold" data-translate="soil_health">${window.translator.getText('soil_health')}</h2>
                            <p class="text-sm opacity-80">Real-time sensor monitoring</p>
                        </div>
                        <div class="flex space-x-2">
                            <button id="live-toggle" class="px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm">
                                <i class="fas fa-circle text-green-400 mr-1 pulse-green"></i>
                                LIVE
                            </button>
                            <button id="refresh-data" class="p-2 bg-white bg-opacity-20 rounded-lg">
                                <i class="fas fa-sync-alt"></i>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Field Selection -->
                <div class="bg-white border-b border-gray-200 p-4">
                    <select id="field-selector" class="form-select w-full">
                        <option value="all">All Fields</option>
                        <option value="field-a">Field A - Rice</option>
                        <option value="field-b">Field B - Wheat</option>
                        <option value="field-c">Field C - Corn</option>
                    </select>
                </div>

                <!-- Sensor Overview Cards -->
                <div class="p-4 bg-gray-50">
                    <div class="grid grid-cols-2 gap-4 mb-4">
                        <div class="sensor-card moisture">
                            <div class="flex items-center justify-between mb-2">
                                <div class="flex items-center">
                                    <i class="fas fa-tint text-blue-500 mr-2"></i>
                                    <span class="text-sm font-medium">${window.translator.getText('moisture_level')}</span>
                                </div>
                                <span id="moisture-status" class="badge badge-success">Optimal</span>
                            </div>
                            <div class="text-2xl font-bold text-blue-600" id="moisture-value">65%</div>
                            <div class="text-xs text-gray-500 mt-1">Target: 60-70%</div>
                            <div class="progress-bar mt-2">
                                <div id="moisture-progress" class="progress-fill bg-blue-500" style="width: 65%"></div>
                            </div>
                        </div>

                        <div class="sensor-card ph">
                            <div class="flex items-center justify-between mb-2">
                                <div class="flex items-center">
                                    <i class="fas fa-flask text-purple-500 mr-2"></i>
                                    <span class="text-sm font-medium">${window.translator.getText('ph_level')}</span>
                                </div>
                                <span id="ph-status" class="badge badge-success">Good</span>
                            </div>
                            <div class="text-2xl font-bold text-purple-600" id="ph-value">6.8</div>
                            <div class="text-xs text-gray-500 mt-1">Target: 6.0-7.0</div>
                            <div class="progress-bar mt-2">
                                <div id="ph-progress" class="progress-fill bg-purple-500" style="width: 80%"></div>
                            </div>
                        </div>

                        <div class="sensor-card temperature">
                            <div class="flex items-center justify-between mb-2">
                                <div class="flex items-center">
                                    <i class="fas fa-thermometer-half text-orange-500 mr-2"></i>
                                    <span class="text-sm font-medium">${window.translator.getText('temperature')}</span>
                                </div>
                                <span id="temp-status" class="badge badge-success">Normal</span>
                            </div>
                            <div class="text-2xl font-bold text-orange-600" id="temp-value">26°C</div>
                            <div class="text-xs text-gray-500 mt-1">Target: 22-28°C</div>
                            <div class="progress-bar mt-2">
                                <div id="temp-progress" class="progress-fill bg-orange-500" style="width: 67%"></div>
                            </div>
                        </div>

                        <div class="sensor-card humidity">
                            <div class="flex items-center justify-between mb-2">
                                <div class="flex items-center">
                                    <i class="fas fa-cloud text-cyan-500 mr-2"></i>
                                    <span class="text-sm font-medium">${window.translator.getText('humidity')}</span>
                                </div>
                                <span id="humidity-status" class="badge badge-warning">High</span>
                            </div>
                            <div class="text-2xl font-bold text-cyan-600" id="humidity-value">78%</div>
                            <div class="text-xs text-gray-500 mt-1">Target: 50-70%</div>
                            <div class="progress-bar mt-2">
                                <div id="humidity-progress" class="progress-fill bg-cyan-500" style="width: 78%"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Detailed Analysis -->
                <div class="flex-1 overflow-y-auto bg-white">
                    <!-- NPK Levels -->
                    <div class="p-4 border-b border-gray-200">
                        <h3 class="font-semibold text-gray-800 mb-4">Nutrient Analysis (NPK)</h3>
                        <div class="space-y-3">
                            <div class="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                                <div class="flex items-center">
                                    <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                        <span class="text-xs font-bold text-green-600">N</span>
                                    </div>
                                    <div>
                                        <div class="font-medium text-gray-800">${window.translator.getText('nitrogen')}</div>
                                        <div class="text-sm text-gray-600">Essential for leaf growth</div>
                                    </div>
                                </div>
                                <div class="text-right">
                                    <div class="font-bold text-green-600" id="nitrogen-value">45 ppm</div>
                                    <div class="text-xs text-gray-500">Good</div>
                                </div>
                            </div>

                            <div class="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                                <div class="flex items-center">
                                    <div class="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                                        <span class="text-xs font-bold text-orange-600">P</span>
                                    </div>
                                    <div>
                                        <div class="font-medium text-gray-800">${window.translator.getText('phosphorus')}</div>
                                        <div class="text-sm text-gray-600">Root development</div>
                                    </div>
                                </div>
                                <div class="text-right">
                                    <div class="font-bold text-orange-600" id="phosphorus-value">12 ppm</div>
                                    <div class="text-xs text-gray-500">Low</div>
                                </div>
                            </div>

                            <div class="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                                <div class="flex items-center">
                                    <div class="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                                        <span class="text-xs font-bold text-purple-600">K</span>
                                    </div>
                                    <div>
                                        <div class="font-medium text-gray-800">${window.translator.getText('potassium')}</div>
                                        <div class="text-sm text-gray-600">Disease resistance</div>
                                    </div>
                                </div>
                                <div class="text-right">
                                    <div class="font-bold text-purple-600" id="potassium-value">38 ppm</div>
                                    <div class="text-xs text-gray-500">Good</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Historical Chart -->
                    <div class="p-4 border-b border-gray-200">
                        <div class="flex items-center justify-between mb-4">
                            <h3 class="font-semibold text-gray-800">24-Hour Trends</h3>
                            <div class="flex space-x-2">
                                <button class="chart-filter-btn active" data-metric="moisture">Moisture</button>
                                <button class="chart-filter-btn" data-metric="ph">pH</button>
                                <button class="chart-filter-btn" data-metric="temp">Temp</button>
                            </div>
                        </div>
                        <div class="chart-container" style="height: 200px;">
                            <canvas id="soil-trend-chart"></canvas>
                        </div>
                    </div>

                    <!-- Recommendations -->
                    <div class="p-4 border-b border-gray-200">
                        <h3 class="font-semibold text-gray-800 mb-4">Smart Recommendations</h3>
                        <div id="recommendations-list" class="space-y-3">
                            <!-- Recommendations will be loaded here -->
                        </div>
                    </div>

                    <!-- Sensor Status -->
                    <div class="p-4 border-b border-gray-200">
                        <h3 class="font-semibold text-gray-800 mb-4">Sensor Network Status</h3>
                        <div class="grid grid-cols-1 gap-3">
                            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div class="flex items-center">
                                    <div class="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                                    <div>
                                        <div class="font-medium text-gray-800">Moisture Sensor #1</div>
                                        <div class="text-sm text-gray-600">Field A, Section 1</div>
                                    </div>
                                </div>
                                <div class="flex items-center">
                                    <span class="text-sm text-gray-500 mr-2">Battery: 85%</span>
                                    <i class="fas fa-wifi text-green-500"></i>
                                </div>
                            </div>

                            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div class="flex items-center">
                                    <div class="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                                    <div>
                                        <div class="font-medium text-gray-800">pH Sensor #1</div>
                                        <div class="text-sm text-gray-600">Field A, Section 2</div>
                                    </div>
                                </div>
                                <div class="flex items-center">
                                    <span class="text-sm text-gray-500 mr-2">Battery: 45%</span>
                                    <i class="fas fa-wifi text-yellow-500"></i>
                                </div>
                            </div>

                            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div class="flex items-center">
                                    <div class="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                                    <div>
                                        <div class="font-medium text-gray-800">Weather Station</div>
                                        <div class="text-sm text-gray-600">Central Location</div>
                                    </div>
                                </div>
                                <div class="flex items-center">
                                    <span class="text-sm text-gray-500 mr-2">Battery: 92%</span>
                                    <i class="fas fa-wifi text-green-500"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Irrigation Schedule -->
                    <div class="p-4">
                        <h3 class="font-semibold text-gray-800 mb-4">Irrigation Schedule</h3>
                        <div class="space-y-3">
                            <div class="flex items-center justify-between p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                                <div>
                                    <div class="font-medium text-blue-800">Next Irrigation</div>
                                    <div class="text-sm text-blue-600">Field A - Tomorrow 6:00 AM</div>
                                </div>
                                <button class="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full font-medium">
                                    Adjust
                                </button>
                            </div>

                            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div>
                                    <div class="font-medium text-gray-800">Field B</div>
                                    <div class="text-sm text-gray-600">Moisture sufficient - Skip today</div>
                                </div>
                                <span class="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full font-medium">
                                    On Track
                                </span>
                            </div>

                            <div class="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
                                <div>
                                    <div class="font-medium text-yellow-800">Field C</div>
                                    <div class="text-sm text-yellow-600">Low moisture - Irrigation needed</div>
                                </div>
                                <button class="px-3 py-1 bg-yellow-100 text-yellow-700 text-sm rounded-full font-medium">
                                    Start Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Sensor Detail Modal -->
            <div id="sensor-detail-modal" class="hidden modal">
                <div class="modal-content max-w-md w-full">
                    <div id="sensor-detail-content">
                        <!-- Sensor details will be loaded here -->
                    </div>
                </div>
            </div>
        `;

        this.setupEventListeners();
        this.loadSensorData();
        this.loadRecommendations();
        this.setupCharts();
        this.startLiveUpdates();
    },

    setupEventListeners() {
        // Live toggle
        document.getElementById('live-toggle').addEventListener('click', () => {
            this.toggleLiveMode();
        });

        // Refresh data
        document.getElementById('refresh-data').addEventListener('click', () => {
            this.refreshData();
        });

        // Field selector
        document.getElementById('field-selector').addEventListener('change', (e) => {
            this.selectedField = e.target.value;
            this.filterDataByField();
        });

        // Chart filter buttons
        document.querySelectorAll('.chart-filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const metric = e.target.dataset.metric;
                this.updateChartMetric(metric);
                this.setActiveChartFilter(metric);
            });
        });

        // Sensor cards click for detail
        document.querySelectorAll('.sensor-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const sensorType = card.classList[1]; // Get the sensor type class
                this.showSensorDetail(sensorType);
            });
        });
    },

    loadSensorData() {
        // Simulate sensor data
        this.sensorData = {
            moisture: {
                current: 65,
                target: { min: 60, max: 70 },
                status: 'optimal',
                unit: '%',
                history: this.generateHistoryData(65, 5)
            },
            ph: {
                current: 6.8,
                target: { min: 6.0, max: 7.0 },
                status: 'good',
                unit: '',
                history: this.generateHistoryData(6.8, 0.3)
            },
            temperature: {
                current: 26,
                target: { min: 22, max: 28 },
                status: 'normal',
                unit: '°C',
                history: this.generateHistoryData(26, 3)
            },
            humidity: {
                current: 78,
                target: { min: 50, max: 70 },
                status: 'high',
                unit: '%',
                history: this.generateHistoryData(78, 8)
            },
            nutrients: {
                nitrogen: { value: 45, status: 'good', unit: 'ppm' },
                phosphorus: { value: 12, status: 'low', unit: 'ppm' },
                potassium: { value: 38, status: 'good', unit: 'ppm' }
            }
        };

        this.updateSensorCards();
    },

    generateHistoryData(baseValue, variance) {
        const data = [];
        const now = Date.now();
        
        for (let i = 23; i >= 0; i--) {
            const timestamp = now - (i * 60 * 60 * 1000); // Every hour
            const value = baseValue + (Math.random() - 0.5) * variance * 2;
            data.push({ timestamp, value: Math.round(value * 100) / 100 });
        }
        
        return data;
    },

    updateSensorCards() {
        // Update moisture
        document.getElementById('moisture-value').textContent = 
            this.sensorData.moisture.current + this.sensorData.moisture.unit;
        document.getElementById('moisture-progress').style.width = 
            this.sensorData.moisture.current + '%';
        document.getElementById('moisture-status').textContent = 
            this.capitalizeFirst(this.sensorData.moisture.status);
        document.getElementById('moisture-status').className = 
            'badge ' + this.getStatusBadgeClass(this.sensorData.moisture.status);

        // Update pH
        document.getElementById('ph-value').textContent = 
            this.sensorData.ph.current + this.sensorData.ph.unit;
        const phProgress = ((this.sensorData.ph.current - 5) / 4) * 100; // pH scale 5-9
        document.getElementById('ph-progress').style.width = Math.min(100, Math.max(0, phProgress)) + '%';
        document.getElementById('ph-status').textContent = 
            this.capitalizeFirst(this.sensorData.ph.status);
        document.getElementById('ph-status').className = 
            'badge ' + this.getStatusBadgeClass(this.sensorData.ph.status);

        // Update temperature
        document.getElementById('temp-value').textContent = 
            this.sensorData.temperature.current + this.sensorData.temperature.unit;
        const tempProgress = ((this.sensorData.temperature.current - 15) / 20) * 100; // Scale 15-35°C
        document.getElementById('temp-progress').style.width = Math.min(100, Math.max(0, tempProgress)) + '%';
        document.getElementById('temp-status').textContent = 
            this.capitalizeFirst(this.sensorData.temperature.status);
        document.getElementById('temp-status').className = 
            'badge ' + this.getStatusBadgeClass(this.sensorData.temperature.status);

        // Update humidity
        document.getElementById('humidity-value').textContent = 
            this.sensorData.humidity.current + this.sensorData.humidity.unit;
        document.getElementById('humidity-progress').style.width = 
            this.sensorData.humidity.current + '%';
        document.getElementById('humidity-status').textContent = 
            this.capitalizeFirst(this.sensorData.humidity.status);
        document.getElementById('humidity-status').className = 
            'badge ' + this.getStatusBadgeClass(this.sensorData.humidity.status);

        // Update nutrients
        document.getElementById('nitrogen-value').textContent = 
            this.sensorData.nutrients.nitrogen.value + ' ' + this.sensorData.nutrients.nitrogen.unit;
        document.getElementById('phosphorus-value').textContent = 
            this.sensorData.nutrients.phosphorus.value + ' ' + this.sensorData.nutrients.phosphorus.unit;
        document.getElementById('potassium-value').textContent = 
            this.sensorData.nutrients.potassium.value + ' ' + this.sensorData.nutrients.potassium.unit;
    },

    setupCharts() {
        const ctx = document.getElementById('soil-trend-chart').getContext('2d');
        
        this.charts.trendChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: this.sensorData.moisture.history.map(d => 
                    new Date(d.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
                ),
                datasets: [{
                    label: 'Moisture Level',
                    data: this.sensorData.moisture.history.map(d => d.value),
                    borderColor: '#3B82F6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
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
                    x: {
                        display: true,
                        grid: {
                            display: false
                        }
                    },
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                }
            }
        });
    },

    updateChartMetric(metric) {
        if (!this.charts.trendChart) return;

        const data = this.sensorData[metric];
        if (!data) return;

        const colors = {
            moisture: '#3B82F6',
            ph: '#8B5CF6',
            temp: '#F59E0B'
        };

        const units = {
            moisture: '%',
            ph: '',
            temp: '°C'
        };

        this.charts.trendChart.data.datasets[0] = {
            label: this.capitalizeFirst(metric) + ' Level',
            data: data.history.map(d => d.value),
            borderColor: colors[metric],
            backgroundColor: colors[metric] + '20',
            borderWidth: 2,
            fill: true,
            tension: 0.4
        };

        this.charts.trendChart.options.scales.y.ticks.callback = function(value) {
            return value + units[metric];
        };

        this.charts.trendChart.update();
    },

    loadRecommendations() {
        const container = document.getElementById('recommendations-list');
        
        const recommendations = this.generateRecommendations();
        
        container.innerHTML = recommendations.map(rec => `
            <div class="flex items-start p-3 bg-${rec.color}-50 rounded-lg border-l-4 border-${rec.color}-500">
                <div class="flex-shrink-0">
                    <i class="fas fa-${rec.icon} text-${rec.color}-600 mt-1"></i>
                </div>
                <div class="ml-3 flex-1">
                    <h4 class="font-medium text-${rec.color}-800">${rec.title}</h4>
                    <p class="text-sm text-${rec.color}-600 mt-1">${rec.description}</p>
                    ${rec.action ? `
                        <button class="mt-2 px-3 py-1 bg-${rec.color}-100 text-${rec.color}-700 text-sm rounded-full font-medium hover:bg-${rec.color}-200 transition-colors">
                            ${rec.action}
                        </button>
                    ` : ''}
                </div>
            </div>
        `).join('');
    },

    generateRecommendations() {
        const recommendations = [];
        
        // Check moisture levels
        if (this.sensorData.moisture.current < this.sensorData.moisture.target.min) {
            recommendations.push({
                title: 'Low Soil Moisture',
                description: 'Soil moisture is below optimal range. Consider irrigation.',
                action: 'Start Irrigation',
                icon: 'tint',
                color: 'blue',
                priority: 'high'
            });
        }

        // Check pH levels
        if (this.sensorData.ph.current < this.sensorData.ph.target.min) {
            recommendations.push({
                title: 'Acidic Soil Detected',
                description: 'pH level is too low. Apply lime to increase alkalinity.',
                action: 'Add Lime',
                icon: 'flask',
                color: 'purple',
                priority: 'medium'
            });
        }

        // Check nutrients
        if (this.sensorData.nutrients.phosphorus.status === 'low') {
            recommendations.push({
                title: 'Low Phosphorus',
                description: 'Phosphorus levels are below optimal for root development.',
                action: 'Apply Fertilizer',
                icon: 'leaf',
                color: 'orange',
                priority: 'medium'
            });
        }

        // Check humidity
        if (this.sensorData.humidity.status === 'high') {
            recommendations.push({
                title: 'High Humidity Alert',
                description: 'Elevated humidity may increase disease risk. Improve ventilation.',
                action: 'Improve Airflow',
                icon: 'wind',
                color: 'yellow',
                priority: 'low'
            });
        }

        // If no issues, add positive feedback
        if (recommendations.length === 0) {
            recommendations.push({
                title: 'Soil Conditions Optimal',
                description: 'All soil parameters are within recommended ranges. Keep up the good work!',
                icon: 'check-circle',
                color: 'green',
                priority: 'low'
            });
        }

        return recommendations;
    },

    showSensorDetail(sensorType) {
        const sensor = this.sensorData[sensorType];
        if (!sensor) return;

        const modal = document.getElementById('sensor-detail-modal');
        const content = document.getElementById('sensor-detail-content');

        content.innerHTML = `
            <div class="p-6">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-lg font-semibold text-gray-800">${this.capitalizeFirst(sensorType)} Sensor Details</h3>
                    <button class="close-modal text-gray-500">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <div class="space-y-4">
                    <div class="grid grid-cols-2 gap-4">
                        <div class="text-center p-4 bg-gray-50 rounded-lg">
                            <div class="text-2xl font-bold text-primary">${sensor.current}${sensor.unit}</div>
                            <div class="text-sm text-gray-600 mt-1">Current Value</div>
                        </div>
                        <div class="text-center p-4 bg-gray-50 rounded-lg">
                            <div class="text-sm font-medium text-gray-700">Target Range</div>
                            <div class="text-lg font-semibold text-gray-800">${sensor.target.min}-${sensor.target.max}${sensor.unit}</div>
                        </div>
                    </div>

                    <div class="p-4 bg-blue-50 rounded-lg">
                        <h4 class="font-medium text-blue-800 mb-2">Status: ${this.capitalizeFirst(sensor.status)}</h4>
                        <p class="text-sm text-blue-600">${this.getSensorAdvice(sensorType, sensor)}</p>
                    </div>

                    <div>
                        <h4 class="font-medium text-gray-800 mb-2">24-Hour History</h4>
                        <div class="text-sm text-gray-600">
                            <div class="flex justify-between mb-1">
                                <span>Min: ${Math.min(...sensor.history.map(d => d.value))}${sensor.unit}</span>
                                <span>Max: ${Math.max(...sensor.history.map(d => d.value))}${sensor.unit}</span>
                            </div>
                            <div class="flex justify-between">
                                <span>Avg: ${(sensor.history.reduce((sum, d) => sum + d.value, 0) / sensor.history.length).toFixed(1)}${sensor.unit}</span>
                                <span>Readings: ${sensor.history.length}</span>
                            </div>
                        </div>
                    </div>

                    <div class="pt-4 border-t border-gray-200">
                        <button class="btn-primary w-full">
                            <i class="fas fa-download mr-2"></i>
                            Export Data
                        </button>
                    </div>
                </div>
            </div>
        `;

        modal.classList.remove('hidden');

        // Add close handler
        content.querySelector('.close-modal').addEventListener('click', () => {
            modal.classList.add('hidden');
        });
    },

    toggleLiveMode() {
        this.isLiveMode = !this.isLiveMode;
        const button = document.getElementById('live-toggle');
        
        if (this.isLiveMode) {
            button.innerHTML = '<i class="fas fa-circle text-green-400 mr-1 pulse-green"></i>LIVE';
            button.classList.remove('bg-gray-500');
            button.classList.add('bg-white', 'bg-opacity-20');
            this.startLiveUpdates();
        } else {
            button.innerHTML = '<i class="fas fa-pause text-gray-400 mr-1"></i>PAUSED';
            button.classList.add('bg-gray-500');
            button.classList.remove('bg-white', 'bg-opacity-20');
            this.stopLiveUpdates();
        }
    },

    startLiveUpdates() {
        if (this.liveUpdateInterval) {
            clearInterval(this.liveUpdateInterval);
        }
        
        this.liveUpdateInterval = setInterval(() => {
            if (this.isLiveMode) {
                this.updateSensorValues();
            }
        }, 5000); // Update every 5 seconds
    },

    stopLiveUpdates() {
        if (this.liveUpdateInterval) {
            clearInterval(this.liveUpdateInterval);
            this.liveUpdateInterval = null;
        }
    },

    updateSensorValues() {
        // Simulate slight variations in sensor readings
        const variance = {
            moisture: 2,
            ph: 0.1,
            temperature: 1,
            humidity: 3
        };

        Object.keys(variance).forEach(key => {
            const currentValue = this.sensorData[key].current;
            const change = (Math.random() - 0.5) * variance[key];
            this.sensorData[key].current = Math.max(0, currentValue + change);
            
            // Update status based on new value
            this.sensorData[key].status = this.calculateStatus(key, this.sensorData[key].current);
        });

        this.updateSensorCards();
        this.loadRecommendations();
    },

    calculateStatus(metric, value) {
        const sensor = this.sensorData[metric];
        if (!sensor.target) return 'unknown';
        
        if (value >= sensor.target.min && value <= sensor.target.max) {
            return 'optimal';
        } else if (value < sensor.target.min * 0.8 || value > sensor.target.max * 1.2) {
            return 'critical';
        } else {
            return 'warning';
        }
    },

    refreshData() {
        const button = document.getElementById('refresh-data');
        button.innerHTML = '<i class="fas fa-sync-alt animate-spin"></i>';
        
        setTimeout(() => {
            this.loadSensorData();
            this.loadRecommendations();
            if (this.charts.trendChart) {
                this.updateChartMetric('moisture');
            }
            button.innerHTML = '<i class="fas fa-sync-alt"></i>';
            window.app.showToast('Data refreshed', 'success');
        }, 1000);
    },

    filterDataByField() {
        // In a real app, this would filter data by selected field
        window.app.showToast(`Showing data for ${this.selectedField}`, 'info');
    },

    setActiveChartFilter(metric) {
        document.querySelectorAll('.chart-filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-metric="${metric}"]`).classList.add('active');
    },

    // Utility methods
    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    },

    getStatusBadgeClass(status) {
        const classes = {
            optimal: 'badge-success',
            good: 'badge-success',
            normal: 'badge-success',
            warning: 'badge-warning',
            high: 'badge-warning',
            low: 'badge-warning',
            critical: 'badge-danger'
        };
        return classes[status] || 'badge-info';
    },

    getSensorAdvice(sensorType, sensor) {
        const advice = {
            moisture: {
                optimal: 'Soil moisture is perfect for crop growth.',
                warning: 'Monitor closely and adjust irrigation if needed.',
                critical: 'Immediate irrigation required to prevent crop stress.'
            },
            ph: {
                optimal: 'Soil pH is ideal for nutrient uptake.',
                warning: 'Consider soil amendment to optimize pH levels.',
                critical: 'pH correction needed - apply lime or sulfur as appropriate.'
            },
            temperature: {
                optimal: 'Soil temperature is favorable for root activity.',
                warning: 'Temperature fluctuation detected - monitor weather patterns.',
                critical: 'Extreme temperature - consider protective measures.'
            },
            humidity: {
                optimal: 'Humidity levels are perfect for crop health.',
                warning: 'Watch for signs of fungal diseases in high humidity.',
                critical: 'Take immediate action to reduce disease risk.'
            }
        };
        
        return advice[sensorType]?.[sensor.status] || 'Monitor sensor readings regularly.';
    },

    // Cleanup method
    cleanup() {
        this.stopLiveUpdates();
        if (this.charts.trendChart) {
            this.charts.trendChart.destroy();
        }
    }
};

// CSS for chart filter buttons
const chartFilterCSS = `
.chart-filter-btn {
    @apply px-3 py-1 text-xs font-medium text-gray-600 bg-gray-100 rounded-full transition-all;
}

.chart-filter-btn.active {
    @apply bg-primary text-white;
}

.chart-filter-btn:hover:not(.active) {
    @apply bg-gray-200;
}
`;

// Add CSS if not already added
if (!document.querySelector('#chart-filter-styles')) {
    const style = document.createElement('style');
    style.id = 'chart-filter-styles';
    style.textContent = chartFilterCSS;
    document.head.appendChild(style);
}