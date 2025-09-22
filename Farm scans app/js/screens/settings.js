// Settings Screen for FarmScan
window.SettingsScreen = {
    load() {
        const container = document.getElementById('settings-screen');
        
        container.innerHTML = `
            <div class="flex flex-col h-full bg-gray-50">
                <!-- Header -->
                <div class="bg-primary text-white p-4">
                    <h2 class="text-xl font-bold" data-translate="settings">${window.translator.getText('settings')}</h2>
                    <p class="text-sm opacity-80">Manage your app preferences</p>
                </div>

                <!-- Settings List -->
                <div class="flex-1 overflow-y-auto">
                    <!-- Profile Section -->
                    <div class="bg-white mb-2">
                        <div class="p-4 border-b border-gray-200">
                            <h3 class="font-semibold text-gray-800">Account & Profile</h3>
                        </div>
                        
                        <button class="setting-item" onclick="SettingsScreen.showProfile()">
                            <div class="flex items-center">
                                <div class="w-10 h-10 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center mr-3">
                                    <i class="fas fa-user text-primary"></i>
                                </div>
                                <div class="flex-1">
                                    <div class="font-medium text-gray-800" data-translate="profile">${window.translator.getText('profile')}</div>
                                    <div class="text-sm text-gray-600">Edit personal information</div>
                                </div>
                            </div>
                            <i class="fas fa-chevron-right text-gray-400"></i>
                        </button>

                        <button class="setting-item" onclick="SettingsScreen.showFarmSettings()">
                            <div class="flex items-center">
                                <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                                    <i class="fas fa-seedling text-green-600"></i>
                                </div>
                                <div class="flex-1">
                                    <div class="font-medium text-gray-800">Farm Settings</div>
                                    <div class="text-sm text-gray-600">Configure fields and crops</div>
                                </div>
                            </div>
                            <i class="fas fa-chevron-right text-gray-400"></i>
                        </button>
                    </div>

                    <!-- App Preferences -->
                    <div class="bg-white mb-2">
                        <div class="p-4 border-b border-gray-200">
                            <h3 class="font-semibold text-gray-800">App Preferences</h3>
                        </div>

                        <button class="setting-item" onclick="SettingsScreen.showLanguageSettings()">
                            <div class="flex items-center">
                                <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                                    <i class="fas fa-language text-blue-600"></i>
                                </div>
                                <div class="flex-1">
                                    <div class="font-medium text-gray-800" data-translate="language">${window.translator.getText('language')}</div>
                                    <div class="text-sm text-gray-600" id="current-language">English</div>
                                </div>
                            </div>
                            <i class="fas fa-chevron-right text-gray-400"></i>
                        </button>

                        <div class="setting-item">
                            <div class="flex items-center">
                                <div class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                                    <i class="fas fa-bell text-purple-600"></i>
                                </div>
                                <div class="flex-1">
                                    <div class="font-medium text-gray-800" data-translate="notifications_settings">${window.translator.getText('notifications_settings')}</div>
                                    <div class="text-sm text-gray-600">Push notifications</div>
                                </div>
                            </div>
                            <label class="switch">
                                <input type="checkbox" id="notifications-toggle" checked>
                                <span class="slider round"></span>
                            </label>
                        </div>

                        <div class="setting-item">
                            <div class="flex items-center">
                                <div class="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center mr-3">
                                    <i class="fas fa-moon text-yellow-600"></i>
                                </div>
                                <div class="flex-1">
                                    <div class="font-medium text-gray-800">Dark Mode</div>
                                    <div class="text-sm text-gray-600">Enable dark theme</div>
                                </div>
                            </div>
                            <label class="switch">
                                <input type="checkbox" id="dark-mode-toggle">
                                <span class="slider round"></span>
                            </label>
                        </div>

                        <button class="setting-item" onclick="SettingsScreen.showUnitsSettings()">
                            <div class="flex items-center">
                                <div class="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mr-3">
                                    <i class="fas fa-ruler text-orange-600"></i>
                                </div>
                                <div class="flex-1">
                                    <div class="font-medium text-gray-800">Units & Measurements</div>
                                    <div class="text-sm text-gray-600">Metric, Imperial</div>
                                </div>
                            </div>
                            <i class="fas fa-chevron-right text-gray-400"></i>
                        </button>
                    </div>

                    <!-- Data & Storage -->
                    <div class="bg-white mb-2">
                        <div class="p-4 border-b border-gray-200">
                            <h3 class="font-semibold text-gray-800">Data & Storage</h3>
                        </div>

                        <button class="setting-item" onclick="SettingsScreen.showDataSync()">
                            <div class="flex items-center">
                                <div class="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center mr-3">
                                    <i class="fas fa-sync text-cyan-600"></i>
                                </div>
                                <div class="flex-1">
                                    <div class="font-medium text-gray-800">Data Sync</div>
                                    <div class="text-sm text-gray-600">Cloud backup & sync</div>
                                </div>
                            </div>
                            <i class="fas fa-chevron-right text-gray-400"></i>
                        </button>

                        <button class="setting-item" onclick="SettingsScreen.showDataExport()">
                            <div class="flex items-center">
                                <div class="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center mr-3">
                                    <i class="fas fa-download text-indigo-600"></i>
                                </div>
                                <div class="flex-1">
                                    <div class="font-medium text-gray-800">Export Data</div>
                                    <div class="text-sm text-gray-600">Download your farm data</div>
                                </div>
                            </div>
                            <i class="fas fa-chevron-right text-gray-400"></i>
                        </button>

                        <button class="setting-item border-red-200" onclick="SettingsScreen.showClearData()">
                            <div class="flex items-center">
                                <div class="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center mr-3">
                                    <i class="fas fa-trash text-red-600"></i>
                                </div>
                                <div class="flex-1">
                                    <div class="font-medium text-red-700">Clear All Data</div>
                                    <div class="text-sm text-red-600">Reset app to default state</div>
                                </div>
                            </div>
                            <i class="fas fa-chevron-right text-red-400"></i>
                        </button>
                    </div>

                    <!-- Support & Info -->
                    <div class="bg-white mb-2">
                        <div class="p-4 border-b border-gray-200">
                            <h3 class="font-semibold text-gray-800">Support & Information</h3>
                        </div>

                        <button class="setting-item" onclick="SettingsScreen.showHelp()">
                            <div class="flex items-center">
                                <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                                    <i class="fas fa-question-circle text-green-600"></i>
                                </div>
                                <div class="flex-1">
                                    <div class="font-medium text-gray-800" data-translate="help">${window.translator.getText('help')}</div>
                                    <div class="text-sm text-gray-600">User guide & FAQ</div>
                                </div>
                            </div>
                            <i class="fas fa-chevron-right text-gray-400"></i>
                        </button>

                        <button class="setting-item" onclick="SettingsScreen.showAbout()">
                            <div class="flex items-center">
                                <div class="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
                                    <i class="fas fa-info-circle text-gray-600"></i>
                                </div>
                                <div class="flex-1">
                                    <div class="font-medium text-gray-800" data-translate="about">${window.translator.getText('about')}</div>
                                    <div class="text-sm text-gray-600">Version 2.0.1</div>
                                </div>
                            </div>
                            <i class="fas fa-chevron-right text-gray-400"></i>
                        </button>

                        <button class="setting-item" onclick="SettingsScreen.showFeedback()">
                            <div class="flex items-center">
                                <div class="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center mr-3">
                                    <i class="fas fa-heart text-pink-600"></i>
                                </div>
                                <div class="flex-1">
                                    <div class="font-medium text-gray-800">Send Feedback</div>
                                    <div class="text-sm text-gray-600">Help us improve</div>
                                </div>
                            </div>
                            <i class="fas fa-chevron-right text-gray-400"></i>
                        </button>
                    </div>

                    <!-- App Version -->
                    <div class="p-4 text-center text-gray-500">
                        <p class="text-sm">VyuhaTech 2.0</p>
                        <p class="text-xs">Made with ❤️ for farmers</p>
                    </div>
                </div>
            </div>

            <!-- Settings Modals -->
            <div id="settings-modal" class="hidden modal">
                <div class="modal-content max-w-sm w-full">
                    <div id="settings-modal-content">
                        <!-- Dynamic content will be loaded here -->
                    </div>
                </div>
            </div>
        `;

        this.setupEventListeners();
        this.loadCurrentSettings();
    },

    setupEventListeners() {
        // Notification toggle
        document.getElementById('notifications-toggle').addEventListener('change', (e) => {
            this.toggleNotifications(e.target.checked);
        });

        // Dark mode toggle
        document.getElementById('dark-mode-toggle').addEventListener('change', (e) => {
            this.toggleDarkMode(e.target.checked);
        });

        // Modal close on backdrop click
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.classList.add('hidden');
            }
        });
    },

    loadCurrentSettings() {
        const settings = JSON.parse(localStorage.getItem('FarmScan_app_settings') || '{}');
        
        // Load notification setting
        const notificationsEnabled = settings.notifications !== false;
        document.getElementById('notifications-toggle').checked = notificationsEnabled;
        
        // Load dark mode setting
        const darkModeEnabled = settings.darkMode === true;
        document.getElementById('dark-mode-toggle').checked = darkModeEnabled;
        
        // Load current language display
        const languageNames = {
            'en': 'English',
            'kn': 'ಕನ್ನಡ (Kannada)',
            'ta': 'தமிழ் (Tamil)',
            'te': 'తెలుగు (Telugu)',
            'hi': 'हिन्दी (Hindi)'
        };
        
        const currentLang = window.translator.getCurrentLanguage();
        document.getElementById('current-language').textContent = languageNames[currentLang] || 'English';
    },

    showProfile() {
        window.app.navigateToScreen('profile');
    },

    showFarmSettings() {
        const modal = document.getElementById('settings-modal');
        const content = document.getElementById('settings-modal-content');

        content.innerHTML = `
            <div class="p-6">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-lg font-semibold">Farm Settings</h3>
                    <button class="close-modal text-gray-500">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <form class="space-y-4">
                    <div class="form-group">
                        <label class="form-label">Farm Name</label>
                        <input type="text" class="form-input" value="Green Valley Farm" placeholder="Enter farm name">
                    </div>

                    <div class="form-group">
                        <label class="form-label">Total Area</label>
                        <div class="flex space-x-2">
                            <input type="number" class="form-input flex-1" value="25" placeholder="Area">
                            <select class="form-select w-24">
                                <option>Acres</option>
                                <option>Hectares</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Number of Fields</label>
                        <input type="number" class="form-input" value="3" placeholder="Fields count">
                    </div>

                    <div class="form-group">
                        <label class="form-label">Primary Crop</label>
                        <select class="form-select">
                            <option>Rice</option>
                            <option>Wheat</option>
                            <option>Corn</option>
                            <option>Cotton</option>
                            <option>Sugarcane</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Growing Season</label>
                        <select class="form-select">
                            <option>Kharif (Monsoon)</option>
                            <option>Rabi (Winter)</option>
                            <option>Zaid (Summer)</option>
                            <option>Year Round</option>
                        </select>
                    </div>

                    <button type="submit" class="btn-primary w-full mt-6">
                        Save Farm Settings
                    </button>
                </form>
            </div>
        `;

        this.showModal(modal, content);
    },

    showLanguageSettings() {
        const modal = document.getElementById('settings-modal');
        const content = document.getElementById('settings-modal-content');

        const languages = [
            { code: 'en', name: 'English', native: 'English', flag: '🇬🇧' },
            { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', flag: '🇮🇳' },
            { code: 'ta', name: 'Tamil', native: 'தமிழ்', flag: '🇮🇳' },
            { code: 'te', name: 'Telugu', native: 'తెలుగు', flag: '🇮🇳' },
            { code: 'hi', name: 'Hindi', native: 'हिन्दी', flag: '🇮🇳' }
        ];

        const currentLang = window.translator.getCurrentLanguage();

        content.innerHTML = `
            <div class="p-6">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-lg font-semibold">Language Settings</h3>
                    <button class="close-modal text-gray-500">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <div class="space-y-2">
                    ${languages.map(lang => `
                        <button class="language-option w-full p-3 border-2 rounded-lg text-left transition-all ${
                            lang.code === currentLang ? 'border-primary bg-green-50' : 'border-gray-200 hover:border-gray-300'
                        }" data-lang="${lang.code}">
                            <div class="flex items-center">
                                <span class="text-2xl mr-3">${lang.flag}</span>
                                <div>
                                    <div class="font-medium text-gray-800">${lang.native}</div>
                                    <div class="text-sm text-gray-600">${lang.name}</div>
                                </div>
                                ${lang.code === currentLang ? '<i class="fas fa-check text-primary ml-auto"></i>' : ''}
                            </div>
                        </button>
                    `).join('')}
                </div>

                <div class="mt-6 p-4 bg-blue-50 rounded-lg">
                    <div class="flex">
                        <i class="fas fa-info-circle text-blue-500 mt-0.5 mr-2"></i>
                        <div class="text-sm text-blue-700">
                            <div class="font-medium mb-1">Language Support</div>
                            <div>The app interface will be translated to your selected language. Some technical terms may remain in English.</div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Add event listeners for language options
        content.querySelectorAll('.language-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const lang = e.currentTarget.dataset.lang;
                window.translator.setLanguage(lang);
                this.loadCurrentSettings();
                modal.classList.add('hidden');
                window.app.showToast('Language changed successfully', 'success');
            });
        });

        this.showModal(modal, content);
    },

    showUnitsSettings() {
        const modal = document.getElementById('settings-modal');
        const content = document.getElementById('settings-modal-content');

        content.innerHTML = `
            <div class="p-6">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-lg font-semibold">Units & Measurements</h3>
                    <button class="close-modal text-gray-500">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <div class="space-y-6">
                    <div>
                        <h4 class="font-medium text-gray-800 mb-3">Temperature</h4>
                        <div class="space-y-2">
                            <label class="flex items-center">
                                <input type="radio" name="temperature" value="celsius" class="mr-3" checked>
                                <span>Celsius (°C)</span>
                            </label>
                            <label class="flex items-center">
                                <input type="radio" name="temperature" value="fahrenheit" class="mr-3">
                                <span>Fahrenheit (°F)</span>
                            </label>
                        </div>
                    </div>

                    <div>
                        <h4 class="font-medium text-gray-800 mb-3">Area</h4>
                        <div class="space-y-2">
                            <label class="flex items-center">
                                <input type="radio" name="area" value="metric" class="mr-3" checked>
                                <span>Hectares / Square meters</span>
                            </label>
                            <label class="flex items-center">
                                <input type="radio" name="area" value="imperial" class="mr-3">
                                <span>Acres / Square feet</span>
                            </label>
                        </div>
                    </div>

                    <div>
                        <h4 class="font-medium text-gray-800 mb-3">Distance</h4>
                        <div class="space-y-2">
                            <label class="flex items-center">
                                <input type="radio" name="distance" value="metric" class="mr-3" checked>
                                <span>Kilometers / Meters</span>
                            </label>
                            <label class="flex items-center">
                                <input type="radio" name="distance" value="imperial" class="mr-3">
                                <span>Miles / Feet</span>
                            </label>
                        </div>
                    </div>
                </div>

                <button class="btn-primary w-full mt-6">
                    Save Preferences
                </button>
            </div>
        `;

        this.showModal(modal, content);
    },

    showDataSync() {
        const modal = document.getElementById('settings-modal');
        const content = document.getElementById('settings-modal-content');

        content.innerHTML = `
            <div class="p-6">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-lg font-semibold">Data Sync Settings</h3>
                    <button class="close-modal text-gray-500">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <div class="space-y-4">
                    <div class="p-4 bg-green-50 rounded-lg border border-green-200">
                        <div class="flex items-center justify-between">
                            <div>
                                <div class="font-medium text-green-800">Cloud Sync Enabled</div>
                                <div class="text-sm text-green-600">Last sync: 2 minutes ago</div>
                            </div>
                            <i class="fas fa-check-circle text-green-500 text-xl"></i>
                        </div>
                    </div>

                    <div class="space-y-3">
                        <div class="flex items-center justify-between">
                            <div>
                                <div class="font-medium text-gray-800">Auto Sync</div>
                                <div class="text-sm text-gray-600">Sync when connected to WiFi</div>
                            </div>
                            <label class="switch">
                                <input type="checkbox" checked>
                                <span class="slider round"></span>
                            </label>
                        </div>

                        <div class="flex items-center justify-between">
                            <div>
                                <div class="font-medium text-gray-800">Mobile Data Sync</div>
                                <div class="text-sm text-gray-600">Allow sync on cellular data</div>
                            </div>
                            <label class="switch">
                                <input type="checkbox">
                                <span class="slider round"></span>
                            </label>
                        </div>
                    </div>

                    <div class="space-y-3 pt-4 border-t border-gray-200">
                        <h4 class="font-medium text-gray-800">Sync Status</h4>
                        
                        <div class="space-y-2 text-sm">
                            <div class="flex justify-between">
                                <span class="text-gray-600">Sensor Data</span>
                                <span class="text-green-600 flex items-center">
                                    <i class="fas fa-check mr-1"></i>
                                    Synced
                                </span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Scan Results</span>
                                <span class="text-green-600 flex items-center">
                                    <i class="fas fa-check mr-1"></i>
                                    Synced
                                </span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Alerts History</span>
                                <span class="text-yellow-600 flex items-center">
                                    <i class="fas fa-sync fa-spin mr-1"></i>
                                    Syncing...
                                </span>
                            </div>
                        </div>
                    </div>

                    <button class="btn-secondary w-full">
                        <i class="fas fa-sync mr-2"></i>
                        Sync Now
                    </button>
                </div>
            </div>
        `;

        this.showModal(modal, content);
    },

    showDataExport() {
        const modal = document.getElementById('settings-modal');
        const content = document.getElementById('settings-modal-content');

        content.innerHTML = `
            <div class="p-6">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-lg font-semibold">Export Farm Data</h3>
                    <button class="close-modal text-gray-500">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <div class="space-y-4">
                    <div class="p-4 bg-blue-50 rounded-lg">
                        <div class="flex">
                            <i class="fas fa-info-circle text-blue-500 mt-0.5 mr-2"></i>
                            <div class="text-sm text-blue-700">
                                <div class="font-medium mb-1">Data Export</div>
                                <div>Download your farm data in standard formats for backup or analysis.</div>
                            </div>
                        </div>
                    </div>

                    <div class="space-y-3">
                        <h4 class="font-medium text-gray-800">Select Data to Export</h4>
                        
                        <label class="flex items-center">
                            <input type="checkbox" class="mr-3" checked>
                            <span>Sensor readings and soil data</span>
                        </label>
                        
                        <label class="flex items-center">
                            <input type="checkbox" class="mr-3" checked>
                            <span>Crop scan results and AI analysis</span>
                        </label>
                        
                        <label class="flex items-center">
                            <input type="checkbox" class="mr-3" checked>
                            <span>Alert and notification history</span>
                        </label>
                        
                        <label class="flex items-center">
                            <input type="checkbox" class="mr-3">
                            <span>Weather data and trends</span>
                        </label>
                    </div>

                    <div>
                        <h4 class="font-medium text-gray-800 mb-2">Export Format</h4>
                        <select class="form-select">
                            <option>JSON (Developer friendly)</option>
                            <option>CSV (Excel compatible)</option>
                            <option>PDF Report</option>
                        </select>
                    </div>

                    <div>
                        <h4 class="font-medium text-gray-800 mb-2">Date Range</h4>
                        <div class="grid grid-cols-2 gap-2">
                            <input type="date" class="form-input" placeholder="From">
                            <input type="date" class="form-input" placeholder="To">
                        </div>
                    </div>

                    <button class="btn-primary w-full">
                        <i class="fas fa-download mr-2"></i>
                        Export Data
                    </button>
                </div>
            </div>
        `;

        this.showModal(modal, content);
    },

    showClearData() {
        const modal = document.getElementById('settings-modal');
        const content = document.getElementById('settings-modal-content');

        content.innerHTML = `
            <div class="p-6">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-lg font-semibold text-red-700">Clear All Data</h3>
                    <button class="close-modal text-gray-500">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <div class="space-y-4">
                    <div class="p-4 bg-red-50 rounded-lg border border-red-200">
                        <div class="flex">
                            <i class="fas fa-exclamation-triangle text-red-500 mt-0.5 mr-2"></i>
                            <div class="text-sm text-red-700">
                                <div class="font-medium mb-1">Warning!</div>
                                <div>This action will permanently delete all your farm data, including sensor readings, scan results, and settings. This cannot be undone.</div>
                            </div>
                        </div>
                    </div>

                    <div class="space-y-3">
                        <h4 class="font-medium text-gray-800">What will be deleted:</h4>
                        <ul class="text-sm text-gray-600 space-y-1">
                            <li>• All sensor data and soil measurements</li>
                            <li>• Crop scan history and AI analysis results</li>
                            <li>• Alert and notification history</li>
                            <li>• Farm and profile settings</li>
                            <li>• App preferences and customizations</li>
                        </ul>
                    </div>

                    <div class="form-group">
                        <label class="form-label text-red-700">Type "DELETE" to confirm:</label>
                        <input type="text" class="form-input" id="delete-confirmation" placeholder="DELETE">
                    </div>

                    <div class="flex space-x-3">
                        <button class="btn-secondary flex-1 close-modal">Cancel</button>
                        <button class="bg-red-500 text-white font-semibold py-3 px-6 rounded-lg flex-1" onclick="SettingsScreen.confirmClearData()">
                            Clear Data
                        </button>
                    </div>
                </div>
            </div>
        `;

        this.showModal(modal, content);
    },

    showHelp() {
        const modal = document.getElementById('settings-modal');
        const content = document.getElementById('settings-modal-content');

        content.innerHTML = `
            <div class="p-6">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-lg font-semibold">Help & Support</h3>
                    <button class="close-modal text-gray-500">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <div class="space-y-4">
                    <div class="space-y-3">
                        <button class="w-full p-3 bg-gray-50 rounded-lg text-left hover:bg-gray-100 transition-colors">
                            <div class="flex items-center">
                                <i class="fas fa-question-circle text-blue-500 mr-3"></i>
                                <div>
                                    <div class="font-medium">Frequently Asked Questions</div>
                                    <div class="text-sm text-gray-600">Common questions and answers</div>
                                </div>
                            </div>
                        </button>

                        <button class="w-full p-3 bg-gray-50 rounded-lg text-left hover:bg-gray-100 transition-colors">
                            <div class="flex items-center">
                                <i class="fas fa-book text-green-500 mr-3"></i>
                                <div>
                                    <div class="font-medium">User Guide</div>
                                    <div class="text-sm text-gray-600">Step-by-step tutorials</div>
                                </div>
                            </div>
                        </button>

                        <button class="w-full p-3 bg-gray-50 rounded-lg text-left hover:bg-gray-100 transition-colors">
                            <div class="flex items-center">
                                <i class="fas fa-video text-purple-500 mr-3"></i>
                                <div>
                                    <div class="font-medium">Video Tutorials</div>
                                    <div class="text-sm text-gray-600">Learn with video guides</div>
                                </div>
                            </div>
                        </button>

                        <button class="w-full p-3 bg-gray-50 rounded-lg text-left hover:bg-gray-100 transition-colors">
                            <div class="flex items-center">
                                <i class="fas fa-envelope text-orange-500 mr-3"></i>
                                <div>
                                    <div class="font-medium">Contact Support</div>
                                    <div class="text-sm text-gray-600">Get help from our team</div>
                                </div>
                            </div>
                        </button>
                    </div>

                    <div class="pt-4 border-t border-gray-200">
                        <div class="text-center text-gray-600">
                            <p class="text-sm mb-2">Need immediate help?</p>
                            <div class="flex space-x-4 justify-center">
                                <button class="text-blue-500 font-medium text-sm">
                                    <i class="fas fa-phone mr-1"></i>
                                    Call Support
                                </button>
                                <button class="text-green-500 font-medium text-sm">
                                    <i class="fab fa-whatsapp mr-1"></i>
                                    WhatsApp
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.showModal(modal, content);
    },

    showAbout() {
        const modal = document.getElementById('settings-modal');
        const content = document.getElementById('settings-modal-content');

        content.innerHTML = `
            <div class="p-6 text-center">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-lg font-semibold">About FarmScan</h3>
                    <button class="close-modal text-gray-500">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <div class="space-y-6">
                    <div>
                        <div class="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                            <i class="fas fa-seedling text-white text-3xl"></i>
                        </div>
                        <h4 class="text-xl font-bold text-gray-800">FarmScan</h4>
                        <p class="text-sm text-gray-600">Smart Crop Protection System</p>
                    </div>

                    <div class="text-sm text-gray-600 space-y-2">
                        <p><strong>Version:</strong> 2.0.1</p>
                        <p><strong>Build:</strong> 20241221</p>
                        <p><strong>Platform:</strong> Progressive Web App</p>
                    </div>

                    <div class="text-center">
                        <p class="text-sm text-gray-700 mb-4">
                            Empowering farmers with AI-powered crop monitoring, soil analysis, and smart alerts for better harvest outcomes.
                        </p>
                        
                        <div class="space-y-2 text-xs text-gray-500">
                            <p>© 2024 FarmScan. All rights reserved.</p>
                            <div class="flex justify-center space-x-4">
                                <button class="text-blue-500">Privacy Policy</button>
                                <button class="text-blue-500">Terms of Service</button>
                            </div>
                        </div>
                    </div>

                    <div class="pt-4 border-t border-gray-200">
                        <p class="text-sm text-gray-600 mb-3">
                            Made with ❤️ for farmers worldwide
                        </p>
                        <div class="flex justify-center space-x-4">
                            <button class="text-blue-500">
                                <i class="fab fa-twitter"></i>
                            </button>
                            <button class="text-blue-600">
                                <i class="fab fa-facebook"></i>
                            </button>
                            <button class="text-green-500">
                                <i class="fab fa-whatsapp"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.showModal(modal, content);
    },

    showFeedback() {
        const modal = document.getElementById('settings-modal');
        const content = document.getElementById('settings-modal-content');

        content.innerHTML = `
            <div class="p-6">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-lg font-semibold">Send Feedback</h3>
                    <button class="close-modal text-gray-500">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <form class="space-y-4">
                    <div class="form-group">
                        <label class="form-label">Feedback Type</label>
                        <select class="form-select">
                            <option>Feature Request</option>
                            <option>Bug Report</option>
                            <option>General Feedback</option>
                            <option>Compliment</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Rating</label>
                        <div class="flex space-x-1">
                            ${Array.from({length: 5}, (_, i) => `
                                <button type="button" class="star-rating text-2xl text-gray-300 hover:text-yellow-400" data-rating="${i + 1}">
                                    <i class="fas fa-star"></i>
                                </button>
                            `).join('')}
                        </div>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Your Feedback</label>
                        <textarea class="form-input" rows="4" placeholder="Tell us what you think about FarmScan..."></textarea>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Email (Optional)</label>
                        <input type="email" class="form-input" placeholder="your@email.com">
                    </div>

                    <button type="submit" class="btn-primary w-full">
                        <i class="fas fa-paper-plane mr-2"></i>
                        Send Feedback
                    </button>
                </form>
            </div>
        `;

        // Add star rating functionality
        content.querySelectorAll('.star-rating').forEach((star, index) => {
            star.addEventListener('click', () => {
                content.querySelectorAll('.star-rating').forEach((s, i) => {
                    if (i <= index) {
                        s.classList.remove('text-gray-300');
                        s.classList.add('text-yellow-400');
                    } else {
                        s.classList.remove('text-yellow-400');
                        s.classList.add('text-gray-300');
                    }
                });
            });
        });

        this.showModal(modal, content);
    },

    showModal(modal, content) {
        modal.classList.remove('hidden');
        
        // Add close functionality
        const closeBtn = content.querySelector('.close-modal');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.classList.add('hidden');
            });
        }
    },

    toggleNotifications(enabled) {
        const settings = JSON.parse(localStorage.getItem('farmscan_app_settings') || '{}');
        settings.notifications = enabled;
        localStorage.setItem('farmscan_app_settings', JSON.stringify(settings));

        if (enabled) {
            this.requestNotificationPermission();
        }
        
        window.app.showToast(enabled ? 'Notifications enabled' : 'Notifications disabled', 'info');
    },

    toggleDarkMode(enabled) {
        const settings = JSON.parse(localStorage.getItem('farmscan_app_settings') || '{}');
        settings.darkMode = enabled;
        localStorage.setItem('farmscan_app_settings', JSON.stringify(settings));

        // Apply dark mode (simplified implementation)
        if (enabled) {
            document.body.classList.add('dark-mode');
            window.app.showToast('Dark mode enabled', 'info');
        } else {
            document.body.classList.remove('dark-mode');
            window.app.showToast('Light mode enabled', 'info');
        }
    },

    requestNotificationPermission() {
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    window.app.showToast('Notification permission granted', 'success');
                } else {
                    window.app.showToast('Notification permission denied', 'warning');
                }
            });
        }
    },

    confirmClearData() {
        const confirmation = document.getElementById('delete-confirmation').value;
        if (confirmation === 'DELETE') {
            // Clear all app data
            localStorage.clear();
            
            window.app.showToast('All data cleared successfully', 'success');
            
            // Reload the app
            setTimeout(() => {
                window.location.reload();
            }, 1500);
        } else {
            window.app.showToast('Please type "DELETE" to confirm', 'error');
        }
    }
};

// CSS for settings screen
const settingsCSS = `
.setting-item {
    @apply w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-gray-100;
}

.setting-item:last-child {
    @apply border-b-0;
}
`;

// Add CSS if not already added
if (!document.querySelector('#settings-styles')) {
    const style = document.createElement('style');
    style.id = 'settings-styles';
    style.textContent = settingsCSS;
    document.head.appendChild(style);
}