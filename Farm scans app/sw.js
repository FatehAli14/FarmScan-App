// Service Worker for FarmScan PWA
const CACHE_NAME = 'FarmScan-v2.0.1';
const urlsToCache = [
    '/',
    '/index.html',
    '/manifest.json',
    '/css/style.css',
    '/js/app.js',
    '/js/translations.js',
    '/js/pwa.js',
    '/js/screens/dashboard.js',
    '/js/screens/monitoring.js',
    '/js/screens/soil.js',
    '/js/screens/alerts.js',
    '/js/screens/settings.js',
    '/js/screens/profile.js',
    // External CDN resources
    'https://cdn.tailwindcss.com',
    'https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css',
    'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
    'https://cdn.jsdelivr.net/npm/chart.js'
];

// Install event - cache resources
self.addEventListener('install', (event) => {
    console.log('Service Worker: Installing...');
    
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Service Worker: Caching files');
                return cache.addAll(urlsToCache.map(url => new Request(url, { credentials: 'same-origin' })));
            })
            .catch((error) => {
                console.log('Service Worker: Cache failed', error);
            })
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
    console.log('Service Worker: Activating...');
    
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Service Worker: Deleting old cache', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => {
            // Take control of all pages immediately
            return self.clients.claim();
        })
    );
});

// Fetch event - serve cached content when offline
self.addEventListener('fetch', (event) => {
    // Skip non-GET requests
    if (event.request.method !== 'GET') {
        return;
    }

    // Skip chrome-extension and other non-http requests
    if (!event.request.url.startsWith('http')) {
        return;
    }

    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                // Return cached version or fetch from network
                if (response) {
                    console.log('Service Worker: Serving from cache', event.request.url);
                    return response;
                }

                // Clone the request because it's a stream
                const fetchRequest = event.request.clone();

                return fetch(fetchRequest)
                    .then((response) => {
                        // Check if valid response
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }

                        // Clone the response because it's a stream
                        const responseToCache = response.clone();

                        // Add to cache for future use
                        caches.open(CACHE_NAME)
                            .then((cache) => {
                                // Only cache GET requests
                                if (event.request.method === 'GET') {
                                    cache.put(event.request, responseToCache);
                                }
                            });

                        return response;
                    })
                    .catch((error) => {
                        console.log('Service Worker: Fetch failed, serving offline page', error);
                        
                        // Return offline page for navigation requests
                        if (event.request.mode === 'navigate') {
                            return caches.match('/index.html');
                        }
                        
                        // Return a generic offline response for other requests
                        return new Response(
                            JSON.stringify({
                                error: 'Offline',
                                message: 'You are currently offline. Please check your internet connection.'
                            }),
                            {
                                status: 503,
                                statusText: 'Service Unavailable',
                                headers: new Headers({
                                    'Content-Type': 'application/json'
                                })
                            }
                        );
                    });
            })
    );
});

// Background sync event
self.addEventListener('sync', (event) => {
    console.log('Service Worker: Background sync triggered', event.tag);
    
    if (event.tag === 'sensor-data-sync') {
        event.waitUntil(syncSensorData());
    } else if (event.tag === 'scan-results-sync') {
        event.waitUntil(syncScanResults());
    } else if (event.tag === 'notifications-sync') {
        event.waitUntil(syncNotifications());
    }
});

// Push notification event
self.addEventListener('push', (event) => {
    console.log('Service Worker: Push event received');
    
    let notificationData = {};
    
    if (event.data) {
        try {
            notificationData = event.data.json();
        } catch (error) {
            notificationData = {
                title: 'FarmScan Alert',
                body: event.data.text() || 'New notification from your farm monitoring system',
                icon: '/images/icon-192x192.png',
                badge: '/images/icon-96x96.png'
            };
        }
    }

    const options = {
        body: notificationData.body || 'New notification',
        icon: notificationData.icon || '/images/icon-192x192.png',
        badge: notificationData.badge || '/images/icon-96x96.png',
        vibrate: [200, 100, 200],
        data: notificationData.data || {},
        actions: [
            {
                action: 'view',
                title: 'View Details',
                icon: '/images/icon-96x96.png'
            },
            {
                action: 'dismiss',
                title: 'Dismiss',
                icon: '/images/icon-96x96.png'
            }
        ],
        requireInteraction: true,
        tag: notificationData.tag || 'default'
    };

    event.waitUntil(
        self.registration.showNotification(
            notificationData.title || 'FarmScan Alert',
            options
        )
    );
});

// Notification click event
self.addEventListener('notificationclick', (event) => {
    console.log('Service Worker: Notification clicked', event.action);
    
    event.notification.close();

    if (event.action === 'view') {
        // Open the app and navigate to relevant screen
        event.waitUntil(
            clients.openWindow('/#alerts')
        );
    } else if (event.action === 'dismiss') {
        // Just close the notification
        return;
    } else {
        // Default action - open the app
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});

// Message event - handle messages from the main app
self.addEventListener('message', (event) => {
    console.log('Service Worker: Message received', event.data);
    
    if (event.data && event.data.type === 'SKIP_WAITING') {
        // Force the waiting service worker to become the active service worker
        self.skipWaiting();
    }
});

// Utility functions for background sync
async function syncSensorData() {
    try {
        console.log('Service Worker: Syncing sensor data...');
        
        // In a real implementation, this would:
        // 1. Get pending sensor data from IndexedDB
        // 2. Send it to the server API
        // 3. Remove successfully synced data from local storage
        
        // For demo purposes, we'll just simulate the sync
        const syncResult = await simulateSync('sensor-data');
        
        if (syncResult.success) {
            console.log('Service Worker: Sensor data synced successfully');
            
            // Show notification about successful sync
            self.registration.showNotification('Data Synced', {
                body: 'Sensor data has been synchronized with the cloud',
                icon: '/images/icon-192x192.png',
                tag: 'sync-success'
            });
        } else {
            throw new Error('Sync failed');
        }
    } catch (error) {
        console.log('Service Worker: Sensor data sync failed', error);
        
        // Show notification about failed sync
        self.registration.showNotification('Sync Failed', {
            body: 'Unable to sync sensor data. Will retry when connection improves.',
            icon: '/images/icon-192x192.png',
            tag: 'sync-failed'
        });
    }
}

async function syncScanResults() {
    try {
        console.log('Service Worker: Syncing scan results...');
        
        const syncResult = await simulateSync('scan-results');
        
        if (syncResult.success) {
            console.log('Service Worker: Scan results synced successfully');
        } else {
            throw new Error('Sync failed');
        }
    } catch (error) {
        console.log('Service Worker: Scan results sync failed', error);
    }
}

async function syncNotifications() {
    try {
        console.log('Service Worker: Syncing notifications...');
        
        const syncResult = await simulateSync('notifications');
        
        if (syncResult.success) {
            console.log('Service Worker: Notifications synced successfully');
        } else {
            throw new Error('Sync failed');
        }
    } catch (error) {
        console.log('Service Worker: Notifications sync failed', error);
    }
}

// Simulate API sync (replace with actual API calls in production)
function simulateSync(dataType) {
    return new Promise((resolve) => {
        // Simulate network delay
        setTimeout(() => {
            // Simulate 90% success rate
            const success = Math.random() > 0.1;
            resolve({ success, dataType });
        }, 1000 + Math.random() * 2000);
    });
}

// Periodic background sync (when supported)
self.addEventListener('periodicsync', (event) => {
    console.log('Service Worker: Periodic sync triggered', event.tag);
    
    if (event.tag === 'sensor-data-periodic') {
        event.waitUntil(syncSensorData());
    }
});

// Cache management utilities
async function cleanupOldCaches() {
    const cacheWhitelist = [CACHE_NAME];
    const cacheNames = await caches.keys();
    
    return Promise.all(
        cacheNames.map((cacheName) => {
            if (!cacheWhitelist.includes(cacheName)) {
                console.log('Service Worker: Deleting old cache:', cacheName);
                return caches.delete(cacheName);
            }
        })
    );
}

// Preload critical resources
async function preloadCriticalResources() {
    const cache = await caches.open(CACHE_NAME);
    const criticalUrls = [
        '/',
        '/index.html',
        '/css/style.css',
        '/js/app.js'
    ];
    
    return cache.addAll(criticalUrls);
}

// Network first strategy for API calls
async function networkFirstStrategy(request) {
    try {
        const response = await fetch(request);
        
        if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, response.clone());
            return response;
        }
        
        throw new Error('Network response was not ok');
    } catch (error) {
        console.log('Service Worker: Network failed, trying cache', error);
        return caches.match(request);
    }
}

// Cache first strategy for static assets
async function cacheFirstStrategy(request) {
    const cachedResponse = await caches.match(request);
    
    if (cachedResponse) {
        return cachedResponse;
    }
    
    try {
        const response = await fetch(request);
        
        if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, response.clone());
        }
        
        return response;
    } catch (error) {
        console.log('Service Worker: Failed to fetch resource', error);
        throw error;
    }
}

console.log('Service Worker: Script loaded successfully');