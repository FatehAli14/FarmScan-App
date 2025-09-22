// Crop Monitoring Screen with AI Camera Integration
window.MonitoringScreen = {
    isScanning: false,
    currentStream: null,
    scanResults: null,

    load() {
        const container = document.getElementById('monitoring-screen');
        
        container.innerHTML = `
            <div class="flex flex-col h-full">
                <!-- Header -->
                <div class="bg-primary text-white p-4">
                    <h2 class="text-xl font-bold" data-translate="crop_monitoring">${window.translator.getText('crop_monitoring')}</h2>
                    <p class="text-sm opacity-80">AI-powered pest and disease detection</p>
                </div>

                <!-- Camera Section -->
                <div class="flex-1 bg-black relative">
                    <div id="camera-container" class="w-full h-full relative">
                        <video id="camera-feed" class="w-full h-full object-cover" autoplay playsinline></video>
                        <canvas id="capture-canvas" class="hidden"></canvas>
                        
                        <!-- Camera Overlay -->
                        <div class="camera-overlay absolute inset-0 pointer-events-none">
                            <div class="scanning-animation hidden" id="scan-animation"></div>
                        </div>
                        
                        <!-- Scanning Status -->
                        <div id="scan-status" class="hidden absolute top-4 left-4 right-4 bg-black bg-opacity-70 text-white p-3 rounded-lg text-center">
                            <div class="flex items-center justify-center">
                                <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                                <span data-translate="scanning">${window.translator.getText('scanning')}</span>
                            </div>
                        </div>

                        <!-- No Camera Fallback -->
                        <div id="no-camera" class="hidden absolute inset-0 flex items-center justify-center bg-gray-800 text-white text-center p-8">
                            <div>
                                <i class="fas fa-camera-slash text-6xl mb-4 opacity-50"></i>
                                <h3 class="text-lg font-semibold mb-2">Camera Not Available</h3>
                                <p class="text-sm opacity-80 mb-4">Unable to access camera. You can upload a photo instead.</p>
                                <button id="upload-photo-btn" class="btn-primary">
                                    <i class="fas fa-upload mr-2"></i>
                                    ${window.translator.getText('upload_photo')}
                                </button>
                            </div>
                        </div>

                        <!-- Photo Upload Area -->
                        <div id="photo-preview" class="hidden absolute inset-0 bg-black flex items-center justify-center">
                            <img id="uploaded-image" class="max-w-full max-h-full object-contain">
                        </div>
                    </div>
                </div>

                <!-- Controls -->
                <div class="bg-white p-4 border-t border-gray-200">
                    <div class="flex justify-center space-x-4 mb-4">
                        <button id="capture-btn" class="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center shadow-lg">
                            <i class="fas fa-camera text-2xl"></i>
                        </button>
                        <button id="gallery-btn" class="w-12 h-12 bg-gray-200 text-gray-700 rounded-full flex items-center justify-center">
                            <i class="fas fa-images"></i>
                        </button>
                        <button id="flash-btn" class="w-12 h-12 bg-gray-200 text-gray-700 rounded-full flex items-center justify-center">
                            <i class="fas fa-bolt"></i>
                        </button>
                    </div>
                    
                    <div class="text-center">
                        <p class="text-sm text-gray-600">Point camera at crop leaves or upload image</p>
                        <p class="text-xs text-gray-500 mt-1">AI will analyze for pests and diseases</p>
                    </div>
                </div>

                <!-- Analysis Results -->
                <div id="analysis-results" class="hidden bg-white border-t border-gray-200 max-h-64 overflow-y-auto">
                    <!-- Results will be populated here -->
                </div>
            </div>

            <!-- Hidden file input -->
            <input type="file" id="photo-input" accept="image/*" capture="environment" class="hidden">
        `;
        
        this.setupEventListeners();
        this.initializeCamera();
    },

    setupEventListeners() {
        // Capture button
        document.getElementById('capture-btn').addEventListener('click', () => {
            if (this.isScanning) {
                this.stopScanning();
            } else {
                this.captureAndAnalyze();
            }
        });

        // Gallery button
        document.getElementById('gallery-btn').addEventListener('click', () => {
            document.getElementById('photo-input').click();
        });

        // Upload photo fallback
        document.getElementById('upload-photo-btn')?.addEventListener('click', () => {
            document.getElementById('photo-input').click();
        });

        // File input change
        document.getElementById('photo-input').addEventListener('change', (e) => {
            this.handleFileUpload(e);
        });

        // Flash toggle
        document.getElementById('flash-btn').addEventListener('click', () => {
            this.toggleFlash();
        });
    },

    async initializeCamera() {
        try {
            // Request camera permissions
            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: 'environment', // Use back camera
                    width: { ideal: 1280 },
                    height: { ideal: 720 }
                }
            });

            const video = document.getElementById('camera-feed');
            video.srcObject = stream;
            this.currentStream = stream;

            // Hide no-camera fallback
            document.getElementById('no-camera').classList.add('hidden');
            
        } catch (error) {
            console.error('Camera access denied:', error);
            this.showNoCameraFallback();
        }
    },

    showNoCameraFallback() {
        document.getElementById('camera-feed').style.display = 'none';
        document.getElementById('no-camera').classList.remove('hidden');
    },

    captureAndAnalyze() {
        if (this.isScanning) return;
        
        const video = document.getElementById('camera-feed');
        const canvas = document.getElementById('capture-canvas');
        const ctx = canvas.getContext('2d');
        
        // Set canvas size to match video
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        // Draw current frame to canvas
        ctx.drawImage(video, 0, 0);
        
        // Convert to blob for analysis
        canvas.toBlob((blob) => {
            this.analyzeImage(blob);
        }, 'image/jpeg', 0.8);
    },

    handleFileUpload(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        // Show preview
        const preview = document.getElementById('photo-preview');
        const img = document.getElementById('uploaded-image');
        
        const reader = new FileReader();
        reader.onload = (e) => {
            img.src = e.target.result;
            preview.classList.remove('hidden');
            
            // Analyze uploaded image
            this.analyzeImage(file);
        };
        reader.readAsDataURL(file);
    },

    async analyzeImage(imageBlob) {
        this.startScanning();
        
        try {
            // Simulate AI analysis (in real app, send to AI API)
            const results = await this.performAIAnalysis(imageBlob);
            this.displayResults(results);
            
        } catch (error) {
            console.error('Analysis failed:', error);
            this.showAnalysisError();
        } finally {
            this.stopScanning();
        }
    },

    async performAIAnalysis(imageBlob) {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Mock AI analysis results
        const scenarios = [
            {
                type: 'healthy',
                confidence: 92,
                title: 'Healthy Crop',
                description: 'No pests or diseases detected',
                recommendations: [
                    'Continue regular watering schedule',
                    'Monitor for changes in leaf color',
                    'Apply fertilizer as per crop growth stage'
                ],
                severity: 'low'
            },
            {
                type: 'pest',
                confidence: 87,
                title: 'Aphid Infestation Detected',
                description: 'Small green aphids found on leaf undersides',
                recommendations: [
                    'Apply neem oil spray immediately',
                    'Increase inspection frequency',
                    'Consider introducing beneficial insects',
                    'Remove heavily infested leaves'
                ],
                severity: 'medium',
                treatment: {
                    immediate: 'Spray neem oil solution (2ml per liter)',
                    followup: 'Repeat treatment after 7 days',
                    prevention: 'Weekly inspection of undersides of leaves'
                }
            },
            {
                type: 'disease',
                confidence: 78,
                title: 'Leaf Spot Disease',
                description: 'Brown spots with yellow halos detected',
                recommendations: [
                    'Remove affected leaves immediately',
                    'Apply copper-based fungicide',
                    'Improve air circulation',
                    'Reduce overhead watering'
                ],
                severity: 'high',
                treatment: {
                    immediate: 'Remove infected parts and apply fungicide',
                    followup: 'Monitor spread for next 14 days',
                    prevention: 'Ensure proper drainage and spacing'
                }
            }
        ];
        
        // Randomly select a scenario for demo
        return scenarios[Math.floor(Math.random() * scenarios.length)];
    },

    displayResults(results) {
        const container = document.getElementById('analysis-results');
        
        container.innerHTML = `
            <div class="p-4">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-lg font-semibold text-gray-800">${window.translator.getText('ai_analysis')}</h3>
                    <span class="badge ${this.getSeverityBadgeClass(results.severity)}">
                        ${results.confidence}% ${window.translator.getText('confidence')}
                    </span>
                </div>
                
                <div class="mb-4">
                    <div class="flex items-start">
                        <div class="flex-shrink-0 w-10 h-10 ${this.getResultIconBg(results.type)} rounded-lg flex items-center justify-center mr-3">
                            <i class="fas fa-${this.getResultIcon(results.type)} ${this.getResultIconColor(results.type)}"></i>
                        </div>
                        <div class="flex-1">
                            <h4 class="font-semibold text-gray-800">${results.title}</h4>
                            <p class="text-sm text-gray-600 mt-1">${results.description}</p>
                        </div>
                    </div>
                </div>

                ${results.treatment ? `
                    <div class="mb-4 p-3 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
                        <h5 class="font-semibold text-red-800 mb-2">Treatment Required</h5>
                        <div class="text-sm text-red-700 space-y-1">
                            <div><strong>Immediate:</strong> ${results.treatment.immediate}</div>
                            <div><strong>Follow-up:</strong> ${results.treatment.followup}</div>
                            <div><strong>Prevention:</strong> ${results.treatment.prevention}</div>
                        </div>
                    </div>
                ` : ''}

                <div class="mb-4">
                    <h5 class="font-semibold text-gray-800 mb-2">${window.translator.getText('recommendations')}</h5>
                    <ul class="space-y-2">
                        ${results.recommendations.map(rec => `
                            <li class="flex items-start text-sm">
                                <i class="fas fa-check-circle text-green-500 mr-2 mt-0.5"></i>
                                <span class="text-gray-700">${rec}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>

                <div class="flex space-x-3">
                    <button class="btn-primary flex-1" onclick="MonitoringScreen.saveResults()">
                        <i class="fas fa-save mr-2"></i>
                        Save Results
                    </button>
                    <button class="btn-secondary" onclick="MonitoringScreen.shareResults()">
                        <i class="fas fa-share mr-2"></i>
                        Share
                    </button>
                    <button class="btn-secondary" onclick="MonitoringScreen.newScan()">
                        <i class="fas fa-camera mr-2"></i>
                        New Scan
                    </button>
                </div>
            </div>
        `;
        
        container.classList.remove('hidden');
        this.scanResults = results;
        
        // Send notification if issue detected
        if (results.type !== 'healthy') {
            this.sendAlertNotification(results);
        }
    },

    startScanning() {
        this.isScanning = true;
        
        // Update UI
        const captureBtn = document.getElementById('capture-btn');
        captureBtn.innerHTML = '<i class="fas fa-stop text-2xl"></i>';
        captureBtn.classList.remove('bg-primary');
        captureBtn.classList.add('bg-red-500');
        
        // Show scanning animation and status
        document.getElementById('scan-animation').classList.remove('hidden');
        document.getElementById('scan-status').classList.remove('hidden');
    },

    stopScanning() {
        this.isScanning = false;
        
        // Reset UI
        const captureBtn = document.getElementById('capture-btn');
        captureBtn.innerHTML = '<i class="fas fa-camera text-2xl"></i>';
        captureBtn.classList.remove('bg-red-500');
        captureBtn.classList.add('bg-primary');
        
        // Hide scanning animation and status
        document.getElementById('scan-animation').classList.add('hidden');
        document.getElementById('scan-status').classList.add('hidden');
    },

    showAnalysisError() {
        const container = document.getElementById('analysis-results');
        container.innerHTML = `
            <div class="p-4 text-center">
                <div class="text-red-500 mb-4">
                    <i class="fas fa-exclamation-triangle text-4xl"></i>
                </div>
                <h3 class="font-semibold text-gray-800 mb-2">Analysis Failed</h3>
                <p class="text-sm text-gray-600 mb-4">Unable to analyze the image. Please try again.</p>
                <button class="btn-primary" onclick="MonitoringScreen.newScan()">
                    Try Again
                </button>
            </div>
        `;
        container.classList.remove('hidden');
    },

    newScan() {
        // Reset everything for new scan
        document.getElementById('analysis-results').classList.add('hidden');
        document.getElementById('photo-preview').classList.add('hidden');
        document.getElementById('photo-input').value = '';
        this.scanResults = null;
    },

    saveResults() {
        if (!this.scanResults) return;
        
        // Save to local storage (in real app, save to database)
        const history = JSON.parse(localStorage.getItem('vyuhatech_scan_history') || '[]');
        const scanRecord = {
            id: Date.now().toString(),
            timestamp: Date.now(),
            results: this.scanResults,
            location: this.getCurrentLocation()
        };
        
        history.unshift(scanRecord);
        localStorage.setItem('vyuhatech_scan_history', JSON.stringify(history.slice(0, 50))); // Keep last 50
        
        window.app.showToast('Results saved successfully', 'success');
    },

    shareResults() {
        if (!this.scanResults) return;
        
        const shareData = {
            title: 'VyuhaTech 2.0 - Crop Analysis',
            text: `${this.scanResults.title} - ${this.scanResults.confidence}% confidence`,
            url: window.location.href
        };
        
        if (navigator.share) {
            navigator.share(shareData);
        } else {
            // Fallback - copy to clipboard
            navigator.clipboard.writeText(`${shareData.title}\n${shareData.text}`);
            window.app.showToast('Results copied to clipboard', 'success');
        }
    },

    sendAlertNotification(results) {
        const notifications = JSON.parse(localStorage.getItem('vyuhatech_notifications') || '[]');
        
        const notification = {
            id: Date.now().toString(),
            type: results.type,
            title: results.type === 'pest' ? 'Pest Alert' : 'Disease Alert',
            message: results.title,
            time: Date.now(),
            read: false,
            icon: results.type === 'pest' ? 'bug' : 'exclamation-triangle',
            color: results.severity === 'high' ? 'red' : 'yellow'
        };
        
        notifications.unshift(notification);
        localStorage.setItem('vyuhatech_notifications', JSON.stringify(notifications));
        
        // Update notification badge
        window.app.updateNotificationBadge();
        
        // Show push notification if permitted
        this.showPushNotification(notification);
    },

    showPushNotification(notification) {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(notification.title, {
                body: notification.message,
                icon: 'images/icon-192x192.png',
                badge: 'images/icon-96x96.png'
            });
        }
    },

    toggleFlash() {
        if (!this.currentStream) return;
        
        const track = this.currentStream.getVideoTracks()[0];
        const capabilities = track.getCapabilities();
        
        if (capabilities.torch) {
            const settings = track.getSettings();
            track.applyConstraints({
                advanced: [{ torch: !settings.torch }]
            });
        }
    },

    getCurrentLocation() {
        // Mock location - in real app, use GPS
        return {
            field: 'Field A',
            coordinates: { lat: 12.9716, lng: 77.5946 }
        };
    },

    // Helper methods for UI styling
    getSeverityBadgeClass(severity) {
        switch (severity) {
            case 'high': return 'badge-danger';
            case 'medium': return 'badge-warning';
            case 'low': return 'badge-success';
            default: return 'badge-info';
        }
    },

    getResultIcon(type) {
        switch (type) {
            case 'healthy': return 'check-circle';
            case 'pest': return 'bug';
            case 'disease': return 'exclamation-triangle';
            default: return 'question-circle';
        }
    },

    getResultIconBg(type) {
        switch (type) {
            case 'healthy': return 'bg-green-100';
            case 'pest': return 'bg-red-100';
            case 'disease': return 'bg-orange-100';
            default: return 'bg-gray-100';
        }
    },

    getResultIconColor(type) {
        switch (type) {
            case 'healthy': return 'text-green-600';
            case 'pest': return 'text-red-600';
            case 'disease': return 'text-orange-600';
            default: return 'text-gray-600';
        }
    },

    // Cleanup method
    cleanup() {
        if (this.currentStream) {
            this.currentStream.getTracks().forEach(track => track.stop());
            this.currentStream = null;
        }
    }
};