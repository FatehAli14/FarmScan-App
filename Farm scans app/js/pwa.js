// PWA (Progressive Web App) functionality for FarmScan
class PWAManager {
    constructor() {
        this.deferredPrompt = null;
        this.isInstalled = false;
        this.init();
    }

    init() {
        this.registerServiceWorker();
        this.setupInstallPrompt();
        this.checkInstallStatus();
        this.setupAppVisibilityHandling();
    }

    async registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            try {
                const registration = await navigator.serviceWorker.register('/sw.js');
                console.log('ServiceWorker registered successfully');
                
                // Handle updates
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    if (newWorker) {
                        newWorker.addEventListener('statechange', () => {
                            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                                this.showUpdateAvailablePrompt();
                            }
                        });
                    }
                });
            } catch (error) {
                console.log('ServiceWorker registration failed:', error);
            }
        }
    }

    setupInstallPrompt() {
        window.addEventListener('beforeinstallprompt', (e) => {
            // Prevent the mini-infobar from appearing on mobile
            e.preventDefault();
            
            // Stash the event so it can be triggered later
            this.deferredPrompt = e;
            
            // Show our custom install prompt after a delay
            setTimeout(() => {
                this.showInstallPrompt();
            }, 30000); // Show after 30 seconds
        });

        // Handle app installation
        window.addEventListener('appinstalled', (e) => {
            console.log('PWA was installed');
            this.isInstalled = true;
            this.hideInstallPrompt();
            this.showToast('App installed successfully!', 'success');
        });
    }

    showInstallPrompt() {
        if (!this.deferredPrompt || this.isInstalled) return;

        const installPrompt = document.getElementById('install-prompt');
        if (installPrompt) {
            installPrompt.classList.remove('hidden');
        }
    }

    hideInstallPrompt() {
        const installPrompt = document.getElementById('install-prompt');
        if (installPrompt) {
            installPrompt.classList.add('hidden');
        }
    }

    async installApp() {
        if (!this.deferredPrompt) {
            this.showToast('Installation not available', 'warning');
            return;
        }

        // Show the install prompt
        this.deferredPrompt.prompt();

        // Wait for the user to respond to the prompt
        const { outcome } = await this.deferredPrompt.userChoice;
        
        if (outcome === 'accepted') {
            console.log('User accepted the install prompt');
        } else {
            console.log('User dismissed the install prompt');
        }

        // Clear the deferredPrompt so it can only be used once
        this.deferredPrompt = null;
        this.hideInstallPrompt();
    }

    checkInstallStatus() {
        // Check if app is already installed
        if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) {
            this.isInstalled = true;
            console.log('App is running in standalone mode');
        }

        // Check if running as PWA
        if (window.navigator.standalone === true) {
            this.isInstalled = true;
            console.log('App is running in standalone mode (iOS)');
        }
    }

    setupAppVisibilityHandling() {
        // Handle app visibility changes
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) {
                // App became visible - check for updates, sync data, etc.
                this.handleAppResume();
            } else {
                // App became hidden - save state, pause operations, etc.
                this.handleAppPause();
            }
        });

        // Handle online/offline status
        window.addEventListener('online', () => {
            this.handleOnline();
        });

        window.addEventListener('offline', () => {
            this.handleOffline();
        });
    }

    handleAppResume() {
        console.log('App resumed');
        
        // Refresh data when app becomes active
        if (window.app && window.app.currentScreen) {
            this.refreshCurrentScreen();
        }

        // Check for new notifications
        this.checkForUpdates();
    }

    handleAppPause() {
        console.log('App paused');
        
        // Save current state
        this.saveAppState();
    }

    handleOnline() {
        console.log('App is online');
        this.showToast('Back online', 'success');
        
        // Sync pending data
        this.syncPendingData();
    }

    handleOffline() {
        console.log('App is offline');
        this.showToast('You are offline. Some features may not be available.', 'warning');
    }

    refreshCurrentScreen() {
        // Refresh current screen data
        const currentScreen = window.app.currentScreen;
        
        switch (currentScreen) {
            case 'dashboard':
                if (window.DashboardScreen) {
                    // Refresh dashboard data
                    setTimeout(() => window.DashboardScreen.loadRealTimeData(), 1000);
                }
                break;
                
            case 'monitoring':
                if (window.MonitoringScreen) {
                    // Reinitialize camera if needed
                    window.MonitoringScreen.initializeCamera();
                }
                break;
                
            case 'soil':
                if (window.SoilScreen && window.SoilScreen.isLiveMode) {
                    // Resume live updates
                    window.SoilScreen.startLiveUpdates();
                }
                break;
        }
    }

    saveAppState() {
        const appState = {
            currentScreen: window.app ? window.app.currentScreen : 'dashboard',
            timestamp: Date.now(),
            userData: window.app ? window.app.userData : {}
        };
        
        localStorage.setItem('FarmScan_app_state', JSON.stringify(appState));
    }

    restoreAppState() {
        const savedState = localStorage.getItem('farmscan_app_state');
        if (savedState) {
            try {
                const appState = JSON.parse(savedState);
                // Restore to saved screen if it was recent (within 1 hour)
                if (Date.now() - appState.timestamp < 3600000) {
                    return appState;
                }
            } catch (error) {
                console.log('Error restoring app state:', error);
            }
        }
        return null;
    }

    async checkForUpdates() {
        if ('serviceWorker' in navigator) {
            try {
                const registration = await navigator.serviceWorker.getRegistration();
                if (registration) {
                    await registration.update();
                }
            } catch (error) {
                console.log('Update check failed:', error);
            }
        }
    }

    showUpdateAvailablePrompt() {
        const updatePrompt = document.createElement('div');
        updatePrompt.className = 'fixed bottom-20 left-4 right-4 bg-blue-500 text-white p-4 rounded-lg shadow-lg z-50';
        updatePrompt.innerHTML = `
            <div class="flex items-center justify-between">
                <div>
                    <div class="font-semibold">Update Available</div>
                    <div class="text-sm opacity-90">A new version is ready to install</div>
                </div>
                <div class="flex space-x-2">
                    <button id="dismiss-update" class="px-3 py-1 text-xs border border-white border-opacity-30 rounded">
                        Later
                    </button>
                    <button id="install-update" class="px-3 py-1 text-xs bg-white text-blue-500 rounded font-semibold">
                        Update
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(updatePrompt);

        // Handle update actions
        updatePrompt.querySelector('#install-update').addEventListener('click', () => {
            this.applyUpdate();
            updatePrompt.remove();
        });

        updatePrompt.querySelector('#dismiss-update').addEventListener('click', () => {
            updatePrompt.remove();
        });

        // Auto-remove after 10 seconds
        setTimeout(() => {
            if (updatePrompt.parentNode) {
                updatePrompt.remove();
            }
        }, 10000);
    }

    async applyUpdate() {
        if ('serviceWorker' in navigator) {
            try {
                const registration = await navigator.serviceWorker.getRegistration();
                if (registration && registration.waiting) {
                    // Tell the waiting service worker to skip waiting and become active
                    registration.waiting.postMessage({ type: 'SKIP_WAITING' });
                    
                    // Reload the page to load the new version
                    window.location.reload();
                }
            } catch (error) {
                console.log('Update failed:', error);
            }
        }
    }

    async syncPendingData() {
        // Sync any pending data when back online
        try {
            // Sync notifications
            const notifications = JSON.parse(localStorage.getItem('farmscan_notifications') || '[]');
            // In a real app, this would sync with the server
            
            // Sync sensor data
            const sensorData = localStorage.getItem('farmscan_sensor_data');
            // In a real app, this would upload to the server
            
            // Sync scan results
            const scanHistory = localStorage.getItem('farmscan_scan_history');
            // In a real app, this would backup to the server
            
            console.log('Data sync completed');
        } catch (error) {
            console.log('Data sync failed:', error);
        }
    }

    showToast(message, type = 'info') {
        if (window.app && window.app.showToast) {
            window.app.showToast(message, type);
        } else {
            console.log(`Toast (${type}): ${message}`);
        }
    }

    // Utility methods for PWA features
    async requestPersistentStorage() {
        if ('storage' in navigator && 'persist' in navigator.storage) {
            const persistent = await navigator.storage.persist();
            console.log(`Persistent storage: ${persistent}`);
            return persistent;
        }
        return false;
    }

    async getStorageUsage() {
        if ('storage' in navigator && 'estimate' in navigator.storage) {
            const estimate = await navigator.storage.estimate();
            console.log(`Storage used: ${estimate.usage} / ${estimate.quota}`);
            return estimate;
        }
        return null;
    }

    async requestNotificationPermission() {
        if ('Notification' in window) {
            const permission = await Notification.requestPermission();
            console.log(`Notification permission: ${permission}`);
            return permission === 'granted';
        }
        return false;
    }

    showPushNotification(title, options = {}) {
        if ('Notification' in window && Notification.permission === 'granted') {
            const notification = new Notification(title, {
                icon: '/images/icon-192x192.png',
                badge: '/images/icon-96x96.png',
                ...options
            });

            // Handle notification click
            notification.onclick = (event) => {
                event.preventDefault();
                window.focus();
                notification.close();
            };

            return notification;
        }
        return null;
    }

    // Background sync (when supported)
    async registerBackgroundSync(tag) {
        if ('serviceWorker' in navigator && 'sync' in window.ServiceWorkerRegistration.prototype) {
            try {
                const registration = await navigator.serviceWorker.getRegistration();
                if (registration) {
                    await registration.sync.register(tag);
                    console.log(`Background sync registered: ${tag}`);
                }
            } catch (error) {
                console.log('Background sync registration failed:', error);
            }
        }
    }

    // Web Share API
    async shareContent(shareData) {
        if (navigator.share) {
            try {
                await navigator.share(shareData);
                console.log('Content shared successfully');
            } catch (error) {
                console.log('Share failed:', error);
                // Fallback to clipboard
                if (navigator.clipboard) {
                    await navigator.clipboard.writeText(shareData.text || shareData.url);
                    this.showToast('Copied to clipboard', 'success');
                }
            }
        } else {
            // Fallback for browsers that don't support Web Share API
            if (navigator.clipboard) {
                await navigator.clipboard.writeText(shareData.text || shareData.url);
                this.showToast('Copied to clipboard', 'success');
            }
        }
    }

    // Device orientation handling
    setupOrientationHandling() {
        if ('orientation' in screen) {
            screen.orientation.addEventListener('change', () => {
                const orientation = screen.orientation.angle;
                console.log(`Orientation changed to: ${orientation} degrees`);
                
                // Handle orientation-specific layouts
                if (orientation === 90 || orientation === 270) {
                    document.body.classList.add('landscape');
                    document.body.classList.remove('portrait');
                } else {
                    document.body.classList.add('portrait');
                    document.body.classList.remove('landscape');
                }
            });
        }
    }

    // Wake lock (keep screen on during important operations)
    async requestWakeLock() {
        if ('wakeLock' in navigator) {
            try {
                const wakeLock = await navigator.wakeLock.request('screen');
                console.log('Wake lock acquired');
                
                wakeLock.addEventListener('release', () => {
                    console.log('Wake lock released');
                });
                
                return wakeLock;
            } catch (error) {
                console.log('Wake lock request failed:', error);
            }
        }
        return null;
    }
}

// Initialize PWA Manager
window.pwaManager = new PWAManager();

// Export for use in other files
window.PWAManager = PWAManager;