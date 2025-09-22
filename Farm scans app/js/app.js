// Main App Controller for FarmScan
class FarmScanApp {
    constructor() {
        this.currentScreen = 'dashboard';
        this.userData = this.loadUserData();
        this.isFirstLaunch = !localStorage.getItem('farm_scan_onboarding_complete');
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeApp();
        this.setupServiceWorker();
    }

    setupEventListeners() {
        // Navigation events
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const screen = e.currentTarget.dataset.screen;
                this.navigateToScreen(screen);
            });
        });

        // Language selection
        document.querySelectorAll('.language-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const lang = e.currentTarget.dataset.lang;
                this.setLanguage(lang);
            });
        });

        // Notification panel
        document.getElementById('notification-btn').addEventListener('click', () => {
            this.toggleNotificationPanel();
        });

        document.getElementById('close-notifications').addEventListener('click', () => {
            this.closeNotificationPanel();
        });

        // Profile button
        document.getElementById('profile-btn').addEventListener('click', () => {
            this.navigateToScreen('profile');
        });

        // PWA install prompt
        document.getElementById('install-accept').addEventListener('click', () => {
            this.installPWA();
        });

        document.getElementById('install-dismiss').addEventListener('click', () => {
            this.dismissInstallPrompt();
        });

        // Handle back button
        window.addEventListener('popstate', (e) => {
            if (e.state && e.state.screen) {
                this.navigateToScreen(e.state.screen, false);
            }
        });

        // Handle online/offline status
        window.addEventListener('online', () => {
            this.showToast('Back online', 'success');
        });

        window.addEventListener('offline', () => {
            this.showToast('You are offline', 'warning');
        });
    }

    initializeApp() {
        setTimeout(() => {
            document.getElementById('loading-screen').style.display = 'none';
            
            if (this.isFirstLaunch) {
                this.showLanguageSelection();
            } else {
                this.showMainApp();
            }
        }, 2000);
    }

    showLanguageSelection() {
        document.getElementById('language-screen').classList.remove('hidden');
    }

    setLanguage(lang) {
        window.translator.setLanguage(lang);
        document.getElementById('language-screen').classList.add('hidden');
        
        if (this.isFirstLaunch) {
            this.showOnboarding();
        } else {
            this.showMainApp();
        }
    }

    showOnboarding() {
        // Load onboarding content
        this.loadOnboardingScreens();
        document.getElementById('onboarding-screen').classList.remove('hidden');
    }

    loadOnboardingScreens() {
        const onboardingScreen = document.getElementById('onboarding-screen');
        const slides = [
            {
                icon: 'fas fa-seedling',
                title: window.translator.getText('welcome_title'),
                description: window.translator.getText('welcome_desc'),
                image: '🌱'
            },
            {
                icon: 'fas fa-camera',
                title: window.translator.getText('onboard_monitoring'),
                description: window.translator.getText('onboard_monitoring_desc'),
                image: '📱'
            },
            {
                icon: 'fas fa-chart-line',
                title: window.translator.getText('onboard_soil'),
                description: window.translator.getText('onboard_soil_desc'),
                image: '🌡️'
            },
            {
                icon: 'fas fa-bell',
                title: window.translator.getText('onboard_alerts'),
                description: window.translator.getText('onboard_alerts_desc'),
                image: '🔔'
            }
        ];

        let currentSlide = 0;

        const renderSlide = (index) => {
            const slide = slides[index];
            onboardingScreen.innerHTML = `
                <div class="flex flex-col h-full">
                    <div class="flex-1 flex flex-col justify-center items-center p-8 text-center">
                        <div class="text-8xl mb-8">${slide.image}</div>
                        <h2 class="text-2xl font-bold text-gray-800 mb-4">${slide.title}</h2>
                        <p class="text-gray-600 mb-8">${slide.description}</p>
                        
                        <div class="flex space-x-2 mb-8">
                            ${slides.map((_, i) => `
                                <div class="w-2 h-2 rounded-full ${i === index ? 'bg-primary' : 'bg-gray-300'}"></div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="p-6 bg-white border-t border-gray-200">
                        <div class="flex justify-between">
                            ${index > 0 ? `
                                <button id="prev-slide" class="px-6 py-3 text-primary font-semibold">
                                    ${window.translator.getText('skip')}
                                </button>
                            ` : `
                                <button id="skip-onboarding" class="px-6 py-3 text-gray-500">
                                    ${window.translator.getText('skip')}
                                </button>
                            `}
                            
                            <button id="next-slide" class="px-6 py-3 bg-primary text-white font-semibold rounded-lg">
                                ${index === slides.length - 1 ? 
                                    window.translator.getText('get_started') : 
                                    window.translator.getText('next')
                                }
                            </button>
                        </div>
                    </div>
                </div>
            `;

            // Add event listeners for navigation
            const nextBtn = document.getElementById('next-slide');
            const prevBtn = document.getElementById('prev-slide') || document.getElementById('skip-onboarding');

            nextBtn.addEventListener('click', () => {
                if (index === slides.length - 1) {
                    this.completeOnboarding();
                } else {
                    currentSlide++;
                    renderSlide(currentSlide);
                }
            });

            if (prevBtn) {
                prevBtn.addEventListener('click', () => {
                    if (prevBtn.id === 'skip-onboarding') {
                        this.completeOnboarding();
                    } else {
                        currentSlide--;
                        renderSlide(currentSlide);
                    }
                });
            }
        };

        renderSlide(currentSlide);
    }

    completeOnboarding() {
        localStorage.setItem('farmscan_onboarding_complete', 'true');
        this.isFirstLaunch = false;
        document.getElementById('onboarding-screen').classList.add('hidden');
        this.showMainApp();
    }

    showMainApp() {
        document.getElementById('app-container').classList.remove('hidden');
        this.loadDashboard();
        
        // Show install prompt after a delay if PWA is installable
        setTimeout(() => {
            this.checkPWAInstallability();
        }, 5000);
    }

    navigateToScreen(screenName, pushHistory = true) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.add('hidden');
        });

        // Show target screen
        const targetScreen = document.getElementById(`${screenName}-screen`);
        if (targetScreen) {
            targetScreen.classList.remove('hidden');
            this.currentScreen = screenName;

            // Update navigation buttons
            this.updateNavigationState(screenName);

            // Load screen content
            this.loadScreenContent(screenName);

            // Update browser history
            if (pushHistory) {
                history.pushState({ screen: screenName }, '', `#${screenName}`);
            }
        }
    }

    updateNavigationState(activeScreen) {
        document.querySelectorAll('.nav-btn').forEach(btn => {
            if (btn.dataset.screen === activeScreen) {
                btn.classList.remove('text-gray-500');
                btn.classList.add('text-primary');
            } else {
                btn.classList.remove('text-primary');
                btn.classList.add('text-gray-500');
            }
        });
    }

    loadScreenContent(screenName) {
        switch (screenName) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'monitoring':
                this.loadMonitoring();
                break;
            case 'soil':
                this.loadSoilHealth();
                break;
            case 'alerts':
                this.loadAlerts();
                break;
            case 'settings':
                this.loadSettings();
                break;
            case 'profile':
                this.loadProfile();
                break;
        }
    }

    // Screen loading methods (to be implemented in separate files)
    loadDashboard() {
        if (window.DashboardScreen) {
            window.DashboardScreen.load();
        }
    }

    loadMonitoring() {
        if (window.MonitoringScreen) {
            window.MonitoringScreen.load();
        }
    }

    loadSoilHealth() {
        if (window.SoilScreen) {
            window.SoilScreen.load();
        }
    }

    loadAlerts() {
        if (window.AlertsScreen) {
            window.AlertsScreen.load();
        }
    }

    loadSettings() {
        if (window.SettingsScreen) {
            window.SettingsScreen.load();
        }
    }

    loadProfile() {
        if (window.ProfileScreen) {
            window.ProfileScreen.load();
        }
    }

    // Notification methods
    toggleNotificationPanel() {
        const panel = document.getElementById('notification-panel');
        panel.classList.toggle('hidden');
        
        if (!panel.classList.contains('hidden')) {
            this.loadNotifications();
        }
    }

    closeNotificationPanel() {
        document.getElementById('notification-panel').classList.add('hidden');
    }

    loadNotifications() {
        const container = document.getElementById('notification-list');
        const notifications = this.getNotifications();
        
        if (notifications.length === 0) {
            container.innerHTML = `
                <div class="text-center py-8 text-gray-500">
                    <i class="fas fa-bell-slash text-3xl mb-4"></i>
                    <p>${window.translator.getText('no_alerts')}</p>
                </div>
            `;
        } else {
            container.innerHTML = notifications.map(notification => `
                <div class="notification-item p-4 border-b border-gray-200 ${notification.read ? 'opacity-60' : ''}">
                    <div class="flex items-start">
                        <div class="flex-shrink-0">
                            <i class="fas fa-${notification.icon} text-${notification.color}-500 text-lg"></i>
                        </div>
                        <div class="ml-3 flex-1">
                            <h4 class="font-semibold text-gray-800">${notification.title}</h4>
                            <p class="text-sm text-gray-600 mt-1">${notification.message}</p>
                            <p class="text-xs text-gray-400 mt-2">${notification.time}</p>
                        </div>
                        ${!notification.read ? `
                            <button class="mark-read-btn ml-2 text-xs text-primary" data-id="${notification.id}">
                                ${window.translator.getText('mark_read')}
                            </button>
                        ` : ''}
                    </div>
                </div>
            `).join('');

            // Add event listeners for mark as read
            container.querySelectorAll('.mark-read-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = e.target.dataset.id;
                    this.markNotificationAsRead(id);
                });
            });
        }
    }

    getNotifications() {
        // Mock notifications - in real app, fetch from API
        return JSON.parse(localStorage.getItem('farmscan_notifications') || '[]');
    }

    markNotificationAsRead(id) {
        let notifications = this.getNotifications();
        notifications = notifications.map(n => n.id === id ? { ...n, read: true } : n);
        localStorage.setItem('farmscan_notifications', JSON.stringify(notifications));
        this.loadNotifications();
        this.updateNotificationBadge();
    }

    updateNotificationBadge() {
        const unreadCount = this.getNotifications().filter(n => !n.read).length;
        const badge = document.getElementById('notification-count');
        
        if (unreadCount > 0) {
            badge.textContent = unreadCount;
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    }

    // User data methods
    loadUserData() {
        return JSON.parse(localStorage.getItem('farmscan_user_data') || '{}');
    }

    saveUserData(data) {
        this.userData = { ...this.userData, ...data };
        localStorage.setItem('farmscan_user_data', JSON.stringify(this.userData));
    }

    // PWA methods
    setupServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('sw.js')
                .then(registration => {
                    console.log('SW registered successfully');
                })
                .catch(error => {
                    console.log('SW registration failed');
                });
        }
    }

    checkPWAInstallability() {
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            this.deferredPrompt = e;
            document.getElementById('install-prompt').classList.remove('hidden');
        });
    }

    installPWA() {
        if (this.deferredPrompt) {
            this.deferredPrompt.prompt();
            this.deferredPrompt.userChoice.then((choiceResult) => {
                if (choiceResult.outcome === 'accepted') {
                    console.log('PWA installed');
                }
                this.deferredPrompt = null;
                this.dismissInstallPrompt();
            });
        }
    }

    dismissInstallPrompt() {
        document.getElementById('install-prompt').classList.add('hidden');
    }

    // Utility methods
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `fixed top-20 left-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
            type === 'success' ? 'bg-green-500' :
            type === 'warning' ? 'bg-yellow-500' :
            type === 'error' ? 'bg-red-500' :
            'bg-blue-500'
        } text-white`;
        toast.textContent = message;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    formatDate(date) {
        return new Intl.DateTimeFormat(window.translator.getCurrentLanguage(), {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(new Date(date));
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new FarmScanApp();
});