// Profile Screen for FarmScan
window.ProfileScreen = {
    profileData: {},

    load() {
        const container = document.getElementById('profile-screen');
        
        container.innerHTML = `
            <div class="flex flex-col h-full bg-gray-50">
                <!-- Header -->
                <div class="bg-primary text-white p-4">
                    <div class="flex items-center">
                        <button onclick="window.app.navigateToScreen('dashboard')" class="mr-3">
                            <i class="fas fa-arrow-left text-xl"></i>
                        </button>
                        <div>
                            <h2 class="text-xl font-bold" data-translate="profile">${window.translator.getText('profile')}</h2>
                            <p class="text-sm opacity-80">Manage your information</p>
                        </div>
                    </div>
                </div>

                <div class="flex-1 overflow-y-auto">
                    <!-- Profile Header -->
                    <div class="bg-white p-6 border-b border-gray-200">
                        <div class="flex items-center">
                            <div class="relative">
                                <div id="profile-avatar" class="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">
                                    ${this.getInitials()}
                                </div>
                                <button id="change-avatar" class="absolute bottom-0 right-0 w-7 h-7 bg-white border border-gray-300 rounded-full flex items-center justify-center shadow-sm">
                                    <i class="fas fa-camera text-xs text-gray-600"></i>
                                </button>
                            </div>
                            <div class="ml-4 flex-1">
                                <h3 class="text-lg font-bold text-gray-800" id="profile-name">${this.getProfileData().name || 'Farmer Name'}</h3>
                                <p class="text-gray-600" id="profile-location">${this.getProfileData().location || 'Farm Location'}</p>
                                <div class="flex items-center mt-1">
                                    <span class="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">
                                        ${this.getProfileData().memberSince || 'New Member'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Quick Stats -->
                    <div class="bg-white p-4 border-b border-gray-200">
                        <div class="grid grid-cols-3 gap-4 text-center">
                            <div>
                                <div class="text-2xl font-bold text-primary">${this.getProfileData().totalScans || '0'}</div>
                                <div class="text-xs text-gray-600">Crop Scans</div>
                            </div>
                            <div>
                                <div class="text-2xl font-bold text-blue-600">${this.getProfileData().farmSize || '0'} acre</div>
                                <div class="text-xs text-gray-600">Farm Size</div>
                            </div>
                            <div>
                                <div class="text-2xl font-bold text-green-600">${this.getProfileData().experienceYears || '0'} yr</div>
                                <div class="text-xs text-gray-600">Experience</div>
                            </div>
                        </div>
                    </div>

                    <!-- Profile Form -->
                    <div class="bg-white p-6 mb-4">
                        <div class="flex items-center justify-between mb-4">
                            <h4 class="font-semibold text-gray-800">Personal Information</h4>
                            <button id="edit-profile-btn" class="text-primary font-medium text-sm">
                                <i class="fas fa-edit mr-1"></i>
                                Edit
                            </button>
                        </div>

                        <form id="profile-form" class="space-y-4">
                            <div class="form-group">
                                <label class="form-label" data-translate="farmer_name">${window.translator.getText('farmer_name')}</label>
                                <input type="text" id="farmer-name" class="form-input" value="${this.getProfileData().name || ''}" readonly>
                            </div>

                            <div class="form-group">
                                <label class="form-label" data-translate="contact_number">${window.translator.getText('contact_number')}</label>
                                <input type="tel" id="contact-number" class="form-input" value="${this.getProfileData().phone || ''}" readonly>
                            </div>

                            <div class="form-group">
                                <label class="form-label" data-translate="farm_location">${window.translator.getText('farm_location')}</label>
                                <input type="text" id="farm-location" class="form-input" value="${this.getProfileData().location || ''}" readonly>
                            </div>

                            <div class="form-group">
                                <label class="form-label" data-translate="farm_size">${window.translator.getText('farm_size')}</label>
                                <div class="flex space-x-2">
                                    <input type="number" id="farm-size" class="form-input flex-1" value="${this.getProfileData().farmSize || ''}" readonly>
                                    <select id="farm-size-unit" class="form-select w-24" disabled>
                                        <option value="acre" ${this.getProfileData().farmSizeUnit === 'acre' ? 'selected' : ''}>Acres</option>
                                        <option value="hectare" ${this.getProfileData().farmSizeUnit === 'hectare' ? 'selected' : ''}>Hectares</option>
                                    </select>
                                </div>
                            </div>

                            <div class="form-group">
                                <label class="form-label" data-translate="crop_type">${window.translator.getText('crop_type')}</label>
                                <select id="crop-type" class="form-select" disabled>
                                    <option value="">Select primary crop</option>
                                    <option value="rice" ${this.getProfileData().primaryCrop === 'rice' ? 'selected' : ''}>Rice</option>
                                    <option value="wheat" ${this.getProfileData().primaryCrop === 'wheat' ? 'selected' : ''}>Wheat</option>
                                    <option value="corn" ${this.getProfileData().primaryCrop === 'corn' ? 'selected' : ''}>Corn</option>
                                    <option value="cotton" ${this.getProfileData().primaryCrop === 'cotton' ? 'selected' : ''}>Cotton</option>
                                    <option value="sugarcane" ${this.getProfileData().primaryCrop === 'sugarcane' ? 'selected' : ''}>Sugarcane</option>
                                    <option value="vegetables" ${this.getProfileData().primaryCrop === 'vegetables' ? 'selected' : ''}>Vegetables</option>
                                    <option value="fruits" ${this.getProfileData().primaryCrop === 'fruits' ? 'selected' : ''}>Fruits</option>
                                    <option value="other" ${this.getProfileData().primaryCrop === 'other' ? 'selected' : ''}>Other</option>
                                </select>
                            </div>

                            <div class="form-group">
                                <label class="form-label">Years of Experience</label>
                                <input type="number" id="experience-years" class="form-input" value="${this.getProfileData().experienceYears || ''}" readonly>
                            </div>

                            <div class="form-group">
                                <label class="form-label">Farming Type</label>
                                <select id="farming-type" class="form-select" disabled>
                                    <option value="">Select farming type</option>
                                    <option value="organic" ${this.getProfileData().farmingType === 'organic' ? 'selected' : ''}>Organic</option>
                                    <option value="traditional" ${this.getProfileData().farmingType === 'traditional' ? 'selected' : ''}>Traditional</option>
                                    <option value="mixed" ${this.getProfileData().farmingType === 'mixed' ? 'selected' : ''}>Mixed</option>
                                    <option value="precision" ${this.getProfileData().farmingType === 'precision' ? 'selected' : ''}>Precision Agriculture</option>
                                </select>
                            </div>

                            <div id="form-actions" class="hidden pt-4">
                                <div class="flex space-x-3">
                                    <button type="button" id="cancel-edit" class="btn-secondary flex-1">Cancel</button>
                                    <button type="submit" class="btn-primary flex-1">
                                        <i class="fas fa-save mr-2"></i>
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>

                    <!-- Farm Details -->
                    <div class="bg-white p-6 mb-4">
                        <h4 class="font-semibold text-gray-800 mb-4">Farm Configuration</h4>
                        
                        <div class="space-y-4">
                            <div class="p-4 bg-gray-50 rounded-lg">
                                <div class="flex items-center justify-between mb-3">
                                    <h5 class="font-medium text-gray-800">Field Management</h5>
                                    <button class="text-primary text-sm font-medium" onclick="ProfileScreen.showFieldConfig()">
                                        Configure
                                    </button>
                                </div>
                                <div class="text-sm text-gray-600">
                                    <div class="flex justify-between">
                                        <span>Total Fields:</span>
                                        <span class="font-medium">${this.getProfileData().totalFields || 3}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span>Active Sensors:</span>
                                        <span class="font-medium text-green-600">${this.getProfileData().activeSensors || 8}</span>
                                    </div>
                                </div>
                            </div>

                            <div class="p-4 bg-gray-50 rounded-lg">
                                <div class="flex items-center justify-between mb-3">
                                    <h5 class="font-medium text-gray-800">Irrigation System</h5>
                                    <button class="text-primary text-sm font-medium" onclick="ProfileScreen.showIrrigationConfig()">
                                        Setup
                                    </button>
                                </div>
                                <div class="text-sm text-gray-600">
                                    <div class="flex justify-between">
                                        <span>System Type:</span>
                                        <span class="font-medium">${this.getProfileData().irrigationType || 'Manual'}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span>Water Source:</span>
                                        <span class="font-medium">${this.getProfileData().waterSource || 'Well'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Achievements -->
                    <div class="bg-white p-6 mb-4">
                        <h4 class="font-semibold text-gray-800 mb-4">Achievements</h4>
                        <div class="grid grid-cols-2 gap-3">
                            <div class="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                                <div class="flex items-center">
                                    <i class="fas fa-medal text-yellow-600 text-lg mr-2"></i>
                                    <div>
                                        <div class="font-medium text-yellow-800 text-sm">Early Adopter</div>
                                        <div class="text-xs text-yellow-600">First 100 users</div>
                                    </div>
                                </div>
                            </div>

                            <div class="p-3 bg-green-50 rounded-lg border border-green-200">
                                <div class="flex items-center">
                                    <i class="fas fa-seedling text-green-600 text-lg mr-2"></i>
                                    <div>
                                        <div class="font-medium text-green-800 text-sm">Eco Warrior</div>
                                        <div class="text-xs text-green-600">Organic farming</div>
                                    </div>
                                </div>
                            </div>

                            <div class="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <div class="flex items-center">
                                    <i class="fas fa-camera text-blue-600 text-lg mr-2"></i>
                                    <div>
                                        <div class="font-medium text-blue-800 text-sm">Scanner Pro</div>
                                        <div class="text-xs text-blue-600">50+ scans</div>
                                    </div>
                                </div>
                            </div>

                            <div class="p-3 bg-purple-50 rounded-lg border border-purple-200">
                                <div class="flex items-center">
                                    <i class="fas fa-chart-line text-purple-600 text-lg mr-2"></i>
                                    <div>
                                        <div class="font-medium text-purple-800 text-sm">Data Master</div>
                                        <div class="text-xs text-purple-600">Daily monitoring</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Account Actions -->
                    <div class="bg-white p-6 mb-4">
                        <h4 class="font-semibold text-gray-800 mb-4">Account Actions</h4>
                        <div class="space-y-3">
                            <button class="w-full p-3 text-left flex items-center justify-between bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors" onclick="ProfileScreen.shareProfile()">
                                <div class="flex items-center">
                                    <i class="fas fa-share text-blue-500 mr-3"></i>
                                    <span class="font-medium text-gray-800">Share Profile</span>
                                </div>
                                <i class="fas fa-chevron-right text-gray-400"></i>
                            </button>

                            <button class="w-full p-3 text-left flex items-center justify-between bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors" onclick="ProfileScreen.exportData()">
                                <div class="flex items-center">
                                    <i class="fas fa-download text-green-500 mr-3"></i>
                                    <span class="font-medium text-gray-800">Export Profile Data</span>
                                </div>
                                <i class="fas fa-chevron-right text-gray-400"></i>
                            </button>

                            <button class="w-full p-3 text-left flex items-center justify-between bg-red-50 rounded-lg hover:bg-red-100 transition-colors" onclick="ProfileScreen.deleteAccount()">
                                <div class="flex items-center">
                                    <i class="fas fa-trash text-red-500 mr-3"></i>
                                    <span class="font-medium text-red-700">Delete Account</span>
                                </div>
                                <i class="fas fa-chevron-right text-red-400"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Profile Image Modal -->
            <div id="profile-image-modal" class="hidden modal">
                <div class="modal-content max-w-sm w-full">
                    <div class="p-6">
                        <div class="flex items-center justify-between mb-4">
                            <h3 class="text-lg font-semibold">Change Profile Picture</h3>
                            <button class="close-modal text-gray-500">
                                <i class="fas fa-times"></i>
                            </button>
                        </div>

                        <div class="space-y-4">
                            <button class="w-full p-3 bg-gray-50 rounded-lg text-left hover:bg-gray-100 transition-colors">
                                <div class="flex items-center">
                                    <i class="fas fa-camera text-blue-500 mr-3"></i>
                                    <span>Take Photo</span>
                                </div>
                            </button>

                            <button class="w-full p-3 bg-gray-50 rounded-lg text-left hover:bg-gray-100 transition-colors">
                                <div class="flex items-center">
                                    <i class="fas fa-images text-green-500 mr-3"></i>
                                    <span>Choose from Gallery</span>
                                </div>
                            </button>

                            <button class="w-full p-3 bg-gray-50 rounded-lg text-left hover:bg-gray-100 transition-colors">
                                <div class="flex items-center">
                                    <i class="fas fa-user-circle text-purple-500 mr-3"></i>
                                    <span>Use Avatar</span>
                                </div>
                            </button>

                            <button class="w-full p-3 bg-red-50 rounded-lg text-left hover:bg-red-100 transition-colors">
                                <div class="flex items-center">
                                    <i class="fas fa-trash text-red-500 mr-3"></i>
                                    <span class="text-red-700">Remove Photo</span>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.setupEventListeners();
    },

    setupEventListeners() {
        // Edit profile button
        document.getElementById('edit-profile-btn').addEventListener('click', () => {
            this.enableEditMode();
        });

        // Cancel edit
        document.getElementById('cancel-edit').addEventListener('click', () => {
            this.disableEditMode();
        });

        // Form submission
        document.getElementById('profile-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveProfile();
        });

        // Change avatar
        document.getElementById('change-avatar').addEventListener('click', () => {
            this.showProfileImageModal();
        });

        // Modal close functionality
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.classList.add('hidden');
            }
        });
    },

    getProfileData() {
        if (Object.keys(this.profileData).length === 0) {
            this.profileData = JSON.parse(localStorage.getItem('FarmScan_profile_data') || '{}');
            
            // Set default values if empty
            if (Object.keys(this.profileData).length === 0) {
                this.profileData = {
                    name: 'Rajesh Kumar',
                    phone: '+91 98765 43210',
                    location: 'Bangalore Rural, Karnataka',
                    farmSize: '25',
                    farmSizeUnit: 'acre',
                    primaryCrop: 'rice',
                    experienceYears: '15',
                    farmingType: 'mixed',
                    memberSince: 'Member since Dec 2024',
                    totalScans: '47',
                    totalFields: '3',
                    activeSensors: '8',
                    irrigationType: 'Drip Irrigation',
                    waterSource: 'Borewell'
                };
                this.saveProfileData();
            }
        }
        return this.profileData;
    },

    saveProfileData() {
        localStorage.setItem('FarmScan_profile_data', JSON.stringify(this.profileData));
        window.app.saveUserData(this.profileData);
    },

    getInitials() {
        const name = this.getProfileData().name || 'Farmer';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    },

    enableEditMode() {
        // Enable all form inputs
        document.querySelectorAll('#profile-form input, #profile-form select').forEach(input => {
            input.removeAttribute('readonly');
            input.removeAttribute('disabled');
        });

        // Show form actions
        document.getElementById('form-actions').classList.remove('hidden');

        // Update edit button
        const editBtn = document.getElementById('edit-profile-btn');
        editBtn.innerHTML = '<i class="fas fa-times mr-1"></i>Cancel';
        editBtn.onclick = () => this.disableEditMode();
    },

    disableEditMode() {
        // Disable all form inputs
        document.querySelectorAll('#profile-form input, #profile-form select').forEach(input => {
            input.setAttribute('readonly', true);
            if (input.tagName === 'SELECT') {
                input.setAttribute('disabled', true);
            }
        });

        // Hide form actions
        document.getElementById('form-actions').classList.add('hidden');

        // Reset edit button
        const editBtn = document.getElementById('edit-profile-btn');
        editBtn.innerHTML = '<i class="fas fa-edit mr-1"></i>Edit';
        editBtn.onclick = () => this.enableEditMode();

        // Reset form values
        this.populateForm();
    },

    populateForm() {
        const data = this.getProfileData();
        document.getElementById('farmer-name').value = data.name || '';
        document.getElementById('contact-number').value = data.phone || '';
        document.getElementById('farm-location').value = data.location || '';
        document.getElementById('farm-size').value = data.farmSize || '';
        document.getElementById('farm-size-unit').value = data.farmSizeUnit || 'acre';
        document.getElementById('crop-type').value = data.primaryCrop || '';
        document.getElementById('experience-years').value = data.experienceYears || '';
        document.getElementById('farming-type').value = data.farmingType || '';
    },

    saveProfile() {
        // Get form data
        const formData = {
            name: document.getElementById('farmer-name').value,
            phone: document.getElementById('contact-number').value,
            location: document.getElementById('farm-location').value,
            farmSize: document.getElementById('farm-size').value,
            farmSizeUnit: document.getElementById('farm-size-unit').value,
            primaryCrop: document.getElementById('crop-type').value,
            experienceYears: document.getElementById('experience-years').value,
            farmingType: document.getElementById('farming-type').value
        };

        // Validate required fields
        if (!formData.name || !formData.phone || !formData.location) {
            window.app.showToast('Please fill all required fields', 'error');
            return;
        }

        // Update profile data
        this.profileData = { ...this.profileData, ...formData };
        this.saveProfileData();

        // Update UI
        document.getElementById('profile-name').textContent = formData.name;
        document.getElementById('profile-location').textContent = formData.location;

        // Update avatar initials
        document.getElementById('profile-avatar').textContent = this.getInitials();

        // Disable edit mode
        this.disableEditMode();

        window.app.showToast('Profile updated successfully', 'success');
    },

    showProfileImageModal() {
        const modal = document.getElementById('profile-image-modal');
        modal.classList.remove('hidden');

        // Add close functionality
        const closeBtn = modal.querySelector('.close-modal');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.classList.add('hidden');
            });
        }
    },

    showFieldConfig() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content max-w-md w-full">
                <div class="p-6">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-lg font-semibold">Field Configuration</h3>
                        <button class="close-modal text-gray-500">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>

                    <div class="space-y-4">
                        <div class="p-4 bg-gray-50 rounded-lg">
                            <div class="flex items-center justify-between mb-2">
                                <div class="font-medium text-gray-800">Field A - Rice</div>
                                <span class="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Active</span>
                            </div>
                            <div class="text-sm text-gray-600">
                                <div>Size: 8 acres</div>
                                <div>Sensors: 3 active</div>
                            </div>
                        </div>

                        <div class="p-4 bg-gray-50 rounded-lg">
                            <div class="flex items-center justify-between mb-2">
                                <div class="font-medium text-gray-800">Field B - Wheat</div>
                                <span class="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Active</span>
                            </div>
                            <div class="text-sm text-gray-600">
                                <div>Size: 10 acres</div>
                                <div>Sensors: 3 active</div>
                            </div>
                        </div>

                        <div class="p-4 bg-gray-50 rounded-lg">
                            <div class="flex items-center justify-between mb-2">
                                <div class="font-medium text-gray-800">Field C - Corn</div>
                                <span class="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Active</span>
                            </div>
                            <div class="text-sm text-gray-600">
                                <div>Size: 7 acres</div>
                                <div>Sensors: 2 active</div>
                            </div>
                        </div>

                        <button class="btn-primary w-full">
                            <i class="fas fa-plus mr-2"></i>
                            Add New Field
                        </button>
                    </div>
                </div>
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
    },

    showIrrigationConfig() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content max-w-sm w-full">
                <div class="p-6">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-lg font-semibold">Irrigation Setup</h3>
                        <button class="close-modal text-gray-500">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>

                    <form class="space-y-4">
                        <div class="form-group">
                            <label class="form-label">Irrigation Type</label>
                            <select class="form-select">
                                <option value="drip">Drip Irrigation</option>
                                <option value="sprinkler">Sprinkler System</option>
                                <option value="flood">Flood Irrigation</option>
                                <option value="manual">Manual Watering</option>
                            </select>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Water Source</label>
                            <select class="form-select">
                                <option value="borewell">Borewell</option>
                                <option value="canal">Canal Water</option>
                                <option value="river">River</option>
                                <option value="rainwater">Rainwater Harvesting</option>
                            </select>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Daily Water Capacity (Liters)</label>
                            <input type="number" class="form-input" placeholder="e.g., 5000">
                        </div>

                        <div class="form-group">
                            <label class="flex items-center">
                                <input type="checkbox" class="mr-3">
                                <span>Enable automatic irrigation based on soil moisture</span>
                            </label>
                        </div>

                        <button type="submit" class="btn-primary w-full">
                            Save Configuration
                        </button>
                    </form>
                </div>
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
    },

    shareProfile() {
        const profileData = this.getProfileData();
        const shareText = `${profileData.name} - Smart Farmer using VyuhaTech 2.0\n` +
                         `Farm: ${profileData.location}\n` +
                         `Experience: ${profileData.experienceYears} years\n` +
                         `Primary Crop: ${profileData.primaryCrop}`;

        if (navigator.share) {
            navigator.share({
                title: 'My FarmScan Profile',
                text: shareText,
                url: window.location.href
            });
        } else {
            navigator.clipboard.writeText(shareText);
            window.app.showToast('Profile information copied to clipboard', 'success');
        }
    },

    exportData() {
        const profileData = this.getProfileData();
        const exportData = {
            profile: profileData,
            exportDate: new Date().toISOString(),
            version: '2.0.1'
        };

        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `vyuhatech-profile-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        window.app.showToast('Profile data exported', 'success');
    },

    deleteAccount() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content max-w-sm w-full">
                <div class="p-6">
                    <div class="text-center">
                        <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i class="fas fa-exclamation-triangle text-red-500 text-2xl"></i>
                        </div>
                        <h3 class="text-lg font-semibold text-gray-800 mb-2">Delete Account?</h3>
                        <p class="text-gray-600 mb-6 text-sm">
                            This will permanently delete your account and all associated data. This action cannot be undone.
                        </p>
                        
                        <div class="space-y-3">
                            <button class="w-full bg-red-500 text-white font-semibold py-3 rounded-lg">
                                Yes, Delete Account
                            </button>
                            <button class="w-full btn-secondary close-modal">
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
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