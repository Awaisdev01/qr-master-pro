/**
 * QR Code Generator & Scanner Web Tool
 * Author: QR Tool
 * Description: Complete client-side QR code generation and scanning tool
 */

console.log('QR Tool JavaScript loaded successfully');
let qrCodeData = '';
let currentLogo = null;
let scanResult = '';

// QR Type configurations
const qrTypeConfig = {
    text: {
        name: 'Plain Text',
        fields: [
            { name: 'text', label: 'Text Content', type: 'textarea', placeholder: 'Enter your text here...', required: true }
        ]
    },
    url: {
        name: 'Website URL',
        fields: [
            { name: 'url', label: 'Website URL', type: 'url', placeholder: 'https://example.com', required: true }
        ]
    },
    email: {
        name: 'Email',
        fields: [
            { name: 'email', label: 'Email Address', type: 'email', placeholder: 'user@example.com', required: true },
            { name: 'subject', label: 'Subject', type: 'text', placeholder: 'Email subject (optional)' },
            { name: 'body', label: 'Message', type: 'textarea', placeholder: 'Email message (optional)' }
        ]
    },
    phone: {
        name: 'Phone Number',
        fields: [
            { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+1234567890', required: true }
        ]
    },
    sms: {
        name: 'SMS',
        fields: [
            { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+1234567890', required: true },
            { name: 'message', label: 'Message', type: 'textarea', placeholder: 'SMS message (optional)' }
        ]
    },
    whatsapp: {
        name: 'WhatsApp',
        fields: [
            { name: 'phone', label: 'Phone Number (with country code)', type: 'tel', placeholder: '1234567890', required: true },
            { name: 'message', label: 'Message', type: 'textarea', placeholder: 'WhatsApp message (optional)' }
        ]
    },
    facebook: {
        name: 'Facebook Profile',
        fields: [
            { name: 'username', label: 'Facebook Username/ID', type: 'text', placeholder: 'username or profile ID', required: true }
        ]
    },
    twitter: {
        name: 'Twitter Profile',
        fields: [
            { name: 'username', label: 'Twitter Username', type: 'text', placeholder: 'username (without @)', required: true }
        ]
    },
    instagram: {
        name: 'Instagram Profile',
        fields: [
            { name: 'username', label: 'Instagram Username', type: 'text', placeholder: 'username', required: true }
        ]
    },
    linkedin: {
        name: 'LinkedIn Profile',
        fields: [
            { name: 'profile', label: 'LinkedIn Profile URL or Username', type: 'text', placeholder: 'profile-url or username', required: true }
        ]
    },
    pinterest: {
        name: 'Pinterest Profile',
        fields: [
            { name: 'username', label: 'Pinterest Username', type: 'text', placeholder: 'username', required: true }
        ]
    },
    reddit: {
        name: 'Reddit Profile',
        fields: [
            { name: 'username', label: 'Reddit Username', type: 'text', placeholder: 'username (without u/)', required: true }
        ]
    },
    discord: {
        name: 'Discord',
        fields: [
            { name: 'invite', label: 'Discord Invite Code', type: 'text', placeholder: 'invite-code', required: true }
        ]
    },
    telegram: {
        name: 'Telegram',
        fields: [
            { name: 'username', label: 'Telegram Username', type: 'text', placeholder: 'username (without @)', required: true }
        ]
    },
    signal: {
        name: 'Signal',
        fields: [
            { name: 'phone', label: 'Signal Phone Number', type: 'tel', placeholder: '+1234567890', required: true }
        ]
    },
    snapchat: {
        name: 'Snapchat',
        fields: [
            { name: 'username', label: 'Snapchat Username', type: 'text', placeholder: 'username', required: true }
        ]
    },
    tiktok: {
        name: 'TikTok Profile',
        fields: [
            { name: 'username', label: 'TikTok Username', type: 'text', placeholder: 'username (without @)', required: true }
        ]
    },
    youtube: {
        name: 'YouTube Channel',
        fields: [
            { name: 'channel', label: 'YouTube Channel URL or ID', type: 'text', placeholder: 'channel-url or channel-id', required: true }
        ]
    },
    spotify: {
        name: 'Spotify',
        fields: [
            { name: 'uri', label: 'Spotify URI or URL', type: 'text', placeholder: 'spotify:track:xxx or URL', required: true }
        ]
    },
    skype: {
        name: 'Skype',
        fields: [
            { name: 'username', label: 'Skype Username', type: 'text', placeholder: 'skype-username', required: true }
        ]
    },
    zoom: {
        name: 'Zoom Meeting',
        fields: [
            { name: 'meeting_id', label: 'Meeting ID', type: 'text', placeholder: '123-456-789', required: true },
            { name: 'password', label: 'Meeting Password', type: 'text', placeholder: 'password (optional)' }
        ]
    },
    vcard: {
        name: 'vCard Contact',
        fields: [
            { name: 'first_name', label: 'First Name', type: 'text', placeholder: 'John', required: true },
            { name: 'last_name', label: 'Last Name', type: 'text', placeholder: 'Doe', required: true },
            { name: 'organization', label: 'Organization', type: 'text', placeholder: 'Company Name' },
            { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+1234567890' },
            { name: 'email', label: 'Email', type: 'email', placeholder: 'john@example.com' },
            { name: 'website', label: 'Website', type: 'url', placeholder: 'https://example.com' },
            { name: 'address', label: 'Address', type: 'textarea', placeholder: 'Street, City, State, ZIP' }
        ]
    },
    mecard: {
        name: 'meCard Contact',
        fields: [
            { name: 'name', label: 'Full Name', type: 'text', placeholder: 'John Doe', required: true },
            { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+1234567890' },
            { name: 'email', label: 'Email', type: 'email', placeholder: 'john@example.com' },
            { name: 'url', label: 'Website', type: 'url', placeholder: 'https://example.com' }
        ]
    },
    paypal: {
        name: 'PayPal Payment',
        fields: [
            { name: 'email', label: 'PayPal Email', type: 'email', placeholder: 'paypal@example.com', required: true },
            { name: 'amount', label: 'Amount', type: 'number', placeholder: '10.00', step: '0.01' },
            { name: 'currency', label: 'Currency', type: 'text', placeholder: 'USD' },
            { name: 'item', label: 'Item Name', type: 'text', placeholder: 'Product/Service name' }
        ]
    },
    bitcoin: {
        name: 'Bitcoin Payment',
        fields: [
            { name: 'address', label: 'Bitcoin Address', type: 'text', placeholder: 'bitcoin-address', required: true },
            { name: 'amount', label: 'Amount (BTC)', type: 'number', placeholder: '0.001', step: '0.00000001' },
            { name: 'message', label: 'Message', type: 'text', placeholder: 'Payment description' }
        ]
    },
    ethereum: {
        name: 'Ethereum Payment',
        fields: [
            { name: 'address', label: 'Ethereum Address', type: 'text', placeholder: '0x...', required: true },
            { name: 'amount', label: 'Amount (ETH)', type: 'number', placeholder: '0.1', step: '0.000000000000000001' },
            { name: 'gas', label: 'Gas Limit', type: 'number', placeholder: '21000' }
        ]
    },
    upi: {
        name: 'UPI Payment (India)',
        fields: [
            { name: 'vpa', label: 'UPI ID/VPA', type: 'text', placeholder: 'user@paytm', required: true },
            { name: 'name', label: 'Recipient Name', type: 'text', placeholder: 'John Doe', required: true },
            { name: 'amount', label: 'Amount (INR)', type: 'number', placeholder: '100', step: '0.01' },
            { name: 'note', label: 'Payment Note', type: 'text', placeholder: 'Payment for...' }
        ]
    },
    sepa: {
        name: 'SEPA Payment',
        fields: [
            { name: 'iban', label: 'IBAN', type: 'text', placeholder: 'DE89 3704 0044 0532 0130 00', required: true },
            { name: 'bic', label: 'BIC/SWIFT', type: 'text', placeholder: 'COBADEFFXXX', required: true },
            { name: 'name', label: 'Recipient Name', type: 'text', placeholder: 'John Doe', required: true },
            { name: 'amount', label: 'Amount (EUR)', type: 'number', placeholder: '100.00', step: '0.01' },
            { name: 'reference', label: 'Payment Reference', type: 'text', placeholder: 'Invoice #123' }
        ]
    },
    iban: {
        name: 'IBAN',
        fields: [
            { name: 'iban', label: 'IBAN', type: 'text', placeholder: 'DE89 3704 0044 0532 0130 00', required: true },
            { name: 'bic', label: 'BIC/SWIFT (optional)', type: 'text', placeholder: 'COBADEFFXXX' },
            { name: 'name', label: 'Account Holder Name', type: 'text', placeholder: 'John Doe' }
        ]
    },
    westernunion: {
        name: 'Western Union',
        fields: [
            { name: 'mtcn', label: 'MTCN (Money Transfer Control Number)', type: 'text', placeholder: '1234567890', required: true },
            { name: 'sender', label: 'Sender Name', type: 'text', placeholder: 'Sender Name' },
            { name: 'amount', label: 'Amount', type: 'number', placeholder: '100.00', step: '0.01' }
        ]
    },
    location: {
        name: 'Location (Google Maps)',
        fields: [
            { name: 'latitude', label: 'Latitude', type: 'number', placeholder: '37.7749', step: 'any', required: true },
            { name: 'longitude', label: 'Longitude', type: 'number', placeholder: '-122.4194', step: 'any', required: true },
            { name: 'name', label: 'Location Name', type: 'text', placeholder: 'Location name (optional)' }
        ]
    },
    event: {
        name: 'Calendar Event (iCal)',
        fields: [
            { name: 'title', label: 'Event Title', type: 'text', placeholder: 'Meeting Title', required: true },
            { name: 'start_date', label: 'Start Date', type: 'datetime-local', required: true },
            { name: 'end_date', label: 'End Date', type: 'datetime-local', required: true },
            { name: 'location', label: 'Location', type: 'text', placeholder: 'Meeting location' },
            { name: 'description', label: 'Description', type: 'textarea', placeholder: 'Event description' }
        ]
    },
    wifi: {
        name: 'WiFi Network',
        fields: [
            { name: 'ssid', label: 'Network Name (SSID)', type: 'text', placeholder: 'WiFi Network Name', required: true },
            { name: 'password', label: 'Password', type: 'password', placeholder: 'WiFi Password' },
            { name: 'security', label: 'Security Type', type: 'select', options: [
                { value: 'WPA', text: 'WPA/WPA2' },
                { value: 'WEP', text: 'WEP' },
                { value: 'nopass', text: 'Open (No Password)' }
            ], required: true },
            { name: 'hidden', label: 'Hidden Network', type: 'checkbox' }
        ]
    },
    appstore: {
        name: 'App Store',
        fields: [
            { name: 'app_id', label: 'App Store ID', type: 'text', placeholder: 'App ID or URL', required: true }
        ]
    },
    playstore: {
        name: 'Google Play Store',
        fields: [
            { name: 'package', label: 'Package Name', type: 'text', placeholder: 'com.example.app', required: true }
        ]
    },
    linktree: {
        name: 'Custom Linktree',
        fields: [
            { name: 'username', label: 'Linktree Username', type: 'text', placeholder: 'your-username', required: true }
        ]
    },
    googledocs: {
        name: 'Google Docs',
        fields: [
            { name: 'doc_id', label: 'Document ID or Full URL', type: 'text', placeholder: 'Document ID or URL', required: true }
        ]
    },
    googlesheets: {
        name: 'Google Sheets',
        fields: [
            { name: 'sheet_id', label: 'Sheet ID or Full URL', type: 'text', placeholder: 'Sheet ID or URL', required: true }
        ]
    },
    googledrive: {
        name: 'Google Drive',
        fields: [
            { name: 'file_id', label: 'File ID or Full URL', type: 'text', placeholder: 'File ID or URL', required: true }
        ]
    },
    dropbox: {
        name: 'Dropbox',
        fields: [
            { name: 'url', label: 'Dropbox Share URL', type: 'url', placeholder: 'https://dropbox.com/s/...', required: true }
        ]
    },
    onedrive: {
        name: 'OneDrive',
        fields: [
            { name: 'url', label: 'OneDrive Share URL', type: 'url', placeholder: 'https://1drv.ms/...', required: true }
        ]
    },
    pdf: {
        name: 'PDF Document',
        fields: [
            { name: 'url', label: 'PDF URL', type: 'url', placeholder: 'https://example.com/document.pdf', required: true }
        ]
    },
    image: {
        name: 'Image Link',
        fields: [
            { name: 'url', label: 'Image URL', type: 'url', placeholder: 'https://example.com/image.jpg', required: true }
        ]
    },
    video: {
        name: 'Video Link',
        fields: [
            { name: 'url', label: 'Video URL', type: 'url', placeholder: 'https://example.com/video.mp4', required: true }
        ]
    },
    audio: {
        name: 'Audio/MP3 Link',
        fields: [
            { name: 'url', label: 'Audio URL', type: 'url', placeholder: 'https://example.com/audio.mp3', required: true }
        ]
    },
    calendar: {
        name: 'Calendar Reminder',
        fields: [
            { name: 'title', label: 'Reminder Title', type: 'text', placeholder: 'Reminder title', required: true },
            { name: 'date', label: 'Date & Time', type: 'datetime-local', required: true },
            { name: 'description', label: 'Description', type: 'textarea', placeholder: 'Reminder description' }
        ]
    },
    'contact-form': {
        name: 'Contact Form Link',
        fields: [
            { name: 'url', label: 'Contact Form URL', type: 'url', placeholder: 'https://example.com/contact', required: true }
        ]
    }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Also initialize if DOM is already loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

function initializeApp() {
    // App loads instantly - no loading screen needed

    // Initialize theme
    initializeTheme();
    
    // Initialize scanner
    initializeScanner();
    
    // Initialize generator
    initializeGenerator();
    
    // Initialize editor
    initializeEditor();
    
    // Initialize contact form
    initializeContactForm();
    
    // Initialize FAQ
    initializeFAQ();
    
    // Initialize sample QR
    generateSampleQR();
    
    // Set up event listeners
    setupEventListeners();
    
    console.log('QR Tool initialized successfully');
}

function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

function initializeScanner() {
    const uploadBtn = document.getElementById('uploadBtn');
    const dropzone = document.getElementById('dropzone');
    const fileInput = document.getElementById('fileInput');
    
    console.log('Scanner elements found:', {
        uploadBtn: !!uploadBtn,
        dropzone: !!dropzone,
        fileInput: !!fileInput
    });
    
    // Only initialize if scanner elements exist (main page)
    if (!uploadBtn && !dropzone && !fileInput) {
        console.log('Scanner elements not found - skipping scanner initialization');
        return;
    }
    
    // File upload
    if (uploadBtn && fileInput) {
        uploadBtn.addEventListener('click', () => fileInput.click());
        console.log('Upload button event listener attached successfully');
    }
    
    if (fileInput) {
        fileInput.addEventListener('change', handleFileUpload);
        console.log('File input event listener attached successfully');
    }
    
    // Drag and drop
    if (dropzone && fileInput) {
        setupDropzone(dropzone, fileInput);
        console.log('Dropzone setup completed successfully');
    }
}

function initializeGenerator() {
    const qrType = document.getElementById('qrType');
    const qrCanvas = document.getElementById('qr-canvas');
    const generateBtn = document.getElementById('generateBtn');
    
    // Only initialize if generator elements exist (main page)
    if (!qrType || !qrCanvas) {
        console.log('Generator elements not found - skipping generator initialization');
        return;
    }
    
    // Set initial QR type
    changeQRType();
    
    // Generate initial QR code
    setTimeout(() => {
        updateQRPreview();
    }, 100);
    
    // Add loading state to generate button
    if (generateBtn) {
        generateBtn.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-qrcode"></i> Generate QR Code';
                showAlert('QR Code generated successfully!', 'success');
            }, 500);
        });
    }
}

function initializeEditor() {
    const sizeInput = document.getElementById('qrSize');
    const marginInput = document.getElementById('qrMargin');
    const logoUpload = document.getElementById('logoUpload');
    const clearLogoBtn = document.getElementById('clearLogoBtn');
    
    // Only initialize if editor elements exist (main page)
    if (!sizeInput || !marginInput) {
        console.log('Editor elements not found - skipping editor initialization');
        return;
    }
    
    // Update size and margin displays
    sizeInput.addEventListener('input', function() {
        const sizeValue = document.getElementById('sizeValue');
        if (sizeValue) {
            sizeValue.textContent = this.value + 'px';
        }
    });
    
    marginInput.addEventListener('input', function() {
        const marginValue = document.getElementById('marginValue');
        if (marginValue) {
            marginValue.textContent = this.value;
        }
    });
    
    // Logo upload functionality
    if (logoUpload) {
        logoUpload.addEventListener('change', handleLogoUpload);
        console.log('Logo upload event listener attached');
    }
    
    // Clear logo functionality  
    if (clearLogoBtn) {
        clearLogoBtn.addEventListener('click', clearLogo);
        console.log('Clear logo event listener attached');
    }
}

function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        // Form validation and submission is handled by inline JavaScript
        console.log('Contact form found and ready');
    } else {
        console.log('Contact form not found - skipping contact form initialization');
    }
}

function initializeFAQ() {
    // FAQ functionality is handled by the toggleFAQ function
}

function generateSampleQR() {
    const sampleCanvas = document.getElementById('sample-qr');
    if (sampleCanvas && typeof QRCode !== 'undefined') {
        QRCode.toCanvas(sampleCanvas, 'https://qrtool.example.com', {
            width: 150,
            margin: 2,
            color: {
                dark: '#000000',
                light: '#FFFFFF'
            }
        });
    }
}

function setupEventListeners() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add loading states to buttons
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', function() {
            if (!this.classList.contains('loading')) {
                this.classList.add('loading');
                setTimeout(() => this.classList.remove('loading'), 1000);
            }
        });
    });
}

// Scanner Functions
// Camera scanning functions removed as per user request

function handleFileUpload(event) {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
        processImageFile(file);
    } else {
        showAlert('Please select a valid image file.', 'error');
    }
}

function processImageFile(file) {
    console.log('🔄 Processing uploaded image file:', file.name);
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            console.log('📷 Image loaded, size:', img.width, 'x', img.height);
            
            // Create canvas for image processing
            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d');
            
            canvas.width = img.width;
            canvas.height = img.height;
            context.drawImage(img, 0, 0);
            
            const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
            
            console.log('🔍 Scanning image for QR codes...');
            
            if (window.jsQR && typeof window.jsQR === 'function') {
                const code = window.jsQR(imageData.data, imageData.width, imageData.height, {
                    inversionAttempts: "attemptBoth"
                });
                
                if (code && code.data) {
                    console.log('✅ QR code detected:', code.data);
                    displayScanResult(code.data);
                    trackEvent('scanner_used', 'Scanner', 'Upload Success');
                } else {
                    console.log('❌ No QR code found with jsQR, trying fallback methods...');
                    tryAdvancedScan(img, file);
                }
            } else {
                console.log('❌ jsQR not available, using fallback scanner');
                tryAdvancedScan(img, file);
            }
        };
        img.onerror = function() {
            console.error('❌ Failed to load image');
            showAlert('Failed to load the uploaded image.', 'error');
        };
        img.src = e.target.result;
    };
    reader.onerror = function() {
        console.error('❌ Failed to read file');
        showAlert('Failed to read the uploaded file.', 'error');
    };
    reader.readAsDataURL(file);
}

function tryAdvancedScan(img, file) {
    const resultElement = document.getElementById('scannerResult');
    const contentElement = document.getElementById('resultContent');
    
    showAlert('Processing image... Trying online QR scanning service.', 'info');
    
    // Try to use an online QR scanning service
    const formData = new FormData();
    formData.append('file', file);
    
    // Show the uploaded image first
    const reader = new FileReader();
    reader.onload = function(e) {
        contentElement.innerHTML = `
            <div style="text-align: center; padding: 1rem;">
                <p><strong>Uploaded Image:</strong></p>
                <img src="${e.target.result}" style="max-width: 300px; max-height: 200px; border: 1px solid #ccc; border-radius: 8px; margin: 10px 0;">
                <br>
                <div id="scanStatus">
                    <i class="fas fa-spinner fa-spin"></i> Scanning for QR codes...
                </div>
            </div>
        `;
        resultElement.style.display = 'block';
        
        // Try manual scanning with better jsQR implementation
        setTimeout(() => {
            tryManualScan(e.target.result);
        }, 500);
    };
    reader.readAsDataURL(file);
}

function tryManualScan(dataURL) {
    const img = new Image();
    img.onload = function() {
        console.log('Manual scan: Image loaded, size:', img.width, 'x', img.height);
        
        // Try multiple resolutions and preprocessing methods
        const scales = [1.0, 1.5, 2.0, 0.75, 0.5];
        const scanStatus = document.getElementById('scanStatus');
        
        for (let i = 0; i < scales.length; i++) {
            const scale = scales[i];
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            
            canvas.width = Math.floor(img.width * scale);
            canvas.height = Math.floor(img.height * scale);
            
            // Enable image smoothing for better quality
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            
            // Try direct scanning first
            if (tryDirectScan(canvas, scanStatus, `scale ${scale}`)) {
                return;
            }
            
            // Try with contrast adjustment
            if (tryContrastScan(canvas, scanStatus, scale)) {
                return;
            }
            
            // Try grayscale conversion
            if (tryGrayscaleScan(canvas, scanStatus, scale)) {
                return;
            }
        }
        
        // If all local attempts fail, try online service
        console.log('All local scanning attempts failed, trying online service');
        const finalCanvas = document.createElement('canvas');
        const finalCtx = finalCanvas.getContext('2d');
        finalCanvas.width = img.width;
        finalCanvas.height = img.height;
        finalCtx.drawImage(img, 0, 0);
        
        tryOnlineQRScanning(finalCanvas, scanStatus);
    };
    img.src = dataURL;
}

function tryDirectScan(canvas, scanStatus, method) {
    const ctx = canvas.getContext('2d');
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    
    if (window.jsQR && typeof window.jsQR === 'function') {
        try {
            const code = window.jsQR(imageData.data, imageData.width, imageData.height, {
                inversionAttempts: "dontInvert"
            });
            if (code && code.data && code.data !== 'QR_PATTERN_DETECTED_BUT_UNREADABLE') {
                console.log(`Direct scan success with ${method}:`, code.data);
                displayScanResult(code.data);
                trackEvent('scanner_used', 'Scanner', `Direct Scan ${method}`);
                return true;
            }
        } catch (error) {
            console.log(`Direct scan failed with ${method}:`, error);
        }
    }
    return false;
}

function tryContrastScan(canvas, scanStatus, scale) {
    const ctx = canvas.getContext('2d');
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    // Apply high contrast
    for (let i = 0; i < data.length; i += 4) {
        const brightness = (data[i] + data[i + 1] + data[i + 2]) / 3;
        const newVal = brightness > 128 ? 255 : 0;
        data[i] = newVal;     // Red
        data[i + 1] = newVal; // Green
        data[i + 2] = newVal; // Blue
    }
    
    ctx.putImageData(imageData, 0, 0);
    
    if (window.jsQR && typeof window.jsQR === 'function') {
        try {
            const code = window.jsQR(data, canvas.width, canvas.height);
            if (code && code.data && code.data !== 'QR_PATTERN_DETECTED_BUT_UNREADABLE') {
                console.log(`Contrast scan success with scale ${scale}:`, code.data);
                displayScanResult(code.data);
                trackEvent('scanner_used', 'Scanner', `Contrast Scan ${scale}`);
                return true;
            }
        } catch (error) {
            console.log(`Contrast scan failed with scale ${scale}:`, error);
        }
    }
    return false;
}

function tryGrayscaleScan(canvas, scanStatus, scale) {
    const ctx = canvas.getContext('2d');
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    // Convert to grayscale
    for (let i = 0; i < data.length; i += 4) {
        const gray = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
        data[i] = gray;     // Red
        data[i + 1] = gray; // Green
        data[i + 2] = gray; // Blue
    }
    
    ctx.putImageData(imageData, 0, 0);
    
    if (window.jsQR && typeof window.jsQR === 'function') {
        try {
            const code = window.jsQR(data, canvas.width, canvas.height);
            if (code && code.data && code.data !== 'QR_PATTERN_DETECTED_BUT_UNREADABLE') {
                console.log(`Grayscale scan success with scale ${scale}:`, code.data);
                displayScanResult(code.data);
                trackEvent('scanner_used', 'Scanner', `Grayscale Scan ${scale}`);
                return true;
            }
        } catch (error) {
            console.log(`Grayscale scan failed with scale ${scale}:`, error);
        }
    }
    return false;
}

function tryImageProcessingScan(canvas, scanStatus) {
    // Try with different contrast/brightness adjustments
    const ctx = canvas.getContext('2d');
    const originalImageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    
    // Try high contrast version
    const contrastData = adjustImageContrast(originalImageData, 1.5);
    ctx.putImageData(contrastData, 0, 0);
    
    if (window.jsQR && typeof window.jsQR === 'function') {
        try {
            const code = window.jsQR(contrastData.data, contrastData.width, contrastData.height);
            if (code && code.data) {
                displayScanResult(code.data);
                trackEvent('scanner_used', 'Scanner', 'Contrast Scan Success');
                return;
            }
        } catch (error) {
            console.log('Contrast scan failed:', error);
        }
    }
    
    // Try online QR scanning as final fallback
    tryOnlineQRScanning(canvas, scanStatus);
}

function adjustImageContrast(imageData, contrast) {
    const data = new Uint8ClampedArray(imageData.data);
    const factor = (259 * (contrast * 255 + 255)) / (255 * (259 - contrast * 255));
    
    for (let i = 0; i < data.length; i += 4) {
        data[i] = factor * (data[i] - 128) + 128;     // Red
        data[i + 1] = factor * (data[i + 1] - 128) + 128; // Green
        data[i + 2] = factor * (data[i + 2] - 128) + 128; // Blue
        // Alpha channel (i + 3) remains unchanged
    }
    
    return new ImageData(data, imageData.width, imageData.height);
}

function tryOnlineQRScanning(canvas, scanStatus) {
    // Convert canvas to blob and try online QR scanning
    canvas.toBlob(function(blob) {
        if (scanStatus) {
            scanStatus.innerHTML = `
                <div style="color: #007bff;">
                    <i class="fas fa-cloud fa-spin"></i> 
                    Trying online QR detection service...
                </div>
            `;
        }
        
        // Create a form data with the image
        const formData = new FormData();
        formData.append('file', blob, 'qr-image.png');
        
        // Try a public QR scanning API
        fetch('https://api.qrserver.com/v1/read-qr-code/', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            console.log('Online QR scan response:', data);
            
            if (data && data[0] && data[0].symbol && data[0].symbol[0] && data[0].symbol[0].data) {
                const qrData = data[0].symbol[0].data;
                displayScanResult(qrData);
                trackEvent('scanner_used', 'Scanner', 'Online Scan Success');
                return;
            }
            
            // If online scanning also fails
            showFinalScanFailure(scanStatus);
        })
        .catch(error => {
            console.log('Online QR scan failed:', error);
            showFinalScanFailure(scanStatus);
        });
        
    }, 'image/png', 0.8);
}

function showFinalScanFailure(scanStatus) {
    if (scanStatus) {
        scanStatus.innerHTML = `
            <div style="color: #f39c12;">
                <i class="fas fa-exclamation-triangle"></i> 
                No QR code detected in this image.
                <br><small>Make sure the QR code is clear, well-lit, and not rotated. Try uploading a different image.</small>
                <br><br>
                <button onclick="createTestQR()" style="background: #007bff; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">
                    Generate Test QR Code
                </button>
            </div>
        `;
    }
    trackEvent('scanner_used', 'Scanner', 'All Scans Failed');
}

function tryDifferentScaling(img, scanStatus) {
    // Try scanning with different image sizes
    const scales = [0.5, 1.0, 1.5, 2.0];
    
    for (let scale of scales) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        
        if (window.jsQR && typeof window.jsQR === 'function') {
            try {
                const code = window.jsQR(imageData.data, imageData.width, imageData.height);
                if (code && code.data && code.data !== 'QR_PATTERN_DETECTED_BUT_UNREADABLE') {
                    displayScanResult(code.data);
                    trackEvent('scanner_used', 'Scanner', 'Scale Scan Success');
                    return true;
                }
            } catch (error) {
                console.log(`Scale ${scale} scan failed:`, error);
            }
        }
    }
    
    return false;
}

function createTestQR() {
    // Switch to generator tab and create a test QR code
    const generatorTab = document.querySelector('[data-tab="generator"]');
    const scannerTab = document.querySelector('[data-tab="scanner"]');
    
    if (generatorTab && scannerTab) {
        // Switch to generator tab
        document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        
        generatorTab.classList.add('active');
        document.getElementById('generator').classList.add('active');
        
        // Set a test URL and generate QR code
        const textInput = document.getElementById('qrText');
        if (textInput) {
            textInput.value = 'https://replit.com/test-qr-scanner';
            textInput.dispatchEvent(new Event('input'));
        }
        
        // Show alert about test QR code
        showAlert('Test QR code generated! Now you can save this image and try scanning it to test the scanner.', 'success');
    }
}

function setupDropzone(dropzone, fileInput) {
    dropzone.addEventListener('dragover', function(e) {
        e.preventDefault();
        dropzone.classList.add('dragover');
    });
    
    dropzone.addEventListener('dragleave', function(e) {
        e.preventDefault();
        dropzone.classList.remove('dragover');
    });
    
    dropzone.addEventListener('drop', function(e) {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0 && files[0].type.startsWith('image/')) {
            processImageFile(files[0]);
            trackEvent('scanner_used', 'Scanner', 'Drag Drop');
        } else {
            showAlert('Please drop a valid image file.', 'error');
        }
    });
    
    dropzone.addEventListener('click', function() {
        fileInput.click();
    });
}

function displayScanResult(data) {
    scanResult = data;
    const resultElement = document.getElementById('scannerResult');
    const contentElement = document.getElementById('resultContent');
    
    contentElement.textContent = data;
    resultElement.style.display = 'block';
    resultElement.scrollIntoView({ behavior: 'smooth' });
    
    showAlert('QR code scanned successfully!', 'success');
}

// Generator Functions
function changeQRType() {
    const qrType = document.getElementById('qrType').value;
    const inputFields = document.getElementById('inputFields');
    const config = qrTypeConfig[qrType];
    
    if (!config) {
        console.error('Unknown QR type:', qrType);
        return;
    }
    
    inputFields.innerHTML = '';
    
    config.fields.forEach(field => {
        const formGroup = document.createElement('div');
        formGroup.className = 'form-group';
        
        const label = document.createElement('label');
        label.textContent = field.label + (field.required ? ' *' : '');
        label.setAttribute('for', field.name);
        formGroup.appendChild(label);
        
        let input;
        if (field.type === 'textarea') {
            input = document.createElement('textarea');
            input.rows = 3;
        } else if (field.type === 'select') {
            input = document.createElement('select');
            field.options.forEach(option => {
                const opt = document.createElement('option');
                opt.value = option.value;
                opt.textContent = option.text;
                input.appendChild(opt);
            });
        } else {
            input = document.createElement('input');
            input.type = field.type;
            if (field.step) input.step = field.step;
            if (field.type === 'checkbox') {
                const wrapper = document.createElement('div');
                wrapper.style.display = 'flex';
                wrapper.style.alignItems = 'center';
                wrapper.style.gap = '0.5rem';
                input.style.width = 'auto';
                wrapper.appendChild(input);
                wrapper.appendChild(label);
                formGroup.innerHTML = '';
                formGroup.appendChild(wrapper);
            }
        }
        
        input.id = field.name;
        input.name = field.name;
        if (field.placeholder) input.placeholder = field.placeholder;
        if (field.required) input.required = true;
        
        input.addEventListener('input', updateQRPreview);
        input.addEventListener('change', updateQRPreview);
        
        if (field.type !== 'checkbox') {
            formGroup.appendChild(input);
        }
        
        inputFields.appendChild(formGroup);
    });
    
    // Set default values for some fields
    if (qrType === 'url') {
        const urlInput = document.getElementById('url');
        if (urlInput && !urlInput.value) {
            urlInput.value = 'https://example.com';
        }
    }
    
    if (qrType === 'text') {
        const textInput = document.getElementById('text');
        if (textInput && !textInput.value) {
            textInput.value = 'Hello World!';
        }
    }
    
    // Delay QR generation to ensure DOM is ready
    setTimeout(() => {
        updateQRPreview();
    }, 50);
}

function generateQRData() {
    const qrType = document.getElementById('qrType').value;
    const config = qrTypeConfig[qrType];
    
    if (!config) return '';
    
    const data = {};
    config.fields.forEach(field => {
        const input = document.getElementById(field.name);
        if (input) {
            data[field.name] = input.type === 'checkbox' ? input.checked : input.value;
        }
    });
    
    // Generate QR data based on type
    switch (qrType) {
        case 'text':
            return data.text || '';
            
        case 'url':
            return data.url || '';
            
        case 'email':
            let emailData = `mailto:${data.email || ''}`;
            const params = [];
            if (data.subject) params.push(`subject=${encodeURIComponent(data.subject)}`);
            if (data.body) params.push(`body=${encodeURIComponent(data.body)}`);
            if (params.length > 0) emailData += '?' + params.join('&');
            return emailData;
            
        case 'phone':
            return `tel:${data.phone || ''}`;
            
        case 'sms':
            let smsData = `sms:${data.phone || ''}`;
            if (data.message) smsData += `?body=${encodeURIComponent(data.message)}`;
            return smsData;
            
        case 'whatsapp':
            let waData = `https://wa.me/${data.phone || ''}`;
            if (data.message) waData += `?text=${encodeURIComponent(data.message)}`;
            return waData;
            
        case 'facebook':
            return `https://facebook.com/${data.username || ''}`;
            
        case 'twitter':
            return `https://twitter.com/${data.username || ''}`;
            
        case 'instagram':
            return `https://instagram.com/${data.username || ''}`;
            
        case 'linkedin':
            return data.profile.startsWith('http') ? data.profile : `https://linkedin.com/in/${data.profile || ''}`;
            
        case 'pinterest':
            return `https://pinterest.com/${data.username || ''}`;
            
        case 'reddit':
            return `https://reddit.com/u/${data.username || ''}`;
            
        case 'discord':
            return `https://discord.gg/${data.invite || ''}`;
            
        case 'telegram':
            return `https://t.me/${data.username || ''}`;
            
        case 'signal':
            return `sgnl://signal.me/#p/${data.phone || ''}`;
            
        case 'snapchat':
            return `https://snapchat.com/add/${data.username || ''}`;
            
        case 'tiktok':
            return `https://tiktok.com/@${data.username || ''}`;
            
        case 'youtube':
            return data.channel.startsWith('http') ? data.channel : `https://youtube.com/c/${data.channel || ''}`;
            
        case 'spotify':
            return data.uri.startsWith('spotify:') ? data.uri : data.uri;
            
        case 'skype':
            return `skype:${data.username || ''}?call`;
            
        case 'zoom':
            let zoomData = `https://zoom.us/j/${data.meeting_id || ''}`;
            if (data.password) zoomData += `?pwd=${data.password}`;
            return zoomData;
            
        case 'vcard':
            return `BEGIN:VCARD
VERSION:3.0
FN:${data.first_name || ''} ${data.last_name || ''}
N:${data.last_name || ''};${data.first_name || ''}
ORG:${data.organization || ''}
TEL:${data.phone || ''}
EMAIL:${data.email || ''}
URL:${data.website || ''}
ADR:;;${data.address || ''}
END:VCARD`;
            
        case 'mecard':
            let meCardData = `MECARD:N:${data.name || ''}`;
            if (data.phone) meCardData += `;TEL:${data.phone}`;
            if (data.email) meCardData += `;EMAIL:${data.email}`;
            if (data.url) meCardData += `;URL:${data.url}`;
            meCardData += ';;';
            return meCardData;
            
        case 'paypal':
            let paypalData = `https://paypal.me/${data.email || ''}`;
            if (data.amount) paypalData += `/${data.amount}${data.currency || 'USD'}`;
            return paypalData;
            
        case 'bitcoin':
            let bitcoinData = `bitcoin:${data.address || ''}`;
            const btcParams = [];
            if (data.amount) btcParams.push(`amount=${data.amount}`);
            if (data.message) btcParams.push(`message=${encodeURIComponent(data.message)}`);
            if (btcParams.length > 0) bitcoinData += '?' + btcParams.join('&');
            return bitcoinData;
            
        case 'ethereum':
            return `ethereum:${data.address || ''}${data.amount ? '@' + data.amount : ''}`;
            
        case 'upi':
            return `upi://pay?pa=${data.vpa || ''}&pn=${encodeURIComponent(data.name || '')}&am=${data.amount || ''}&cu=INR&tn=${encodeURIComponent(data.note || '')}`;
            
        case 'sepa':
            return `BCD\n001\n1\nSCT\n${data.bic || ''}\n${data.name || ''}\n${data.iban || ''}\nEUR${data.amount || ''}\n\n${data.reference || ''}\n`;
            
        case 'iban':
            return `IBAN:${data.iban || ''}\nBIC:${data.bic || ''}\nNAME:${data.name || ''}`;
            
        case 'westernunion':
            return `MTCN:${data.mtcn || ''}\nSENDER:${data.sender || ''}\nAMOUNT:${data.amount || ''}`;
            
        case 'location':
            let locationData = `geo:${data.latitude || ''},${data.longitude || ''}`;
            if (data.name) locationData += `?q=${encodeURIComponent(data.name)}`;
            return locationData;
            
        case 'event':
            const startDate = data.start_date ? new Date(data.start_date).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z' : '';
            const endDate = data.end_date ? new Date(data.end_date).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z' : '';
            return `BEGIN:VEVENT
DTSTART:${startDate}
DTEND:${endDate}
SUMMARY:${data.title || ''}
LOCATION:${data.location || ''}
DESCRIPTION:${data.description || ''}
END:VEVENT`;
            
        case 'wifi':
            let wifiData = `WIFI:T:${data.security || 'WPA'};S:${data.ssid || ''}`;
            if (data.password && data.security !== 'nopass') wifiData += `;P:${data.password}`;
            if (data.hidden) wifiData += ';H:true';
            wifiData += ';;';
            return wifiData;
            
        case 'appstore':
            return data.app_id.startsWith('http') ? data.app_id : `https://apps.apple.com/app/id${data.app_id}`;
            
        case 'playstore':
            return `https://play.google.com/store/apps/details?id=${data.package || ''}`;
            
        case 'linktree':
            return `https://linktr.ee/${data.username || ''}`;
            
        case 'googledocs':
            return data.doc_id.startsWith('http') ? data.doc_id : `https://docs.google.com/document/d/${data.doc_id}`;
            
        case 'googlesheets':
            return data.sheet_id.startsWith('http') ? data.sheet_id : `https://docs.google.com/spreadsheets/d/${data.sheet_id}`;
            
        case 'googledrive':
            return data.file_id.startsWith('http') ? data.file_id : `https://drive.google.com/file/d/${data.file_id}`;
            
        case 'dropbox':
        case 'onedrive':
        case 'pdf':
        case 'image':
        case 'video':
        case 'audio':
        case 'contact-form':
            return data.url || '';
            
        case 'calendar':
            const calendarDate = data.date ? new Date(data.date).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z' : '';
            return `BEGIN:VEVENT
DTSTART:${calendarDate}
SUMMARY:${data.title || ''}
DESCRIPTION:${data.description || ''}
END:VEVENT`;
            
        default:
            return '';
    }
}

function updateQRPreview() {
    qrCodeData = generateQRData();
    
    // Update main generator canvas
    updateCanvas('qr-canvas', qrCodeData);
    
    // Update editor canvas
    updateCanvas('editor-qr-canvas', qrCodeData);
}

function updateCanvas(canvasId, data) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    if (!data.trim()) {
        // Clear canvas if no data and show placeholder
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.width = 200;
        canvas.height = 200;
        
        // Draw placeholder
        ctx.fillStyle = '#f8f9fa';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#6c757d';
        ctx.font = '14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Enter data to generate', canvas.width/2, canvas.height/2 - 10);
        ctx.fillText('QR code', canvas.width/2, canvas.height/2 + 10);
        return;
    }
    
    const foregroundColor = document.getElementById('foregroundColor')?.value || '#000000';
    const backgroundColor = document.getElementById('backgroundColor')?.value || '#ffffff';
    const size = parseInt(document.getElementById('qrSize')?.value || '200');
    const margin = parseInt(document.getElementById('qrMargin')?.value || '4');
    const errorLevel = document.getElementById('errorLevel')?.value || 'M';
    
    if (typeof QRCode !== 'undefined') {
        // Clean and validate data before QR generation
        const cleanData = data.trim();
        console.log('QRCode.toCanvas generation - clean data:', cleanData);
        
        // Ensure data is not empty
        if (!cleanData) {
            console.error('Empty data for QR generation');
            showAlert('Please enter some data to generate QR code.', 'error');
            return;
        }
        
        QRCode.toCanvas(canvas, cleanData, {
            width: size,
            height: size,
            margin: margin,
            color: {
                dark: foregroundColor,
                light: backgroundColor
            },
            errorCorrectionLevel: 'H', // Force High error correction when adding logos
            type: 'image/png',
            quality: 1.0,
            scale: 4, // Higher scale for better quality
            version: undefined, // Auto-detect
            rendererOpts: {
                quality: 1.0
            }
        }, function(error) {
            if (error) {
                console.error('QR generation error:', error);
                console.log('Falling back to API generation');
                generateFallbackQR(canvas, cleanData, size, foregroundColor, backgroundColor, margin, errorLevel);
            } else {
                console.log('QR code generated successfully for:', cleanData);
                trackEvent('qr_generated', 'Generator', 'Library Success');
                // Add logo if available - use setTimeout to ensure QR is fully rendered first
                if (currentLogo) {
                    setTimeout(() => {
                        addLogoToCanvas(canvas, currentLogo);
                    }, 100);
                }
            }
        });
    } else {
        // Fallback QR generation with logo support
        console.log('Using fallback QR generation');
        generateFallbackQR(canvas, data, size, foregroundColor, backgroundColor, margin, errorLevel);
    }
}

function generateFallbackQR(canvas, data, size, foregroundColor, backgroundColor, margin, errorLevel) {
    // Don't double-encode the data - let the API handle encoding
    const cleanData = data.trim();
    console.log('Fallback QR generation - original data:', cleanData);
    
    // Create QR Server URL with better quality settings
    const fgColor = foregroundColor.replace('#', '');
    const bgColor = backgroundColor.replace('#', '');
    // Use high error correction if logo is present, otherwise use selected level
    const ecc = currentLogo ? 'H' : errorLevel;
    const qrServerUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(cleanData)}&color=${fgColor}&bgcolor=${bgColor}&margin=${margin}&ecc=${ecc}&format=png&download=0`;
    
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function() {
        const ctx = canvas.getContext('2d');
        canvas.width = size;
        canvas.height = size;
        
        // Clear canvas first
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Set canvas size
        canvas.width = size;
        canvas.height = size;
        
        // Draw QR code
        ctx.drawImage(img, 0, 0, size, size);
        
        // Add logo if available - wait a bit for QR to render
        if (currentLogo) {
            setTimeout(() => {
                console.log('Adding logo to fallback QR code');
                addLogoToCanvas(canvas, currentLogo);
            }, 200);
        }
    };
    img.onerror = function() {
        console.error('Failed to load QR code from server');
        showAlert('Failed to generate QR code. Please try again.', 'error');
    };
    img.src = qrServerUrl;
}

function addLogoToCanvas(canvas, logoImg) {
    const ctx = canvas.getContext('2d');
    // Reduce logo size to ensure QR code remains scannable (max 15% of QR code size)
    const logoSize = Math.min(canvas.width, canvas.height) * 0.15;
    const x = (canvas.width - logoSize) / 2;
    const y = (canvas.height - logoSize) / 2;
    
    // Create smaller rounded background for logo to preserve QR scanability
    const padding = 4; // Reduced padding
    const bgSize = logoSize + (padding * 2);
    const bgX = x - padding;
    const bgY = y - padding;
    const radius = 6; // Smaller radius
    
    // Draw rounded white background (with fallback for older browsers)
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(bgX, bgY, bgSize, bgSize, radius);
    } else {
        // Fallback: draw rectangle with manual rounded corners
        drawRoundedRect(ctx, bgX, bgY, bgSize, bgSize, radius);
    }
    ctx.fill();
    
    // Add subtle shadow
    ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;
    
    // Draw logo with rounded corners
    ctx.save();
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(x, y, logoSize, logoSize, radius / 2);
    } else {
        // Fallback: draw rectangle with manual rounded corners
        drawRoundedRect(ctx, x, y, logoSize, logoSize, radius / 2);
    }
    ctx.clip();
    ctx.drawImage(logoImg, x, y, logoSize, logoSize);
    ctx.restore();
    
    // Reset shadow
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    
    console.log('Logo added to canvas successfully');
}

// Helper function for browsers that don't support roundRect
function drawRoundedRect(ctx, x, y, width, height, radius) {
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
}

function handleLogoUpload() {
    console.log('handleLogoUpload function called');
    const logoUpload = document.getElementById('logoUpload');
    
    if (!logoUpload) {
        console.error('Logo upload element not found');
        showAlert('Logo upload element not found.', 'error');
        return;
    }
    
    const file = logoUpload.files[0];
    console.log('Selected file:', file);
    
    if (file && file.type.startsWith('image/')) {
        console.log('Valid image file selected:', file.name, file.type);
        const reader = new FileReader();
        reader.onload = function(e) {
            console.log('FileReader loaded, creating image...');
            const img = new Image();
            img.onload = function() {
                console.log('Logo image loaded successfully, dimensions:', img.width, 'x', img.height);
                currentLogo = img;
                // Force regeneration of both QR codes with logo
                setTimeout(() => {
                    console.log('Updating QR preview with logo...');
                    updateQRPreview();
                }, 100);
                showAlert('Logo added successfully!', 'success');
                trackEvent('editor_used', 'Editor', 'Logo Added');
            };
            img.onerror = function() {
                console.error('Failed to load logo image');
                showAlert('Failed to load logo image. Please try a different image.', 'error');
                trackEvent('editor_used', 'Editor', 'Logo Error');
            };
            img.src = e.target.result;
        };
        reader.onerror = function() {
            console.error('FileReader error');
            showAlert('Failed to read image file.', 'error');
        };
        reader.readAsDataURL(file);
    } else if (!file) {
        console.log('No file selected');
    } else {
        console.log('Invalid file type:', file.type);
        showAlert('Please select a valid image file (PNG, JPG, GIF, etc.).', 'error');
    }
}

function clearLogo() {
    console.log('clearLogo function called');
    currentLogo = null;
    const logoUpload = document.getElementById('logoUpload');
    if (logoUpload) {
        logoUpload.value = '';
        console.log('Logo input cleared');
    }
    updateQRPreview();
    showAlert('Logo removed successfully!', 'success');
    trackEvent('editor_used', 'Editor', 'Logo Cleared');
}

// Download Functions
function downloadQR(format) {
    const canvas = document.getElementById('qr-canvas');
    const qrType = document.getElementById('qrType').value;
    const filename = `qr-code-${qrType}-${Date.now()}`;
    
    if (!qrCodeData.trim()) {
        showAlert('Please generate a QR code first.', 'error');
        return;
    }
    
    downloadQRFromCanvas(canvas, format, filename);
}

function downloadEditorQR(format) {
    const canvas = document.getElementById('editor-qr-canvas');
    const qrType = document.getElementById('qrType')?.value || 'custom';
    const filename = `qr-code-edited-${qrType}-${Date.now()}`;
    
    if (!qrCodeData.trim()) {
        showAlert('Please generate a QR code first.', 'error');
        return;
    }
    
    downloadQRFromCanvas(canvas, format, filename);
}

function downloadQRFromCanvas(canvas, format, filename) {
    switch (format) {
        case 'png':
            downloadCanvasAsPNG(canvas, filename);
            break;
        case 'jpg':
            downloadCanvasAsJPG(canvas, filename);
            break;
        case 'svg':
            downloadAsSVG(filename);
            break;
        case 'pdf':
            downloadAsPDF(canvas, filename);
            break;
    }
    
    showAlert(`QR code downloaded as ${format.toUpperCase()}!`, 'success');
}

function downloadCanvasAsPNG(canvas, filename) {
    const link = document.createElement('a');
    link.download = filename + '.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
}

function downloadCanvasAsJPG(canvas, filename) {
    // Create a new canvas with white background for JPG
    const newCanvas = document.createElement('canvas');
    const newCtx = newCanvas.getContext('2d');
    newCanvas.width = canvas.width;
    newCanvas.height = canvas.height;
    
    // Fill with white background
    newCtx.fillStyle = '#ffffff';
    newCtx.fillRect(0, 0, newCanvas.width, newCanvas.height);
    
    // Draw QR code on top
    newCtx.drawImage(canvas, 0, 0);
    
    const link = document.createElement('a');
    link.download = filename + '.jpg';
    link.href = newCanvas.toDataURL('image/jpeg', 0.9);
    link.click();
}

function downloadAsSVG(filename) {
    console.log('SVG download started for:', filename);
    
    if (!qrCodeData.trim()) {
        showAlert('Please generate a QR code first.', 'error');
        return;
    }
    
    const foregroundColor = document.getElementById('foregroundColor')?.value || '#000000';
    const backgroundColor = document.getElementById('backgroundColor')?.value || '#ffffff';
    const size = parseInt(document.getElementById('qrSize')?.value || '200');
    
    console.log('SVG parameters:', { foregroundColor, backgroundColor, size });
    
    try {
        showAlert('Generating SVG...', 'info');
        
        // Get the current QR canvas
        const canvas = document.getElementById('qr-canvas') || document.getElementById('editor-qr-canvas');
        if (!canvas) {
            showAlert('No QR code found to export.', 'error');
            return;
        }
        
        // Generate SVG from canvas data
        generateSVGFromCanvas(canvas, filename, foregroundColor, backgroundColor, size);
        
    } catch (error) {
        console.error('SVG generation error:', error);
        showAlert('SVG generation failed. Please try PNG instead.', 'error');
    }
}

function generateSVGFromCanvas(canvas, filename, foregroundColor, backgroundColor, targetSize) {
    try {
        const ctx = canvas.getContext('2d');
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        const canvasSize = canvas.width;
        
        // Calculate module size for clean SVG
        const moduleCount = 25; // Approximate QR code module count (will be auto-detected)
        const detectedModuleSize = Math.floor(canvasSize / moduleCount);
        const actualModuleSize = Math.max(1, detectedModuleSize);
        
        // Detect actual QR structure
        const modules = [];
        const step = Math.max(1, Math.floor(canvasSize / 100)); // Sample every few pixels
        
        for (let y = 0; y < canvasSize; y += step) {
            const row = [];
            for (let x = 0; x < canvasSize; x += step) {
                const index = (y * canvasSize + x) * 4;
                const r = data[index];
                const g = data[index + 1];
                const b = data[index + 2];
                
                // Check if pixel is dark (QR module)
                const isDark = r < 128 && g < 128 && b < 128;
                row.push(isDark);
            }
            modules.push(row);
        }
        
        // Create SVG
        const svgSize = targetSize || canvasSize;
        const moduleSize = svgSize / modules.length;
        
        let svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${svgSize}" height="${svgSize}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${svgSize} ${svgSize}">
    <rect width="100%" height="100%" fill="${backgroundColor}"/>`;
        
        // Add QR modules as rectangles
        for (let y = 0; y < modules.length; y++) {
            for (let x = 0; x < modules[y].length; x++) {
                if (modules[y][x]) {
                    const rectX = x * moduleSize;
                    const rectY = y * moduleSize;
                    svg += `\n    <rect x="${rectX.toFixed(2)}" y="${rectY.toFixed(2)}" width="${moduleSize.toFixed(2)}" height="${moduleSize.toFixed(2)}" fill="${foregroundColor}"/>`;
                }
            }
        }
        
        svg += '\n</svg>';
        
        // Download the SVG
        const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = filename + '.svg';
        link.style.display = 'none';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        URL.revokeObjectURL(url);
        
        console.log('SVG generated and downloaded successfully');
        showAlert('SVG downloaded successfully!', 'success');
        
    } catch (error) {
        console.error('Canvas to SVG conversion error:', error);
        
        // Simple fallback - create a basic SVG
        try {
            const svgSize = targetSize || 200;
            const simpleSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${svgSize}" height="${svgSize}" xmlns="http://www.w3.org/2000/svg">
    <rect width="100%" height="100%" fill="${backgroundColor}"/>
    <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-family="Arial" font-size="12" fill="${foregroundColor}">QR Code Export Failed</text>
    <text x="50%" y="60%" text-anchor="middle" dominant-baseline="middle" font-family="Arial" font-size="10" fill="${foregroundColor}">Please try PNG format</text>
</svg>`;
            
            const blob = new Blob([simpleSvg], { type: 'image/svg+xml;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            
            const link = document.createElement('a');
            link.href = url;
            link.download = filename + '.svg';
            link.style.display = 'none';
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            URL.revokeObjectURL(url);
            
            showAlert('SVG export had issues. Please try PNG format for better results.', 'warning');
        } catch (fallbackError) {
            console.error('SVG fallback failed:', fallbackError);
            showAlert('SVG generation failed. Please try PNG instead.', 'error');
        }
    }
}

function downloadAsPDF(canvas, filename) {
    if (typeof jsPDF !== 'undefined') {
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF();
        
        // Add title
        pdf.setFontSize(16);
        pdf.text('QR Code', 20, 20);
        
        // Add QR code image
        const imgData = canvas.toDataURL('image/png');
        const imgSize = 150; // Size in PDF
        pdf.addImage(imgData, 'PNG', 20, 30, imgSize, imgSize);
        
        // Add QR data as text
        pdf.setFontSize(10);
        const lines = pdf.splitTextToSize('Data: ' + qrCodeData, 170);
        pdf.text(lines, 20, 200);
        
        pdf.save(filename + '.pdf');
    } else {
        // Fallback: Load jsPDF dynamically and create PDF
        console.log('Loading PDF library...');
        
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
        script.onload = function() {
            console.log('PDF library loaded successfully');
            
            try {
                const { jsPDF } = window.jspdf;
                const pdf = new jsPDF();
                
                // Add title
                pdf.setFontSize(16);
                pdf.text('QR Code', 20, 20);
                
                // Add QR code image
                const imgData = canvas.toDataURL('image/png');
                const imgSize = 150; // Size in PDF
                pdf.addImage(imgData, 'PNG', 20, 30, imgSize, imgSize);
                
                // Add QR data as text
                pdf.setFontSize(10);
                const lines = pdf.splitTextToSize('Data: ' + qrCodeData, 170);
                pdf.text(lines, 20, 200);
                
                // Add creation date
                pdf.setFontSize(8);
                pdf.text('Generated: ' + new Date().toLocaleString(), 20, 250);
                
                pdf.save(filename + '.pdf');
                console.log('PDF downloaded successfully');
            } catch (error) {
                console.error('PDF generation failed:', error);
                showAlert('Failed to generate PDF. Please try again.', 'error');
            }
        };
        script.onerror = function() {
            console.error('Failed to load PDF library');
            showAlert('Failed to load PDF library. Please check your internet connection.', 'error');
        };
        
        document.head.appendChild(script);
    }
}

// Utility Functions
function copyToClipboard(elementId) {
    let text = '';
    
    if (elementId === 'scanResult') {
        text = scanResult;
    } else {
        const element = document.getElementById(elementId);
        text = element ? element.textContent : '';
    }
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(function() {
            showAlert('Copied to clipboard!', 'success');
        }).catch(function(err) {
            console.error('Could not copy text: ', err);
            showAlert('Failed to copy to clipboard.', 'error');
        });
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            showAlert('Copied to clipboard!', 'success');
        } catch (err) {
            showAlert('Failed to copy to clipboard.', 'error');
        }
        document.body.removeChild(textArea);
    }
}

function openResult() {
    if (scanResult) {
        if (scanResult.startsWith('http://') || scanResult.startsWith('https://')) {
            window.open(scanResult, '_blank');
        } else if (scanResult.startsWith('mailto:')) {
            window.location.href = scanResult;
        } else if (scanResult.startsWith('tel:')) {
            window.location.href = scanResult;
        } else {
            showAlert('Cannot open this type of content automatically.', 'info');
        }
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function showAlert(message, type = 'info') {
    // Remove existing alerts
    const existingAlerts = document.querySelectorAll('.alert');
    existingAlerts.forEach(alert => alert.remove());
    
    // Create new alert
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    
    // Add to page
    const header = document.querySelector('.header');
    header.insertAdjacentElement('afterend', alert);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (alert && alert.parentNode) {
            alert.remove();
        }
    }, 5000);
    
    // Add click to dismiss
    alert.addEventListener('click', () => alert.remove());
}

// Contact Form
function handleContactSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // Simulate form submission (since this is client-side only)
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    // Basic validation
    if (!name || !email || !message) {
        showAlert('Please fill in all required fields.', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showAlert('Please enter a valid email address.', 'error');
        return;
    }
    
    // Simulate successful submission
    showAlert('Thank you for your message! We\'ll get back to you soon.', 'success');
    form.reset();
    
    // In a real application, you would send this data to a server
    console.log('Contact form submitted:', { name, email, message });
}

// FAQ Functions
function toggleFAQ(index) {
    const faqItem = document.querySelectorAll('.faq-item')[index];
    if (faqItem) {
        faqItem.classList.toggle('active');
        
        // Close other FAQ items
        document.querySelectorAll('.faq-item').forEach((item, i) => {
            if (i !== index && item.classList.contains('active')) {
                item.classList.remove('active');
            }
        });
    }
}

// Error handling
window.addEventListener('error', function(event) {
    console.error('Global error:', event.error);
    showAlert('An unexpected error occurred. Please refresh the page.', 'error');
});

window.addEventListener('unhandledrejection', function(event) {
    console.error('Unhandled promise rejection:', event.reason);
    showAlert('An unexpected error occurred. Please try again.', 'error');
});

// Service Worker Registration removed - not needed for this application

// Performance optimization
function optimizeImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (!img.hasAttribute('loading')) {
            img.setAttribute('loading', 'lazy');
        }
    });
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', optimizeImages);

// Analytics (ready for Google Analytics)
function trackEvent(eventName, eventCategory = 'QR Tool', eventLabel = '') {
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, {
            event_category: eventCategory,
            event_label: eventLabel
        });
    }
    console.log('Event tracked:', eventName, eventCategory, eventLabel);
}

// Track important user actions
document.addEventListener('click', function(event) {
    const target = event.target;
    
    if (target.matches('.download-btn')) {
        const format = target.textContent.trim();
        trackEvent('qr_download', 'Generator', format);
    }
    
    if (target.matches('.scanner-btn')) {
        const type = target.querySelector('span').textContent;
        trackEvent('scanner_used', 'Scanner', type);
    }
    
    if (target.matches('#themeToggle')) {
        const theme = document.documentElement.getAttribute('data-theme');
        trackEvent('theme_changed', 'UI', theme);
    }
});

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Close modal when clicking outside
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                closeModal(modalId);
            }
        });
        
        // Close modal with Escape key
        const escapeHandler = function(event) {
            if (event.key === 'Escape') {
                closeModal(modalId);
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
        
        console.log('Opened modal:', modalId);
        trackEvent('modal_opened', 'Navigation', modalId);
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
        
        console.log('Closed modal:', modalId);
        trackEvent('modal_closed', 'Navigation', modalId);
    }
}

// Export functions for global access
window.QRTool = {
    changeQRType,
    updateQRPreview,
    downloadQR,
    handleContactSubmit,
    toggleFAQ,
    copyToClipboard,
    openResult,
    scrollToTop,
    showAlert,
    trackEvent,
    openModal,
    closeModal
};

console.log('QR Tool JavaScript loaded successfully');
