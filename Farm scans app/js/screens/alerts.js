// Alerts and Notifications Screen for VyuhaTech 2.0
window.AlertsScreen = {
    alerts: [],
    filters: {
        type: 'all',
        status: 'all',
        priority: 'all'
    },

    load() {
        const container = document.getElementById('alerts-screen');
        
        container.innerHTML = `
            <div class="flex flex-col h-full">
                <!-- Header -->
                <div class="bg-primary text-white p-4">
                    <div class="flex items-center justify-between">
                        <div>
                            <h2 class="text-xl font-bold" data-translate="alerts">${window.translator.getText('alerts')}</h2>
                            <p class="text-sm opacity-80">Monitor your farm alerts</p>
                        </div>
                        <button id="settings-btn" class="p-2 bg-white bg-opacity-20 rounded-lg">
                            <i class="fas fa-cog"></i>
                        </button>
                    </div>
                </div>

                <!-- Filter Tabs -->
                <div class="bg-white border-b border-gray-200">
                    <div class="tab-nav">
                        <button class="tab-btn active" data-filter="all">
                            All <span id="count-all" class="ml-1 px-2 py-1 bg-gray-200 text-xs rounded-full">0</span>
                        </button>
                        <button class="tab-btn" data-filter="critical">
                            Critical <span id="count-critical" class="ml-1 px-2 py-1 bg-red-200 text-xs rounded-full">0</span>
                        </button>
                        <button class="tab-btn" data-filter="unread">
                            Unread <span id="count-unread" class="ml-1 px-2 py-1 bg-blue-200 text-xs rounded-full">0</span>
                        </button>
                    </div>
                </div>

                <!-- Quick Filter -->
                <div class="bg-white p-4 border-b border-gray-200">
                    <div class="flex space-x-2 overflow-x-auto">
                        <button class="filter-chip active" data-type="all">
                            <i class="fas fa-list mr-1"></i>All
                        </button>
                        <button class="filter-chip" data-type="pest">
                            <i class="fas fa-bug mr-1"></i>Pests
                        </button>
                        <button class="filter-chip" data-type="disease">
                            <i class="fas fa-exclamation-triangle mr-1"></i>Disease
                        </button>
                        <button class="filter-chip" data-type="soil">
                            <i class="fas fa-seedling mr-1"></i>Soil
                        </button>
                        <button class="filter-chip" data-type="weather">
                            <i class="fas fa-cloud mr-1"></i>Weather
                        </button>
                    </div>
                </div>

                <!-- Alerts List -->
                <div class="flex-1 overflow-y-auto bg-gray-50">
                    <div id="alerts-list" class="p-4">
                        <!-- Alerts will be loaded here -->
                    </div>
                    
                    <!-- Empty State -->
                    <div id="empty-state" class="hidden flex-1 flex items-center justify-center p-8">
                        <div class="text-center">
                            <i class="fas fa-bell-slash text-6xl text-gray-300 mb-4"></i>
                            <h3 class="text-lg font-semibold text-gray-600 mb-2">No Alerts</h3>
                            <p class="text-gray-500 text-sm">Your farm is looking good! No alerts at this time.</p>
                        </div>
                    </div>
                </div>

                <!-- Quick Actions -->
                <div class="bg-white border-t border-gray-200 p-4">
                    <div class="grid grid-cols-3 gap-3">
                        <button id="mark-all-read" class="btn-secondary text-sm py-2">
                            <i class="fas fa-check-double mr-1"></i>
                            Mark All Read
                        </button>
                        <button id="create-alert" class="btn-secondary text-sm py-2">
                            <i class="fas fa-plus mr-1"></i>
                            Add Alert
                        </button>
                        <button id="export-alerts" class="btn-secondary text-sm py-2">
                            <i class="fas fa-download mr-1"></i>
                            Export
                        </button>
                    </div>
                </div>
            </div>

            <!-- Alert Detail Modal -->
            <div id="alert-detail-modal" class="hidden modal">
                <div class="modal-content max-w-md w-full">
                    <div id="alert-detail-content">
                        <!-- Alert details will be loaded here -->
                    </div>
                </div>
            </div>

            <!-- Alert Settings Modal -->
            <div id="alert-settings-modal" class="hidden modal">
                <div class="modal-content max-w-sm w-full">
                    <div class="p-6">
                        <div class="flex items-center justify-between mb-4">
                            <h3 class="text-lg font-semibold">Alert Settings</h3>
                            <button id="close-settings" class="text-gray-500">
                                <i class="fas fa-times"></i>
                            </button>
                        </div>
                        
                        <div class="space-y-4">
                            <div class="form-group">
                                <label class="form-label">Push Notifications</label>
                                <div class="flex items-center justify-between">
                                    <span class="text-sm text-gray-600">Receive alerts on your device</span>
                                    <label class="switch">
                                        <input type="checkbox" id="push-notifications" checked>
                                        <span class="slider round"></span>
                                    </label>
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label">Critical Alerts Only</label>
                                <div class="flex items-center justify-between">
                                    <span class="text-sm text-gray-600">Only high priority alerts</span>
                                    <label class="switch">
                                        <input type="checkbox" id="critical-only">
                                        <span class="slider round"></span>
                                    </label>
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label">Alert Sound</label>
                                <select class="form-select" id="alert-sound">
                                    <option value="default">Default</option>
                                    <option value="chime">Chime</option>
                                    <option value="bell">Bell</option>
                                    <option value="vibrate">Vibrate Only</option>
                                    <option value="silent">Silent</option>
                                </select>
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label">Auto-delete alerts after</label>
                                <select class="form-select" id="auto-delete">
                                    <option value="7">7 days</option>
                                    <option value="30" selected>30 days</option>
                                    <option value="90">90 days</option>
                                    <option value="never">Never</option>
                                </select>
                            </div>
                        </div>
                        
                        <div class="mt-6">
                            <button id="save-settings" class="btn-primary w-full">Save Settings</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.setupEventListeners();
        this.loadAlerts();
        this.updateCounts();
    },

    setupEventListeners() {
        // Tab filters
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const filter = e.currentTarget.dataset.filter;
                this.setActiveTab(filter);
                this.filterAlerts();
            });
        });

        // Type filters
        document.querySelectorAll('.filter-chip').forEach(chip => {
            chip.addEventListener('click', (e) => {
                const type = e.currentTarget.dataset.type;
                this.setActiveChip(type);
                this.filters.type = type;
                this.filterAlerts();
            });
        });

        // Quick actions
        document.getElementById('mark-all-read').addEventListener('click', () => {
            this.markAllAsRead();
        });

        document.getElementById('create-alert').addEventListener('click', () => {
            this.showCreateAlertModal();
        });

        document.getElementById('export-alerts').addEventListener('click', () => {
            this.exportAlerts();
        });

        // Settings
        document.getElementById('settings-btn').addEventListener('click', () => {
            this.showSettingsModal();
        });

        document.getElementById('close-settings').addEventListener('click', () => {
            this.hideSettingsModal();
        });

        document.getElementById('save-settings').addEventListener('click', () => {
            this.saveSettings();
        });

        // Modal close on backdrop click
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.classList.add('hidden');
            }
        });
    },

    loadAlerts() {
        // Load alerts from storage and generate mock data if empty
        let storedAlerts = JSON.parse(localStorage.getItem('vyuhatech_notifications') || '[]');
        
        if (storedAlerts.length === 0) {
            storedAlerts = this.generateMockAlerts();
            localStorage.setItem('vyuhatech_notifications', JSON.stringify(storedAlerts));
        }

        this.alerts = storedAlerts;
        this.renderAlerts();
    },

    generateMockAlerts() {
        const now = Date.now();
        return [
            {
                id: '1',
                type: 'pest',
                title: 'Aphid Infestation Detected',
                message: 'High concentration of aphids found in Field A, Section 2',
                timestamp: now - 1800000, // 30 min ago
                priority: 'high',
                status: 'unread',
                field: 'Field A',
                actions: ['Apply neem oil', 'Increase monitoring'],
                coordinates: { lat: 12.9716, lng: 77.5946 }
            },
            {
                id: '2',
                type: 'soil',
                title: 'Low Soil Moisture',
                message: 'Soil moisture levels below optimal range in Field B',
                timestamp: now - 3600000, // 1 hour ago
                priority: 'medium',
                status: 'unread',
                field: 'Field B',
                actions: ['Irrigation needed', 'Check sensors'],
                coordinates: { lat: 12.9720, lng: 77.5950 }
            },
            {
                id: '3',
                type: 'weather',
                title: 'Heavy Rain Alert',
                message: 'Heavy rainfall expected in next 6 hours. Secure crops.',
                timestamp: now - 7200000, // 2 hours ago
                priority: 'high',
                status: 'read',
                field: 'All Fields',
                actions: ['Cover sensitive crops', 'Clear drainage'],
                coordinates: null
            },
            {
                id: '4',
                type: 'disease',
                title: 'Leaf Blight Symptoms',
                message: 'Early signs of leaf blight detected in wheat crop',
                timestamp: now - 10800000, // 3 hours ago
                priority: 'medium',
                status: 'read',
                field: 'Field C',
                actions: ['Apply fungicide', 'Remove affected plants'],
                coordinates: { lat: 12.9710, lng: 77.5940 }
            },
            {
                id: '5',
                type: 'system',
                title: 'Sensor Maintenance Due',
                message: 'pH sensor in Field A requires calibration',
                timestamp: now - 21600000, // 6 hours ago
                priority: 'low',
                status: 'read',
                field: 'Field A',
                actions: ['Schedule maintenance', 'Check sensor'],
                coordinates: { lat: 12.9716, lng: 77.5946 }
            }
        ];
    },

    renderAlerts() {
        const container = document.getElementById('alerts-list');
        const filteredAlerts = this.getFilteredAlerts();

        if (filteredAlerts.length === 0) {
            document.getElementById('empty-state').classList.remove('hidden');
            container.innerHTML = '';
            return;
        }

        document.getElementById('empty-state').classList.add('hidden');
        
        container.innerHTML = filteredAlerts.map(alert => `
            <div class="alert-card ${alert.priority} ${alert.status === 'unread' ? 'bg-blue-50' : 'bg-white'} mb-4 cursor-pointer" data-alert-id="${alert.id}">
                <div class="flex items-start">
                    <div class="flex-shrink-0">
                        <div class="w-10 h-10 ${this.getAlertIconBg(alert.type)} rounded-lg flex items-center justify-center">
                            <i class="fas fa-${this.getAlertIcon(alert.type)} ${this.getAlertIconColor(alert.type)}"></i>
                        </div>
                    </div>
                    
                    <div class="ml-3 flex-1">
                        <div class="flex items-start justify-between">
                            <div class="flex-1">
                                <h4 class="font-semibold text-gray-800 ${alert.status === 'unread' ? 'font-bold' : ''}">${alert.title}</h4>
                                <p class="text-sm text-gray-600 mt-1">${alert.message}</p>
                                
                                <div class="flex items-center mt-2 space-x-4">
                                    <span class="text-xs text-gray-500">
                                        <i class="fas fa-map-marker-alt mr-1"></i>
                                        ${alert.field}
                                    </span>
                                    <span class="text-xs text-gray-500">
                                        <i class="fas fa-clock mr-1"></i>
                                        ${this.formatTimestamp(alert.timestamp)}
                                    </span>
                                </div>
                            </div>
                            
                            <div class="ml-3 flex flex-col items-end">
                                <span class="badge ${this.getPriorityBadgeClass(alert.priority)}">${alert.priority}</span>
                                ${alert.status === 'unread' ? '<div class="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>' : ''}
                            </div>
                        </div>
                        
                        ${alert.actions && alert.actions.length > 0 ? `
                            <div class="mt-3 flex flex-wrap gap-2">
                                ${alert.actions.slice(0, 2).map(action => `
                                    <span class="px-2 py-1 bg-gray-100 text-xs text-gray-700 rounded-full">${action}</span>
                                `).join('')}
                                ${alert.actions.length > 2 ? `<span class="px-2 py-1 bg-gray-100 text-xs text-gray-700 rounded-full">+${alert.actions.length - 2} more</span>` : ''}
                            </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        `).join('');

        // Add click handlers for alert cards
        container.querySelectorAll('.alert-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const alertId = e.currentTarget.dataset.alertId;
                this.showAlertDetail(alertId);
            });
        });
    },

    getFilteredAlerts() {
        let filtered = [...this.alerts];

        // Apply type filter
        if (this.filters.type !== 'all') {
            filtered = filtered.filter(alert => alert.type === this.filters.type);
        }

        // Apply status filter based on active tab
        const activeTab = document.querySelector('.tab-btn.active').dataset.filter;
        if (activeTab === 'critical') {
            filtered = filtered.filter(alert => alert.priority === 'high');
        } else if (activeTab === 'unread') {
            filtered = filtered.filter(alert => alert.status === 'unread');
        }

        // Sort by timestamp (newest first)
        filtered.sort((a, b) => b.timestamp - a.timestamp);

        return filtered;
    },

    showAlertDetail(alertId) {
        const alert = this.alerts.find(a => a.id === alertId);
        if (!alert) return;

        // Mark as read
        if (alert.status === 'unread') {
            alert.status = 'read';
            this.saveAlerts();
            this.updateCounts();
            this.renderAlerts();
        }

        const modal = document.getElementById('alert-detail-modal');
        const content = document.getElementById('alert-detail-content');

        content.innerHTML = `
            <div class="p-6">
                <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center">
                        <div class="w-12 h-12 ${this.getAlertIconBg(alert.type)} rounded-lg flex items-center justify-center mr-3">
                            <i class="fas fa-${this.getAlertIcon(alert.type)} ${this.getAlertIconColor(alert.type)} text-xl"></i>
                        </div>
                        <div>
                            <h3 class="text-lg font-semibold text-gray-800">${alert.title}</h3>
                            <span class="badge ${this.getPriorityBadgeClass(alert.priority)}">${alert.priority} priority</span>
                        </div>
                    </div>
                    <button class="close-modal text-gray-500">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <div class="space-y-4">
                    <div>
                        <h4 class="font-medium text-gray-800 mb-2">Description</h4>
                        <p class="text-gray-600">${alert.message}</p>
                    </div>

                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <h4 class="font-medium text-gray-800 mb-2">Location</h4>
                            <p class="text-gray-600">
                                <i class="fas fa-map-marker-alt mr-2"></i>
                                ${alert.field}
                            </p>
                        </div>
                        <div>
                            <h4 class="font-medium text-gray-800 mb-2">Time</h4>
                            <p class="text-gray-600">
                                <i class="fas fa-clock mr-2"></i>
                                ${new Date(alert.timestamp).toLocaleString()}
                            </p>
                        </div>
                    </div>

                    ${alert.actions && alert.actions.length > 0 ? `
                        <div>
                            <h4 class="font-medium text-gray-800 mb-2">Recommended Actions</h4>
                            <ul class="space-y-2">
                                ${alert.actions.map(action => `
                                    <li class="flex items-center text-sm">
                                        <i class="fas fa-check-circle text-green-500 mr-2"></i>
                                        <span class="text-gray-700">${action}</span>
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                    ` : ''}

                    ${alert.coordinates ? `
                        <div>
                            <h4 class="font-medium text-gray-800 mb-2">GPS Location</h4>
                            <div class="bg-gray-100 p-3 rounded-lg">
                                <p class="text-sm text-gray-600">
                                    Lat: ${alert.coordinates.lat.toFixed(6)}<br>
                                    Lng: ${alert.coordinates.lng.toFixed(6)}
                                </p>
                                <button class="mt-2 text-sm text-primary font-medium">View on Map</button>
                            </div>
                        </div>
                    ` : ''}
                </div>

                <div class="flex space-x-3 mt-6">
                    <button class="btn-primary flex-1" onclick="AlertsScreen.resolveAlert('${alert.id}')">
                        Mark Resolved
                    </button>
                    <button class="btn-secondary" onclick="AlertsScreen.snoozeAlert('${alert.id}')">
                        Snooze
                    </button>
                    <button class="btn-secondary" onclick="AlertsScreen.shareAlert('${alert.id}')">
                        Share
                    </button>
                </div>
            </div>
        `;

        modal.classList.remove('hidden');

        // Add close handler
        content.querySelector('.close-modal').addEventListener('click', () => {
            modal.classList.add('hidden');
        });
    },

    resolveAlert(alertId) {
        const alertIndex = this.alerts.findIndex(a => a.id === alertId);
        if (alertIndex !== -1) {
            this.alerts[alertIndex].status = 'resolved';
            this.saveAlerts();
            this.updateCounts();
            this.renderAlerts();
            document.getElementById('alert-detail-modal').classList.add('hidden');
            window.app.showToast('Alert marked as resolved', 'success');
        }
    },

    snoozeAlert(alertId) {
        // Implement snooze functionality
        window.app.showToast('Alert snoozed for 1 hour', 'info');
        document.getElementById('alert-detail-modal').classList.add('hidden');
    },

    shareAlert(alertId) {
        const alert = this.alerts.find(a => a.id === alertId);
        if (!alert) return;

        const shareData = {
            title: `VyuhaTech Alert: ${alert.title}`,
            text: `${alert.message} - ${alert.field}`,
            url: window.location.href
        };

        if (navigator.share) {
            navigator.share(shareData);
        } else {
            navigator.clipboard.writeText(`${shareData.title}\n${shareData.text}`);
            window.app.showToast('Alert details copied to clipboard', 'success');
        }
    },

    markAllAsRead() {
        this.alerts.forEach(alert => {
            if (alert.status === 'unread') {
                alert.status = 'read';
            }
        });
        this.saveAlerts();
        this.updateCounts();
        this.renderAlerts();
        window.app.showToast('All alerts marked as read', 'success');
    },

    updateCounts() {
        const allCount = this.alerts.length;
        const criticalCount = this.alerts.filter(a => a.priority === 'high').length;
        const unreadCount = this.alerts.filter(a => a.status === 'unread').length;

        document.getElementById('count-all').textContent = allCount;
        document.getElementById('count-critical').textContent = criticalCount;
        document.getElementById('count-unread').textContent = unreadCount;

        // Update main app notification badge
        window.app.updateNotificationBadge();
    },

    setActiveTab(filter) {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-filter="${filter}"]`).classList.add('active');
    },

    setActiveChip(type) {
        document.querySelectorAll('.filter-chip').forEach(chip => {
            chip.classList.remove('active');
        });
        document.querySelector(`[data-type="${type}"]`).classList.add('active');
    },

    filterAlerts() {
        this.renderAlerts();
    },

    showSettingsModal() {
        document.getElementById('alert-settings-modal').classList.remove('hidden');
        this.loadSettings();
    },

    hideSettingsModal() {
        document.getElementById('alert-settings-modal').classList.add('hidden');
    },

    loadSettings() {
        const settings = JSON.parse(localStorage.getItem('vyuhatech_alert_settings') || '{}');
        
        document.getElementById('push-notifications').checked = settings.pushNotifications !== false;
        document.getElementById('critical-only').checked = settings.criticalOnly === true;
        document.getElementById('alert-sound').value = settings.alertSound || 'default';
        document.getElementById('auto-delete').value = settings.autoDelete || '30';
    },

    saveSettings() {
        const settings = {
            pushNotifications: document.getElementById('push-notifications').checked,
            criticalOnly: document.getElementById('critical-only').checked,
            alertSound: document.getElementById('alert-sound').value,
            autoDelete: document.getElementById('auto-delete').value
        };

        localStorage.setItem('vyuhatech_alert_settings', JSON.stringify(settings));
        this.hideSettingsModal();
        window.app.showToast('Settings saved', 'success');
    },

    saveAlerts() {
        localStorage.setItem('vyuhatech_notifications', JSON.stringify(this.alerts));
    },

    exportAlerts() {
        const data = JSON.stringify(this.alerts, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `vyuhatech-alerts-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        window.app.showToast('Alerts exported', 'success');
    },

    // Utility methods
    getAlertIcon(type) {
        const icons = {
            pest: 'bug',
            disease: 'exclamation-triangle',
            soil: 'seedling',
            weather: 'cloud-rain',
            system: 'cog'
        };
        return icons[type] || 'info-circle';
    },

    getAlertIconBg(type) {
        const backgrounds = {
            pest: 'bg-red-100',
            disease: 'bg-orange-100',
            soil: 'bg-blue-100',
            weather: 'bg-green-100',
            system: 'bg-gray-100'
        };
        return backgrounds[type] || 'bg-gray-100';
    },

    getAlertIconColor(type) {
        const colors = {
            pest: 'text-red-600',
            disease: 'text-orange-600',
            soil: 'text-blue-600',
            weather: 'text-green-600',
            system: 'text-gray-600'
        };
        return colors[type] || 'text-gray-600';
    },

    getPriorityBadgeClass(priority) {
        const classes = {
            high: 'badge-danger',
            medium: 'badge-warning',
            low: 'badge-info'
        };
        return classes[priority] || 'badge-info';
    },

    formatTimestamp(timestamp) {
        const now = Date.now();
        const diff = now - timestamp;
        
        if (diff < 60000) return 'Just now';
        if (diff < 3600000) return Math.floor(diff / 60000) + 'm ago';
        if (diff < 86400000) return Math.floor(diff / 3600000) + 'h ago';
        return Math.floor(diff / 86400000) + 'd ago';
    }
};

// CSS for toggle switch
const switchCSS = `
<style>
.switch {
    position: relative;
    display: inline-block;
    width: 48px;
    height: 24px;
}

.switch input {
    opacity: 0;
    width: 0;
    height: 0;
}

.slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #ccc;
    transition: .4s;
}

.slider:before {
    position: absolute;
    content: "";
    height: 18px;
    width: 18px;
    left: 3px;
    bottom: 3px;
    background-color: white;
    transition: .4s;
}

input:checked + .slider {
    background-color: #2E7D32;
}

input:checked + .slider:before {
    transform: translateX(24px);
}

.slider.round {
    border-radius: 24px;
}

.slider.round:before {
    border-radius: 50%;
}

.filter-chip {
    @apply px-3 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-full whitespace-nowrap transition-all;
}

.filter-chip.active {
    @apply bg-primary text-white border-primary;
}

.filter-chip:hover {
    @apply bg-gray-50;
}

.filter-chip.active:hover {
    @apply bg-green-700;
}
</style>
`;

// Add the CSS to the document head
if (!document.querySelector('#switch-styles')) {
    const style = document.createElement('style');
    style.id = 'switch-styles';
    style.innerHTML = switchCSS.replace(/<\/?style>/g, '');
    document.head.appendChild(style);
}