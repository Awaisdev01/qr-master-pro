// Admin Panel JavaScript
class AdminPanel {
    constructor() {
        this.initializeAdmin();
        this.loadSettings();
        this.loadAnalytics();
        this.setupEventListeners();
        this.startRealTimeUpdates();
    }

    initializeAdmin() {
        console.log('Admin Panel initialized');
        this.settings = this.getSettings();
        this.analytics = this.getAnalytics();
        this.logs = this.getLogs();
    }

    // Settings Management
    getSettings() {
        const defaultSettings = {
            defaultTheme: 'auto',
            primaryColor: '#007cff',
            accentColor: '#28a745',
            defaultSize: 200,
            defaultFormat: 'png',
            defaultErrorLevel: 'M',
            enableAnalytics: true,
            autoSaveSettings: true,
            showAdvancedOptions: false,
            // SEO Settings
            siteTitle: 'QR Code Generator & Scanner Tool - Free Online QR Code Creator',
            siteTitleSeparator: ' - ',
            siteDescription: 'Create professional QR codes instantly with our free online generator supporting 50+ types including URLs, text, emails, phone numbers, WiFi credentials, social media, and payment methods.',
            siteKeywords: 'QR code generator, QR scanner, free QR code, online QR tool, QR code creator',
            siteAuthor: 'QR Code Tool',
            ogTitle: 'QR Code Generator & Scanner Tool',
            ogDescription: 'Free online QR code generator and scanner supporting 50+ QR code types',
            ogImage: '',
            ogType: 'website',
            ogSiteName: 'QR Tool',
            twitterCard: 'summary_large_image',
            twitterSite: '',
            twitterCreator: '',
            twitterTitle: 'QR Code Generator & Scanner Tool',
            twitterDescription: 'Free online QR code generator and scanner supporting 50+ QR code types',
            schemaType: 'WebApplication',
            schemaName: 'QR Tool',
            schemaDescription: 'Free online QR code generator and scanner',
            schemaCategory: 'UtilityApplication',
            schemaOperatingSystem: 'Web Browser',
            robotsMeta: 'index, follow',
            canonicalURL: '',
            hreflangDefault: 'en',
            enableSitemap: true,
            enableRobotsTxt: true,
            // Page Settings
            pages: {
                index: {
                    title: 'QR Code Generator & Scanner Tool - Free Online QR Code Creator',
                    description: 'Create professional QR codes instantly with our free online generator supporting 50+ types.',
                    keywords: 'QR code generator, QR scanner, free QR code, online QR tool',
                    slug: '',
                    published: true,
                    template: 'default',
                    layout: 'standard',
                    breadcrumbs: false,
                    lastModified: true,
                    author: 'QR Tool Team',
                    category: 'main',
                    priority: '1.0',
                    frequency: 'weekly',
                    content: 'Welcome to the home page content editor. This is where you can edit the main content that appears on your homepage.\n\nYou can add sections like:\n\n## Featured Services\n- QR Code Generation\n- QR Code Scanning\n- Multiple Download Formats\n\n## Benefits\n- Free to use\n- No registration required\n- Privacy focused\n- Mobile optimized\n\nEdit this content to match your site\'s needs!'
                },
                about: {
                    title: 'About QR Tool - Free QR Code Generator & Scanner',
                    description: 'Learn about QR Tool, our mission to provide free, secure, and easy-to-use QR code generation and scanning.',
                    keywords: 'about QR tool, QR code generator about, online QR tool information',
                    slug: 'about',
                    published: true,
                    template: 'default',
                    layout: 'standard',
                    breadcrumbs: true,
                    lastModified: true,
                    author: 'QR Tool Team',
                    category: 'main',
                    priority: '0.8',
                    frequency: 'monthly',
                    content: '# About QR Tool\n\nWelcome to QR Tool, your trusted companion for all QR code needs. We provide a comprehensive, free, and secure platform for generating and scanning QR codes.\n\n## Our Mission\n\nOur mission is to make QR code technology accessible to everyone. Whether you\'re a business owner, student, or everyday user, our tool simplifies the process of creating and reading QR codes.\n\n## Key Features\n\n- **50+ QR Code Types**: From simple URLs to complex vCards\n- **Instant Generation**: Create QR codes in seconds\n- **High Security**: 100% client-side processing\n- **Multiple Formats**: Download as PNG, JPG, SVG, or PDF\n- **Mobile Optimized**: Works perfectly on all devices\n\n## Why Choose QR Tool?\n\n- ✅ **Free Forever**: No hidden costs or premium restrictions\n- ✅ **Privacy First**: Your data never leaves your device\n- ✅ **No Registration**: Start using immediately\n- ✅ **Professional Quality**: High-resolution outputs\n- ✅ **Regular Updates**: Continuously improving features\n\n## Contact Us\n\nHave questions or suggestions? We\'d love to hear from you!'
                },
                privacy: {
                    title: 'Privacy Policy - QR Tool',
                    description: 'Read our privacy policy to understand how we protect your data and ensure your privacy while using QR Tool.',
                    keywords: 'privacy policy, data protection, QR tool privacy, user privacy',
                    slug: 'privacy-policy',
                    published: true,
                    template: 'default',
                    layout: 'standard',
                    breadcrumbs: true,
                    lastModified: true,
                    author: 'QR Tool Legal Team',
                    category: 'legal',
                    priority: '0.6',
                    frequency: 'yearly',
                    content: '# Privacy Policy\n\n**Last Updated:** August 22, 2025\n\n## Our Commitment to Privacy\n\nAt QR Tool, your privacy is our top priority. This privacy policy explains how we handle your information when you use our QR code generation and scanning services.\n\n## Information We DON\'T Collect\n\n- **QR Code Content**: All QR code generation happens in your browser. We never see or store your QR code data.\n- **Personal Information**: We don\'t require registration or collect personal details.\n- **Uploaded Images**: Scanner images are processed locally and never transmitted.\n- **Generated Codes**: QR codes are created client-side and never stored on our servers.\n\n## Information We May Collect\n\n- **Anonymous Analytics**: Basic usage statistics to improve our service\n- **Technical Data**: Browser type, device information for optimization\n- **Error Reports**: Crash data to fix bugs (no personal content included)\n\n## How We Protect Your Privacy\n\n### Client-Side Processing\n- All QR code operations happen in your browser\n- No data transmission to our servers during QR generation\n- Your content never leaves your device\n\n### No Tracking\n- We don\'t use tracking cookies\n- No cross-site tracking\n- No behavioral profiling\n\n### Secure Connection\n- All communications use HTTPS encryption\n- Secure data transmission protocols\n\n## Third-Party Services\n\nWe may use:\n- **Analytics Services**: For understanding usage patterns (anonymized)\n- **CDN Services**: For faster loading (no data collection)\n\n## Your Rights\n\nSince we don\'t collect personal data, there\'s nothing to:\n- Delete\n- Export\n- Modify\n- Access\n\n## Children\'s Privacy\n\nOur service doesn\'t knowingly collect information from children under 13.\n\n## Contact Us\n\nQuestions about this privacy policy? Contact us through our website.\n\n## Changes to This Policy\n\nWe\'ll update this policy as needed. Check back periodically for changes.'
                },
                terms: {
                    title: 'Terms of Service - QR Tool',
                    description: 'Read our terms of service to understand the rules and guidelines for using QR Tool services.',
                    keywords: 'terms of service, terms and conditions, QR tool terms, usage terms',
                    slug: 'terms-of-service',
                    published: true,
                    template: 'default',
                    layout: 'standard',
                    breadcrumbs: true,
                    lastModified: true,
                    author: 'QR Tool Legal Team',
                    category: 'legal',
                    priority: '0.6',
                    frequency: 'yearly',
                    content: '# Terms of Service\n\n**Effective Date:** August 22, 2025\n\n## 1. Acceptance of Terms\n\nBy accessing and using QR Tool, you accept and agree to be bound by the terms and provision of this agreement.\n\n## 2. Service Description\n\nQR Tool provides free online QR code generation and scanning services. Our service operates entirely client-side, ensuring your privacy and data security.\n\n## 3. Permitted Use\n\nYou may use our service for:\n- Creating QR codes for legitimate purposes\n- Scanning QR codes from various sources\n- Downloading generated QR codes in multiple formats\n- Sharing QR codes with others\n\n## 4. Prohibited Use\n\nYou may NOT use our service for:\n- Creating QR codes linking to malicious content\n- Generating codes for illegal activities\n- Attempting to hack or disrupt the service\n- Violating any applicable laws or regulations\n\n## 5. Privacy and Data\n\n- All QR code generation happens in your browser\n- We do not store or transmit your QR code data\n- No personal information is required to use our service\n- We may use analytics to improve user experience\n\n## 6. Limitation of Liability\n\nQR Tool is provided "as is" without any warranties. We are not responsible for any damages arising from the use of our service.\n\n## 7. Changes to Terms\n\nWe reserve the right to modify these terms at any time. Changes will be effective immediately upon posting.\n\n## 8. Contact Information\n\nFor questions about these terms, please contact us through our website.\n\nLast updated: August 22, 2025'
                },
                cookie: {
                    title: 'Cookie Policy - QR Tool',
                    description: 'Learn about our cookie policy and how we use cookies to improve your experience on QR Tool.',
                    keywords: 'cookie policy, cookies, QR tool cookies, website cookies',
                    slug: 'cookie-policy',
                    published: true,
                    template: 'default',
                    layout: 'standard',
                    breadcrumbs: true,
                    lastModified: true,
                    author: 'QR Tool Legal Team',
                    category: 'legal',
                    priority: '0.4',
                    frequency: 'yearly',
                    content: ''
                },
                disclaimer: {
                    title: 'Disclaimer - QR Tool',
                    description: 'Read our disclaimer to understand the limitations and responsibilities regarding QR Tool usage.',
                    keywords: 'disclaimer, QR tool disclaimer, limitations, responsibilities',
                    slug: 'disclaimer',
                    published: true,
                    template: 'default',
                    layout: 'standard',
                    breadcrumbs: true,
                    lastModified: true,
                    author: 'QR Tool Legal Team',
                    category: 'legal',
                    priority: '0.4',
                    frequency: 'yearly',
                    content: ''
                }
            },
            currentPage: '',
            pageHistory: []
        };

        const saved = localStorage.getItem('admin_settings');
        return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
    }

    updateSetting(key, value) {
        this.settings[key] = value;
        
        if (this.settings.autoSaveSettings) {
            this.saveSettings();
        }
        
        this.applySettings();
        this.logActivity('settings', `Setting '${key}' updated to '${value}'`);
        
        // Update SEO analysis if it's an SEO setting
        if (key.startsWith('site') || key.startsWith('og') || key.startsWith('twitter') || key.startsWith('schema')) {
            this.updateSEOAnalysis();
        }
        
        // Show confirmation
        this.showNotification(`Setting '${key}' updated successfully`, 'success');
    }

    updateSEOAnalysis() {
        // Title length check
        const titleLength = this.settings.siteTitle ? this.settings.siteTitle.length : 0;
        document.getElementById('titleLengthCheck').textContent = `${titleLength} characters`;
        document.getElementById('titleLengthStatus').textContent = titleLength >= 30 && titleLength <= 60 ? '✅' : '⚠️';

        // Description length check
        const descLength = this.settings.siteDescription ? this.settings.siteDescription.length : 0;
        document.getElementById('descLengthCheck').textContent = `${descLength} characters`;
        document.getElementById('descLengthStatus').textContent = descLength >= 120 && descLength <= 160 ? '✅' : '⚠️';

        // Open Graph completeness
        const ogComplete = this.settings.ogTitle && this.settings.ogDescription && this.settings.ogType;
        document.getElementById('ogCompleteCheck').textContent = ogComplete ? 'Complete' : 'Incomplete';
        document.getElementById('ogCompleteStatus').textContent = ogComplete ? '✅' : '❌';

        // Twitter Cards completeness
        const twitterComplete = this.settings.twitterCard && this.settings.twitterTitle && this.settings.twitterDescription;
        document.getElementById('twitterCompleteCheck').textContent = twitterComplete ? 'Complete' : 'Incomplete';
        document.getElementById('twitterCompleteStatus').textContent = twitterComplete ? '✅' : '❌';

        // Schema markup completeness
        const schemaComplete = this.settings.schemaType && this.settings.schemaName && this.settings.schemaDescription;
        document.getElementById('schemaCompleteCheck').textContent = schemaComplete ? 'Complete' : 'Incomplete';
        document.getElementById('schemaCompleteStatus').textContent = schemaComplete ? '✅' : '❌';
    }

    saveSettings() {
        localStorage.setItem('admin_settings', JSON.stringify(this.settings));
    }

    applySettings() {
        // Apply theme
        if (this.settings.defaultTheme !== 'auto') {
            document.documentElement.setAttribute('data-theme', this.settings.defaultTheme);
        }

        // Apply custom colors
        document.documentElement.style.setProperty('--primary-color', this.settings.primaryColor);
        document.documentElement.style.setProperty('--accent-color', this.settings.accentColor);
    }

    loadSettings() {
        // Populate form fields with current settings
        Object.keys(this.settings).forEach(key => {
            const element = document.getElementById(key);
            if (element) {
                if (element.type === 'checkbox') {
                    element.checked = this.settings[key];
                } else {
                    element.value = this.settings[key];
                }
            }
        });

        this.applySettings();
        
        // Update SEO analysis on load
        setTimeout(() => {
            this.updateSEOAnalysis();
            this.initializePageEditor();
        }, 100);
    }

    initializePageEditor() {
        // Add a small delay to ensure DOM is fully loaded
        setTimeout(() => {
            const contentArea = document.getElementById('pageContent');
            if (contentArea) {
                contentArea.addEventListener('input', () => {
                    this.updateContentStats();
                    this.autoSaveContent();
                });
                console.log('Page editor initialized successfully');
            } else {
                console.warn('Page content editor not found during initialization');
            }
        }, 200);
    }

    updateContentStats() {
        const contentElement = document.getElementById('pageContent');
        const lengthElement = document.getElementById('contentLength');
        const wordsElement = document.getElementById('contentWords');
        
        if (!contentElement || !lengthElement || !wordsElement) return;
        
        const content = contentElement.value || '';
        const charCount = content.length;
        const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
        
        lengthElement.textContent = `${charCount} characters`;
        wordsElement.textContent = `${wordCount} words`;
    }

    autoSaveContent() {
        if (this.settings.currentPage && this.settings.autoSaveSettings) {
            clearTimeout(this.autoSaveTimeout);
            this.autoSaveTimeout = setTimeout(() => {
                this.savePageContent();
                document.getElementById('lastSaved').textContent = `Saved at ${new Date().toLocaleTimeString()}`;
            }, 2000);
        }
    }

    savePageContent() {
        const currentPage = this.settings.currentPage;
        if (!currentPage) return;

        const content = document.getElementById('pageContent').value;
        this.settings.pages[currentPage].content = content;
        this.settings.pages[currentPage].lastModified = new Date().toISOString();
        
        this.saveSettings();
        this.logActivity('pages', `Page '${currentPage}' content saved`);
    }

    // Analytics Management
    getAnalytics() {
        const defaultAnalytics = {
            totalQRCodes: 0,
            totalScans: 0,
            totalDownloads: 0,
            uniqueVisitors: 0,
            qrTypes: {},
            downloadFormats: {},
            dailyStats: {}
        };

        const saved = localStorage.getItem('qr_analytics');
        return saved ? { ...defaultAnalytics, ...JSON.parse(saved) } : defaultAnalytics;
    }

    updateAnalytics(type, data) {
        if (!this.settings.enableAnalytics) return;

        const today = new Date().toISOString().split('T')[0];
        
        switch (type) {
            case 'qr_generated':
                this.analytics.totalQRCodes++;
                this.analytics.qrTypes[data.qrType] = (this.analytics.qrTypes[data.qrType] || 0) + 1;
                break;
            case 'qr_scanned':
                this.analytics.totalScans++;
                break;
            case 'qr_downloaded':
                this.analytics.totalDownloads++;
                this.analytics.downloadFormats[data.format] = (this.analytics.downloadFormats[data.format] || 0) + 1;
                break;
            case 'visitor':
                this.analytics.uniqueVisitors++;
                break;
        }

        // Update daily stats
        if (!this.analytics.dailyStats[today]) {
            this.analytics.dailyStats[today] = { generated: 0, scanned: 0, downloaded: 0 };
        }

        if (type === 'qr_generated') this.analytics.dailyStats[today].generated++;
        if (type === 'qr_scanned') this.analytics.dailyStats[today].scanned++;
        if (type === 'qr_downloaded') this.analytics.dailyStats[today].downloaded++;

        this.saveAnalytics();
        this.updateDashboard();
    }

    saveAnalytics() {
        localStorage.setItem('qr_analytics', JSON.stringify(this.analytics));
    }

    loadAnalytics() {
        this.updateDashboard();
        this.updateAnalyticsCharts();
        this.updatePopularTypes();
        this.updateDownloadStats();
    }

    updateDashboard() {
        // Update stat cards
        document.getElementById('totalQRCodes').textContent = this.analytics.totalQRCodes.toLocaleString();
        document.getElementById('totalScans').textContent = this.analytics.totalScans.toLocaleString();
        document.getElementById('totalDownloads').textContent = this.analytics.totalDownloads.toLocaleString();
        document.getElementById('uniqueVisitors').textContent = this.analytics.uniqueVisitors.toLocaleString();
        
        // Update system status
        this.updateSystemStatus();
    }

    updateSystemStatus() {
        // Check QR generation capability
        const qrGenStatus = typeof QRCode !== 'undefined';
        document.getElementById('qrGenStatus').textContent = qrGenStatus ? 'Online' : 'Offline';
        document.getElementById('qrGenStatus').className = qrGenStatus ? 'status-value online' : 'status-value offline';

        // Check scanner capability
        const scannerStatus = typeof jsQR !== 'undefined';
        document.getElementById('scannerStatus').textContent = scannerStatus ? 'Online' : 'Offline';
        document.getElementById('scannerStatus').className = scannerStatus ? 'status-value online' : 'status-value offline';

        // Check local storage
        const storageAvailable = typeof Storage !== 'undefined';
        document.getElementById('storageStatus').textContent = storageAvailable ? 'Available' : 'Unavailable';
        document.getElementById('storageStatus').className = storageAvailable ? 'status-value online' : 'status-value offline';

        // Check browser compatibility
        const browserCompatible = 'canvas' in document.createElement('canvas');
        document.getElementById('browserStatus').textContent = browserCompatible ? 'Compatible' : 'Incompatible';
        document.getElementById('browserStatus').className = browserCompatible ? 'status-value online' : 'status-value offline';
    }

    updateAnalyticsCharts() {
        // Simple chart implementation (can be enhanced with Chart.js)
        const canvas = document.getElementById('usageChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const dailyStats = this.analytics.dailyStats;
        const days = Object.keys(dailyStats).slice(-7); // Last 7 days

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw simple bar chart
        const barWidth = canvas.width / days.length;
        const maxValue = Math.max(...days.map(day => dailyStats[day].generated || 0));

        days.forEach((day, index) => {
            const value = dailyStats[day].generated || 0;
            const barHeight = (value / (maxValue || 1)) * (canvas.height - 40);
            
            ctx.fillStyle = '#007cff';
            ctx.fillRect(index * barWidth + 10, canvas.height - barHeight - 20, barWidth - 20, barHeight);
            
            // Draw day label
            ctx.fillStyle = '#666';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(day.split('-')[2], index * barWidth + barWidth/2, canvas.height - 5);
        });
    }

    updatePopularTypes() {
        const container = document.getElementById('popularTypes');
        if (!container) return;

        const types = Object.entries(this.analytics.qrTypes)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10);

        container.innerHTML = types.map(([type, count]) => `
            <div class="type-stat">
                <span class="type-name">${type}</span>
                <span class="type-count">${count}</span>
            </div>
        `).join('');
    }

    updateDownloadStats() {
        const container = document.getElementById('downloadStats');
        if (!container) return;

        const formats = Object.entries(this.analytics.downloadFormats);

        container.innerHTML = formats.map(([format, count]) => `
            <div class="format-stat">
                <span class="format-name">${format.toUpperCase()}</span>
                <span class="format-count">${count}</span>
            </div>
        `).join('');
    }

    // Logs Management
    getLogs() {
        const saved = localStorage.getItem('admin_logs');
        return saved ? JSON.parse(saved) : [];
    }

    logActivity(type, message) {
        const logEntry = {
            timestamp: new Date().toISOString(),
            type: type,
            message: message
        };

        this.logs.unshift(logEntry);
        
        // Keep only last 1000 entries
        if (this.logs.length > 1000) {
            this.logs = this.logs.slice(0, 1000);
        }

        localStorage.setItem('admin_logs', JSON.stringify(this.logs));
        this.updateLogsDisplay();
    }

    updateLogsDisplay(filter = 'all') {
        const container = document.getElementById('activityLogs');
        if (!container) return;

        let filteredLogs = this.logs;
        if (filter !== 'all') {
            filteredLogs = this.logs.filter(log => log.type === filter);
        }

        container.innerHTML = filteredLogs.slice(0, 100).map(log => `
            <div class="log-entry">
                <span class="log-time">${new Date(log.timestamp).toLocaleString()}</span>
                <span class="log-type ${log.type}">${log.type.toUpperCase()}</span>
                <span class="log-message">${log.message}</span>
            </div>
        `).join('');
    }

    // Event Listeners
    setupEventListeners() {
        // Check for existing analytics events from main app
        if (window.trackEvent) {
            const originalTrackEvent = window.trackEvent;
            window.trackEvent = (event, category, action) => {
                originalTrackEvent(event, category, action);
                this.updateAnalytics('qr_generated', { qrType: action });
            };
        }
    }

    startRealTimeUpdates() {
        // Update dashboard every 30 seconds
        setInterval(() => {
            this.updateDashboard();
        }, 30000);
    }

    // Utility Functions
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `admin-notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'times' : 'info'}"></i>
            <span>${message}</span>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Admin Panel Functions
function showAdminSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.admin-section').forEach(section => {
        section.classList.remove('active');
    });

    // Show selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Update navigation
    document.querySelectorAll('.admin-nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Find and activate the correct navigation button
    const activeBtn = document.querySelector(`[onclick="showAdminSection('${sectionId}')"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
    
    // Log section change
    if (typeof adminPanel !== 'undefined' && adminPanel) {
        adminPanel.logActivity('navigation', `Switched to ${sectionId} section`);
    }
}

function clearAllData() {
    if (confirm('Are you sure you want to clear all analytics data? This action cannot be undone.')) {
        localStorage.removeItem('qr_analytics');
        adminPanel.analytics = adminPanel.getAnalytics();
        adminPanel.updateDashboard();
        adminPanel.logActivity('maintenance', 'All analytics data cleared');
        adminPanel.showNotification('Analytics data cleared successfully', 'success');
    }
}

function exportSettings() {
    const settings = adminPanel.settings;
    const dataStr = JSON.stringify(settings, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'qr-tool-settings.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    adminPanel.logActivity('export', 'Settings exported');
    adminPanel.showNotification('Settings exported successfully', 'success');
}

function importSettings(input) {
    const file = input.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const settings = JSON.parse(e.target.result);
            adminPanel.settings = { ...adminPanel.settings, ...settings };
            adminPanel.saveSettings();
            adminPanel.loadSettings();
            adminPanel.logActivity('import', 'Settings imported');
            adminPanel.showNotification('Settings imported successfully', 'success');
        } catch (error) {
            adminPanel.showNotification('Invalid settings file', 'error');
        }
    };
    reader.readAsText(file);
}

function resetToDefaults() {
    if (confirm('Are you sure you want to reset all settings to defaults? This action cannot be undone.')) {
        localStorage.removeItem('admin_settings');
        adminPanel.settings = adminPanel.getSettings();
        adminPanel.loadSettings();
        adminPanel.logActivity('maintenance', 'Settings reset to defaults');
        adminPanel.showNotification('Settings reset to defaults', 'success');
    }
}

function exportAllData() {
    const data = {
        settings: adminPanel.settings,
        analytics: adminPanel.analytics,
        logs: adminPanel.logs,
        exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'qr-tool-backup.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    adminPanel.logActivity('export', 'Complete data backup exported');
    adminPanel.showNotification('Data exported successfully', 'success');
}

function clearAnalytics() {
    clearAllData();
}

function optimizeStorage() {
    // Clean up old logs
    adminPanel.logs = adminPanel.logs.slice(0, 500);
    localStorage.setItem('admin_logs', JSON.stringify(adminPanel.logs));
    
    // Clean up old daily stats (keep last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    Object.keys(adminPanel.analytics.dailyStats).forEach(date => {
        if (new Date(date) < thirtyDaysAgo) {
            delete adminPanel.analytics.dailyStats[date];
        }
    });
    
    adminPanel.saveAnalytics();
    adminPanel.logActivity('maintenance', 'Storage optimized');
    adminPanel.showNotification('Storage optimized successfully', 'success');
}

function generateSecurityReport() {
    const report = {
        timestamp: new Date().toISOString(),
        browserInfo: {
            userAgent: navigator.userAgent,
            platform: navigator.platform,
            language: navigator.language,
            cookieEnabled: navigator.cookieEnabled,
            onLine: navigator.onLine
        },
        securityFeatures: {
            https: location.protocol === 'https:',
            localStorageAvailable: typeof Storage !== 'undefined',
            canvasSupport: 'canvas' in document.createElement('canvas'),
            webrtcSupport: !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)
        },
        permissions: {
            camera: 'unknown',
            storage: typeof Storage !== 'undefined' ? 'granted' : 'denied'
        }
    };
    
    const dataStr = JSON.stringify(report, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', 'security-report.json');
    linkElement.click();
    
    adminPanel.logActivity('security', 'Security report generated');
    adminPanel.showNotification('Security report generated', 'success');
}

function checkPermissions() {
    const permissions = [];
    
    // Check storage permission
    if (typeof Storage !== 'undefined') {
        permissions.push('✅ Local Storage: Available');
    } else {
        permissions.push('❌ Local Storage: Not Available');
    }
    
    // Check canvas permission
    if ('canvas' in document.createElement('canvas')) {
        permissions.push('✅ Canvas API: Available');
    } else {
        permissions.push('❌ Canvas API: Not Available');
    }
    
    // Check file API
    if (window.File && window.FileReader && window.FileList && window.Blob) {
        permissions.push('✅ File API: Available');
    } else {
        permissions.push('❌ File API: Not Available');
    }
    
    alert('Browser Permissions Check:\n\n' + permissions.join('\n'));
    
    adminPanel.logActivity('security', 'Permissions check performed');
}

function validateSystem() {
    const validations = [];
    let allValid = true;
    
    // Check required libraries
    if (typeof QRCode !== 'undefined') {
        validations.push('✅ QR Code Library: Loaded');
    } else {
        validations.push('❌ QR Code Library: Missing');
        allValid = false;
    }
    
    if (typeof jsQR !== 'undefined') {
        validations.push('✅ QR Scanner Library: Loaded');
    } else {
        validations.push('❌ QR Scanner Library: Missing');
        allValid = false;
    }
    
    // Check DOM elements
    const requiredElements = ['qrType', 'qrData', 'generateBtn'];
    requiredElements.forEach(id => {
        if (document.getElementById(id)) {
            validations.push(`✅ Element #${id}: Found`);
        } else {
            validations.push(`❌ Element #${id}: Missing`);
            allValid = false;
        }
    });
    
    const status = allValid ? 'System validation passed!' : 'System validation found issues!';
    alert(status + '\n\n' + validations.join('\n'));
    
    adminPanel.logActivity('maintenance', `System validation ${allValid ? 'passed' : 'failed'}`);
}

function runDiagnostics() {
    const diagnostics = {
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        screenResolution: `${screen.width}x${screen.height}`,
        viewportSize: `${window.innerWidth}x${window.innerHeight}`,
        localStorage: {
            available: typeof Storage !== 'undefined',
            used: JSON.stringify(localStorage).length,
            capacity: 'Unknown'
        },
        performance: {
            memory: performance.memory ? {
                used: Math.round(performance.memory.usedJSHeapSize / 1048576) + ' MB',
                total: Math.round(performance.memory.totalJSHeapSize / 1048576) + ' MB',
                limit: Math.round(performance.memory.jsHeapSizeLimit / 1048576) + ' MB'
            } : 'Not available'
        }
    };
    
    console.log('System Diagnostics:', diagnostics);
    adminPanel.logActivity('maintenance', 'System diagnostics completed');
    adminPanel.showNotification('Diagnostics completed - check console for details', 'success');
}

function updateCache() {
    // Clear any cached data and reload resources
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.getRegistrations().then(function(registrations) {
            registrations.forEach(function(registration) {
                registration.update();
            });
        });
    }
    
    adminPanel.logActivity('maintenance', 'Cache updated');
    adminPanel.showNotification('Cache updated successfully', 'success');
}

function resetSystem() {
    if (confirm('Are you sure you want to reset the entire system? This will clear ALL data and settings.')) {
        // Clear all local storage
        localStorage.clear();
        
        // Reset admin panel
        location.reload();
        
        adminPanel.logActivity('maintenance', 'System reset performed');
    }
}

function filterLogs(filter) {
    adminPanel.updateLogsDisplay(filter);
}

function clearLogs() {
    if (confirm('Are you sure you want to clear all activity logs?')) {
        adminPanel.logs = [];
        localStorage.removeItem('admin_logs');
        adminPanel.updateLogsDisplay();
        adminPanel.showNotification('Activity logs cleared', 'success');
    }
}

function exportLogs() {
    const dataStr = JSON.stringify(adminPanel.logs, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', 'activity-logs.json');
    linkElement.click();
    
    adminPanel.logActivity('export', 'Activity logs exported');
    adminPanel.showNotification('Logs exported successfully', 'success');
}

// SEO-specific functions
function updateSEOSetting(key, value) {
    adminPanel.updateSetting(key, value);
}

function runSEOAnalysis() {
    adminPanel.updateSEOAnalysis();
    
    // Generate comprehensive SEO report
    const report = {
        titleOptimized: adminPanel.settings.siteTitle && adminPanel.settings.siteTitle.length >= 30 && adminPanel.settings.siteTitle.length <= 60,
        descriptionOptimized: adminPanel.settings.siteDescription && adminPanel.settings.siteDescription.length >= 120 && adminPanel.settings.siteDescription.length <= 160,
        openGraphComplete: adminPanel.settings.ogTitle && adminPanel.settings.ogDescription && adminPanel.settings.ogType,
        twitterCardsComplete: adminPanel.settings.twitterCard && adminPanel.settings.twitterTitle && adminPanel.settings.twitterDescription,
        schemaMarkupComplete: adminPanel.settings.schemaType && adminPanel.settings.schemaName && adminPanel.settings.schemaDescription,
        technicalSEO: {
            robotsMeta: adminPanel.settings.robotsMeta !== 'noindex, nofollow',
            canonicalURL: adminPanel.settings.canonicalURL !== '',
            sitemap: adminPanel.settings.enableSitemap,
            robotsTxt: adminPanel.settings.enableRobotsTxt
        }
    };
    
    const score = Object.values(report).filter(value => typeof value === 'boolean' ? value : Object.values(value).every(v => v)).length;
    const maxScore = Object.keys(report).length + Object.keys(report.technicalSEO).length - 1;
    const percentage = Math.round((score / maxScore) * 100);
    
    adminPanel.showNotification(`SEO Analysis Complete: ${percentage}% optimized`, percentage >= 80 ? 'success' : percentage >= 60 ? 'info' : 'error');
    adminPanel.logActivity('seo', `SEO analysis completed with ${percentage}% score`);
}

function generateMetaTags() {
    const settings = adminPanel.settings;
    
    const metaTags = `<!-- Basic Meta Tags -->
<title>${settings.siteTitle}</title>
<meta name="description" content="${settings.siteDescription}">
<meta name="keywords" content="${settings.siteKeywords}">
<meta name="author" content="${settings.siteAuthor}">
<meta name="robots" content="${settings.robotsMeta}">
${settings.canonicalURL ? `<link rel="canonical" href="${settings.canonicalURL}">` : ''}

<!-- Open Graph Meta Tags -->
<meta property="og:title" content="${settings.ogTitle}">
<meta property="og:description" content="${settings.ogDescription}">
<meta property="og:type" content="${settings.ogType}">
${settings.ogImage ? `<meta property="og:image" content="${settings.ogImage}">` : ''}
<meta property="og:site_name" content="${settings.ogSiteName}">

<!-- Twitter Card Meta Tags -->
<meta name="twitter:card" content="${settings.twitterCard}">
<meta name="twitter:title" content="${settings.twitterTitle}">
<meta name="twitter:description" content="${settings.twitterDescription}">
${settings.twitterSite ? `<meta name="twitter:site" content="${settings.twitterSite}">` : ''}
${settings.twitterCreator ? `<meta name="twitter:creator" content="${settings.twitterCreator}">` : ''}

<!-- Schema Markup -->
<script type="application/ld+json">
{
    "@context": "https://schema.org",
    "@type": "${settings.schemaType}",
    "name": "${settings.schemaName}",
    "description": "${settings.schemaDescription}",
    "applicationCategory": "${settings.schemaCategory}",
    "operatingSystem": "${settings.schemaOperatingSystem}"
}
</script>`;
    
    // Copy to clipboard
    navigator.clipboard.writeText(metaTags).then(() => {
        adminPanel.showNotification('Meta tags copied to clipboard!', 'success');
    }).catch(() => {
        // Fallback: show in modal or download
        const blob = new Blob([metaTags], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'meta-tags.html';
        link.click();
        URL.revokeObjectURL(url);
        adminPanel.showNotification('Meta tags downloaded as file', 'success');
    });
    
    adminPanel.logActivity('seo', 'Meta tags generated and copied');
}

function exportSEOSettings() {
    const seoSettings = {};
    Object.keys(adminPanel.settings).forEach(key => {
        if (key.startsWith('site') || key.startsWith('og') || key.startsWith('twitter') || 
            key.startsWith('schema') || key.startsWith('robots') || key.startsWith('canonical') || 
            key.startsWith('hreflang') || key.startsWith('enable')) {
            seoSettings[key] = adminPanel.settings[key];
        }
    });
    
    const dataStr = JSON.stringify(seoSettings, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'seo-settings.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    adminPanel.logActivity('export', 'SEO settings exported');
    adminPanel.showNotification('SEO settings exported successfully', 'success');
}

// Page Management Functions
function loadPageContent(pageId) {
    if (!pageId) {
        console.warn('No page ID provided to loadPageContent');
        return;
    }
    
    if (!adminPanel) {
        console.error('Admin panel not initialized');
        return;
    }
    
    console.log(`Loading page content for: ${pageId}`);
    
    adminPanel.settings.currentPage = pageId;
    const pageData = adminPanel.settings.pages[pageId];
    
    if (!pageData) {
        console.error(`Page data not found for: ${pageId}`);
        adminPanel.showNotification(`Page data not found for: ${pageId}`, 'error');
        return;
    }
    
    // Helper function to safely set element value
    const safeSetValue = (id, value) => {
        const element = document.getElementById(id);
        if (element) {
            if (element.type === 'checkbox') {
                element.checked = value || false;
            } else {
                element.value = value || '';
            }
            console.log(`Set ${id} to: ${value}`);
        } else {
            console.warn(`Element not found: ${id}`);
        }
    };
    
    // Load page meta information
    safeSetValue('pageTitle', pageData.title);
    safeSetValue('pageDescription', pageData.description);
    safeSetValue('pageKeywords', pageData.keywords);
    safeSetValue('pageSlug', pageData.slug);
    safeSetValue('pagePublished', pageData.published);
    safeSetValue('pageTemplate', pageData.template || 'default');
    safeSetValue('pageLayout', pageData.layout || 'standard');
    safeSetValue('showBreadcrumbs', pageData.breadcrumbs);
    safeSetValue('showLastModified', pageData.lastModified);
    safeSetValue('pageAuthor', pageData.author);
    safeSetValue('pageCategory', pageData.category || 'main');
    safeSetValue('pagePriority', pageData.priority || '0.8');
    safeSetValue('pageFrequency', pageData.frequency || 'monthly');
    safeSetValue('pageContent', pageData.content);
    
    adminPanel.updateContentStats();
    adminPanel.logActivity('pages', `Loaded page '${pageId}' for editing`);
    adminPanel.showNotification(`Page '${pageId}' loaded for editing`, 'success');
}

function updatePageMeta(field, value) {
    if (!adminPanel || !adminPanel.settings) return;
    
    const currentPage = adminPanel.settings.currentPage;
    if (!currentPage || !adminPanel.settings.pages[currentPage]) return;
    
    adminPanel.settings.pages[currentPage][field] = value;
    adminPanel.saveSettings();
    adminPanel.logActivity('pages', `Updated ${field} for page '${currentPage}'`);
}

function savePageContent() {
    if (!adminPanel) {
        console.error('Admin panel not initialized');
        return;
    }
    
    if (!adminPanel.settings.currentPage) {
        adminPanel.showNotification('Please select a page to save', 'warning');
        return;
    }
    
    console.log(`Saving content for page: ${adminPanel.settings.currentPage}`);
    adminPanel.savePageContent();
    adminPanel.showNotification('Page content saved successfully', 'success');
}

function previewPage() {
    const currentPage = adminPanel.settings.currentPage;
    if (!currentPage) {
        adminPanel.showNotification('Please select a page to preview', 'warning');
        return;
    }
    
    // Open page in new window for preview
    const pageUrl = currentPage === 'index' ? '/' : `/${currentPage}.php`;
    window.open(pageUrl, '_blank');
    adminPanel.logActivity('pages', `Previewed page '${currentPage}'`);
}

function insertText(before, after) {
    const textarea = document.getElementById('pageContent');
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = textarea.value.substring(start, end);
    
    const newText = before + selectedText + after;
    textarea.value = textarea.value.substring(0, start) + newText + textarea.value.substring(end);
    
    // Set cursor position
    const newCursorPos = start + before.length + selectedText.length;
    textarea.setSelectionRange(newCursorPos, newCursorPos);
    textarea.focus();
    
    adminPanel.updateContentStats();
}

function exportPageContent() {
    const currentPage = adminPanel.settings.currentPage;
    if (!currentPage) {
        adminPanel.showNotification('Please select a page to export', 'warning');
        return;
    }
    
    const pageData = adminPanel.settings.pages[currentPage];
    const exportData = {
        meta: {
            title: pageData.title,
            description: pageData.description,
            keywords: pageData.keywords,
            author: pageData.author,
            lastModified: pageData.lastModified
        },
        content: pageData.content
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `${currentPage}-content.json`;
    link.click();
    
    URL.revokeObjectURL(url);
    adminPanel.logActivity('pages', `Exported content for page '${currentPage}'`);
    adminPanel.showNotification('Page content exported successfully', 'success');
}

function importPageContent() {
    document.getElementById('contentImportFile').click();
}

function handleContentImport(input) {
    const file = input.files[0];
    if (!file) return;
    
    const currentPage = adminPanel.settings.currentPage;
    if (!currentPage) {
        adminPanel.showNotification('Please select a page first', 'warning');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const content = e.target.result;
            
            if (file.name.endsWith('.json')) {
                const data = JSON.parse(content);
                if (data.meta) {
                    // Import meta data
                    Object.keys(data.meta).forEach(key => {
                        if (adminPanel.settings.pages[currentPage][key] !== undefined) {
                            adminPanel.settings.pages[currentPage][key] = data.meta[key];
                        }
                    });
                }
                if (data.content) {
                    document.getElementById('pageContent').value = data.content;
                    adminPanel.settings.pages[currentPage].content = data.content;
                }
            } else {
                // Import as plain text content
                document.getElementById('pageContent').value = content;
                adminPanel.settings.pages[currentPage].content = content;
            }
            
            adminPanel.saveSettings();
            adminPanel.updateContentStats();
            loadPageContent(currentPage); // Refresh the form
            adminPanel.logActivity('pages', `Imported content for page '${currentPage}'`);
            adminPanel.showNotification('Content imported successfully', 'success');
        } catch (error) {
            adminPanel.showNotification('Failed to import content', 'error');
        }
    };
    
    reader.readAsText(file);
}

function duplicatePage() {
    const currentPage = adminPanel.settings.currentPage;
    if (!currentPage) {
        adminPanel.showNotification('Please select a page to duplicate', 'warning');
        return;
    }
    
    const newPageId = prompt('Enter new page ID:');
    if (!newPageId) return;
    
    if (adminPanel.settings.pages[newPageId]) {
        adminPanel.showNotification('Page ID already exists', 'error');
        return;
    }
    
    // Duplicate page data
    adminPanel.settings.pages[newPageId] = { ...adminPanel.settings.pages[currentPage] };
    adminPanel.settings.pages[newPageId].title += ' (Copy)';
    adminPanel.settings.pages[newPageId].slug = newPageId;
    adminPanel.settings.pages[newPageId].published = false;
    
    adminPanel.saveSettings();
    adminPanel.logActivity('pages', `Duplicated page '${currentPage}' as '${newPageId}'`);
    adminPanel.showNotification(`Page duplicated as '${newPageId}'`, 'success');
}

function resetPageContent() {
    if (!confirm('Are you sure you want to reset the page content? This will remove all current content.')) {
        return;
    }
    
    const currentPage = adminPanel.settings.currentPage;
    if (!currentPage) return;
    
    document.getElementById('pageContent').value = '';
    adminPanel.settings.pages[currentPage].content = '';
    adminPanel.saveSettings();
    adminPanel.updateContentStats();
    adminPanel.logActivity('pages', `Reset content for page '${currentPage}'`);
    adminPanel.showNotification('Page content reset', 'success');
}

function editPage(pageId) {
    document.getElementById('pageSelector').value = pageId;
    loadPageContent(pageId);
    
    // Switch to pages tab if not already active
    showAdminSection('pages');
    document.querySelectorAll('.admin-nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector('[onclick="showAdminSection(\'pages\')"]').classList.add('active');
}

function viewPage(pageId) {
    const pageUrl = pageId === 'index' ? '/' : `/${pageId}.php`;
    window.open(pageUrl, '_blank');
}

// Initialize Admin Panel
let adminPanel;
document.addEventListener('DOMContentLoaded', function() {
    try {
        adminPanel = new AdminPanel();
        console.log('Admin Panel initialized successfully');
        
        // Ensure the first section is visible
        setTimeout(() => {
            const dashboardSection = document.getElementById('dashboard');
            if (dashboardSection && !dashboardSection.classList.contains('active')) {
                showAdminSection('dashboard');
            }
        }, 100);
        
    } catch (error) {
        console.error('Failed to initialize Admin Panel:', error);
    }
});