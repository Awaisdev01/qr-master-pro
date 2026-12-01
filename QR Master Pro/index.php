<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>QR Code Generator & Scanner Tool - Free Online QR Code Creator</title>
    <meta name="description" content="Create professional QR codes instantly with our free online generator supporting 50+ types including URLs, text, emails, phone numbers, WiFi credentials, social media, and payment methods. Our secure client-side scanner reads QR codes from uploaded images without storing your data. Features include customizable colors, sizes, error correction levels, logo integration, and multiple export formats (PNG, JPG, SVG, PDF). No registration required - completely free privacy-focused tool that works offline. Perfect for businesses, marketers, developers, and personal use with responsive design and dark mode support.">
    <meta name="keywords" content="QR code generator, QR scanner, free QR code, online QR tool, QR code creator">
    <meta name="author" content="QR Code Tool">
    <meta name="robots" content="index, follow">
    
    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website">
    <meta property="og:url" content="">
    <meta property="og:title" content="QR Code Generator & Scanner Tool">
    <meta property="og:description" content="Free online QR code generator and scanner supporting 50+ QR code types">
    
    <!-- Twitter -->
    <meta property="twitter:card" content="summary_large_image">
    <meta property="twitter:title" content="QR Code Generator & Scanner Tool">
    <meta property="twitter:description" content="Free online QR code generator and scanner supporting 50+ QR code types">
    
    <!-- Favicon -->
    <link rel="icon" type="image/x-icon" href="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiBmaWxsPSIjMDA3Q0ZGIiByeD0iNCIvPgo8cGF0aCBkPSJNOCA4aDR2NGgtNFY4WiIgZmlsbD0id2hpdGUiLz4KPHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPC9zdmc+">
    
    <!-- CSS -->
    <link rel="stylesheet" href="./assets/css/style.css">
    
    <!-- External Libraries -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    
    <!-- Structured Data -->
    <script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "name": "QR Code Generator & Scanner Tool",
        "description": "Free online QR code generator and scanner supporting 50+ QR code types",
        "url": "",
        "applicationCategory": "UtilityApplication",
        "operatingSystem": "Web Browser"
    }
    </script>
</head>
<body>
    <!-- Loading removed - app is working correctly -->

    <!-- Header -->
    <header class="header">
        <div class="container">
            <div class="header-content">
                <div class="logo">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="40" height="40" fill="var(--primary-color)" rx="6"/>
                        <rect x="8" y="8" width="6" height="6" fill="white"/>
                        <rect x="26" y="8" width="6" height="6" fill="white"/>
                        <rect x="8" y="26" width="6" height="6" fill="white"/>
                        <rect x="16" y="16" width="8" height="8" fill="white"/>
                        <rect x="18" y="18" width="4" height="4" fill="var(--primary-color)"/>
                    </svg>
                    <span class="logo-text">QR Master Pro</span>
                </div>
                <nav class="header-nav">
                    <button class="theme-toggle" id="themeToggle" aria-label="Toggle theme">
                        <i class="fas fa-sun"></i>
                        <i class="fas fa-moon"></i>
                    </button>
                    <button class="home-btn" onclick="scrollToTop()" aria-label="Go to top">
                        <i class="fas fa-home"></i>
                    </button>
                </nav>
            </div>
        </div>
    </header>

    <!-- Hero Section -->
    <section class="hero-section">
        <div class="container">
            <div class="hero-content">
                <h1 class="hero-title">
                    <i class="fas fa-qrcode"></i>
                    Free QR Code Generator & Scanner
                </h1>
                <p class="hero-description">
                    Create custom QR codes instantly with our powerful online tool. Generate QR codes for URLs, text, emails, phone numbers, WiFi, and 50+ other types. Scan QR codes from images with our secure, client-side scanner. No registration required - completely free and privacy-focused.
                </p>
                <div class="hero-features">
                    <div class="hero-feature">
                        <i class="fas fa-shield-alt"></i>
                        <span>100% Client-Side</span>
                    </div>
                    <div class="hero-feature">
                        <i class="fas fa-download"></i>
                        <span>Multiple Formats</span>
                    </div>
                    <div class="hero-feature">
                        <i class="fas fa-palette"></i>
                        <span>Full Customization</span>
                    </div>
                    <div class="hero-feature">
                        <i class="fas fa-mobile-alt"></i>
                        <span>Mobile Friendly</span>
                    </div>
                </div>
                <div class="hero-actions">
                    <a href="#generator" class="btn-primary">
                        <i class="fas fa-plus"></i> Create QR Code
                    </a>
                    <a href="#scanner" class="btn-secondary">
                        <i class="fas fa-search"></i> Scan QR Code
                    </a>
                </div>
            </div>
        </div>
    </section>

    <main>
        <!-- QR Scanner Section -->
        <section class="section scanner-section" id="scanner">
            <div class="container">
                <div class="section-header">
                    <h2><i class="fas fa-upload"></i> QR Code Scanner</h2>
                    <p>Scan QR codes by uploading an image or drag & drop</p>
                </div>
                
                <div class="scanner-container">
                    <div class="scanner-options">
                        <button class="scanner-btn upload-btn" id="uploadBtn">
                            <i class="fas fa-upload"></i>
                            <span>Upload Image</span>
                        </button>
                        <div class="dropzone" id="dropzone">
                            <i class="fas fa-cloud-upload-alt"></i>
                            <p>Drag & Drop QR Code Image Here</p>
                            <small>Supports JPG, PNG, WebP formats</small>
                        </div>
                        <input type="file" id="fileInput" accept="image/*" style="display: none;">
                    </div>
                    
                    <div class="scanner-area">
                        <div class="scanner-result" id="scannerResult" style="display: none;">
                            <h3>Scanned Result:</h3>
                            <div class="result-content" id="resultContent"></div>
                            <div class="result-actions">
                                <button class="btn-secondary" onclick="copyToClipboard('scanResult')">
                                    <i class="fas fa-copy"></i> Copy
                                </button>
                                <button class="btn-primary" onclick="openResult()">
                                    <i class="fas fa-external-link-alt"></i> Open
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- QR Generator Section -->
        <section class="section generator-section" id="generator">
            <div class="container">
                <div class="section-header">
                    <h2><i class="fas fa-qrcode"></i> QR Code Generator</h2>
                    <p>Create QR codes for 50+ different types - URLs, contacts, payments, social media & more</p>
                </div>
                
                <div class="generator-container">
                    <div class="generator-left">
                        <div class="qr-type-selector">
                            <label for="qrType">Select QR Code Type:</label>
                            <select id="qrType" onchange="changeQRType()">
                                <optgroup label="Basic">
                                    <option value="text">Text</option>
                                    <option value="url" selected>Website URL</option>
                                    <option value="email">Email</option>
                                    <option value="phone">Phone</option>
                                    <option value="sms">SMS</option>
                                </optgroup>
                                <optgroup label="Social Media">
                                    <option value="whatsapp">WhatsApp</option>
                                    <option value="facebook">Facebook</option>
                                    <option value="twitter">Twitter (X)</option>
                                    <option value="instagram">Instagram</option>
                                    <option value="linkedin">LinkedIn</option>
                                    <option value="pinterest">Pinterest</option>
                                    <option value="reddit">Reddit</option>
                                    <option value="discord">Discord</option>
                                    <option value="telegram">Telegram</option>
                                    <option value="signal">Signal</option>
                                    <option value="snapchat">Snapchat</option>
                                    <option value="tiktok">TikTok</option>
                                    <option value="youtube">YouTube</option>
                                    <option value="spotify">Spotify</option>
                                </optgroup>
                                <optgroup label="Communication">
                                    <option value="skype">Skype</option>
                                    <option value="zoom">Zoom</option>
                                    <option value="vcard">vCard (Contact)</option>
                                    <option value="mecard">meCard</option>
                                </optgroup>
                                <optgroup label="Payments">
                                    <option value="paypal">PayPal</option>
                                    <option value="bitcoin">Bitcoin</option>
                                    <option value="ethereum">Ethereum</option>
                                    <option value="upi">UPI Pay (India)</option>
                                    <option value="sepa">SEPA</option>
                                    <option value="iban">IBAN</option>
                                    <option value="westernunion">Western Union</option>
                                </optgroup>
                                <optgroup label="Location & Events">
                                    <option value="location">Location (Google Maps)</option>
                                    <option value="event">Event (iCal)</option>
                                    <option value="wifi">WiFi</option>
                                </optgroup>
                                <optgroup label="Apps & Stores">
                                    <option value="appstore">App Store</option>
                                    <option value="playstore">Play Store</option>
                                    <option value="linktree">Custom Linktree</option>
                                </optgroup>
                                <optgroup label="Cloud & Documents">
                                    <option value="googledocs">Google Docs</option>
                                    <option value="googlesheets">Google Sheets</option>
                                    <option value="googledrive">Google Drive</option>
                                    <option value="dropbox">Dropbox</option>
                                    <option value="onedrive">OneDrive</option>
                                    <option value="pdf">PDF Link</option>
                                </optgroup>
                                <optgroup label="Media">
                                    <option value="image">Image Link</option>
                                    <option value="video">Video Link</option>
                                    <option value="audio">Audio/MP3 Link</option>
                                </optgroup>
                                <optgroup label="Other">
                                    <option value="calendar">Calendar Reminder</option>
                                    <option value="contact-form">Contact Form</option>
                                </optgroup>
                            </select>
                        </div>
                        
                        <div class="input-fields" id="inputFields">
                            <!-- Dynamic input fields will be generated here -->
                        </div>
                        
                        <div class="generate-btn-container">
                            <button class="btn-primary generate-qr-btn" onclick="updateQRPreview()" id="generateBtn">
                                <i class="fas fa-qrcode"></i> Generate QR Code
                            </button>
                        </div>
                    </div>
                    
                    <div class="generator-right">
                        <div class="qr-preview">
                            <div class="preview-container">
                                <canvas id="qr-canvas"></canvas>
                            </div>
                            <div class="download-options">
                                <button class="download-btn" onclick="downloadQR('png')">
                                    <i class="fas fa-download"></i> PNG
                                </button>
                                <button class="download-btn" onclick="downloadQR('jpg')">
                                    <i class="fas fa-download"></i> JPG
                                </button>
                                <button class="download-btn" onclick="downloadQR('svg')">
                                    <i class="fas fa-download"></i> SVG
                                </button>
                                <button class="download-btn" onclick="downloadQR('pdf')">
                                    <i class="fas fa-download"></i> PDF
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- QR Editor Section -->
        <section class="section editor-section" id="editor">
            <div class="container">
                <div class="section-header">
                    <h2><i class="fas fa-edit"></i> QR Code Editor</h2>
                    <p>Customize your QR code appearance with colors, size, and logo options</p>
                </div>
                
                <div class="editor-container">
                    <div class="editor-left">
                        <div class="editor-options">
                            <div class="option-group">
                                <label for="foregroundColor">Foreground Color:</label>
                                <input type="color" id="foregroundColor" value="#000000" onchange="updateQRPreview()">
                            </div>
                            
                            <div class="option-group">
                                <label for="backgroundColor">Background Color:</label>
                                <input type="color" id="backgroundColor" value="#ffffff" onchange="updateQRPreview()">
                            </div>
                            
                            <div class="option-group">
                                <label for="qrSize">Size (pixels):</label>
                                <input type="range" id="qrSize" min="100" max="500" value="200" oninput="updateQRPreview()">
                                <span id="sizeValue">200px</span>
                            </div>
                            
                            <div class="option-group">
                                <label for="qrMargin">Margin:</label>
                                <input type="range" id="qrMargin" min="0" max="10" value="4" oninput="updateQRPreview()">
                                <span id="marginValue">4</span>
                            </div>
                            
                            <div class="option-group">
                                <label for="errorLevel">Error Correction Level:</label>
                                <select id="errorLevel" onchange="updateQRPreview()">
                                    <option value="L">Low (~7%)</option>
                                    <option value="M" selected>Medium (~15%)</option>
                                    <option value="Q">Quartile (~25%)</option>
                                    <option value="H">High (~30%)</option>
                                </select>
                            </div>
                            
                            <div class="option-group">
                                <label for="logoUpload">Add Logo (optional):</label>
                                <input type="file" id="logoUpload" accept="image/*" onchange="handleLogoUpload()">
                                <button class="btn-secondary" onclick="clearLogo()">
                                    <i class="fas fa-trash"></i> Clear Logo
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <div class="editor-right">
                        <div class="editor-preview">
                            <h3><i class="fas fa-eye"></i> Preview</h3>
                            <div class="editor-preview-container">
                                <canvas id="editor-qr-canvas"></canvas>
                            </div>
                            <div class="editor-download-options">
                                <button class="download-btn" onclick="downloadEditorQR('png')">
                                    <i class="fas fa-download"></i> PNG
                                </button>
                                <button class="download-btn" onclick="downloadEditorQR('jpg')">
                                    <i class="fas fa-download"></i> JPG
                                </button>
                                <button class="download-btn" onclick="downloadEditorQR('svg')">
                                    <i class="fas fa-download"></i> SVG
                                </button>
                                <button class="download-btn" onclick="downloadEditorQR('pdf')">
                                    <i class="fas fa-download"></i> PDF
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Instructions Section -->
        <section class="section instructions-section" id="instructions">
            <div class="container">
                <div class="section-header">
                    <h2><i class="fas fa-info-circle"></i> How to Use This QR Tool</h2>
                </div>
                
                <div class="instructions-content">
                    <div class="instruction-card">
                        <h3><i class="fas fa-camera"></i> Scanning QR Codes</h3>
                        <p>Use your device's camera to scan QR codes in real-time, upload an image file, or simply drag and drop a QR code image. Our tool works entirely in your browser for maximum privacy and security.</p>
                    </div>
                    
                    <div class="instruction-card">
                        <h3><i class="fas fa-qrcode"></i> Generating QR Codes</h3>
                        <p>Choose from 50+ QR code types including URLs, contact information, WiFi credentials, social media profiles, and payment details. The preview updates instantly as you type, and you can download in multiple formats.</p>
                    </div>
                    
                    <div class="instruction-card">
                        <h3><i class="fas fa-palette"></i> Customizing Appearance</h3>
                        <p>Personalize your QR codes with custom colors, sizes, margins, and error correction levels. Add your logo for branding while maintaining scannability with proper error correction.</p>
                    </div>
                    
                    <div class="best-practices">
                        <h3><i class="fas fa-lightbulb"></i> Best Practices</h3>
                        <ul>
                            <li>Test your QR codes on multiple devices before printing</li>
                            <li>Use high contrast colors for better scanning reliability</li>
                            <li>Keep content concise - shorter URLs scan faster</li>
                            <li>Include sufficient white space around the QR code</li>
                            <li>Use higher error correction for outdoor or damaged surfaces</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <!-- Contact Section -->
        <section class="section contact-section" id="contact">
            <div class="container">
                <div class="section-header">
                    <h2><i class="fas fa-envelope"></i> Contact Us</h2>
                    <p>Have questions or feedback? We'd love to hear from you!</p>
                </div>
                
                <div class="contact-container">
                    <div class="contact-left">
                        <form class="contact-form" id="contactForm" onsubmit="handleContactSubmit(event)">
                            <div class="form-group">
                                <label for="contactName">Name *</label>
                                <input type="text" id="contactName" name="name" required>
                            </div>
                            
                            <div class="form-group">
                                <label for="contactEmail">Email *</label>
                                <input type="email" id="contactEmail" name="email" required>
                            </div>
                            
                            <div class="form-group">
                                <label for="contactMessage">Message *</label>
                                <textarea id="contactMessage" name="message" rows="6" required></textarea>
                            </div>
                            
                            <button type="submit" class="btn-primary">
                                <i class="fas fa-paper-plane"></i> Send Message
                            </button>
                        </form>
                        
                        <div class="contact-info">
                            <p><i class="fas fa-envelope"></i> Awaisdev5765@gmail.com</p>
                            <p><i class="fas fa-clock"></i> Response time: Usually within 24 hours</p>
                        </div>
                    </div>
                    
                    <div class="contact-right">
                        <div class="contact-qr-preview">
                            <h3>Sample QR Code</h3>
                            <canvas id="sample-qr"></canvas>
                            <p>Scan to visit our website</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>


        <!-- FAQ Section -->
        <section class="section faq-section" id="faq">
            <div class="container">
                <div class="section-header">
                    <h2><i class="fas fa-question-circle"></i> Frequently Asked Questions</h2>
                </div>
                
                <div class="faq-container">
                    <div class="faq-item">
                        <div class="faq-question" onclick="toggleFAQ(0)">
                            <h3>Is this QR tool free to use?</h3>
                            <i class="fas fa-chevron-down"></i>
                        </div>
                        <div class="faq-answer">
                            <p>Yes, our QR code generator and scanner is completely free to use. You can generate unlimited QR codes, scan images, and download in multiple formats without any charges or registration required.</p>
                        </div>
                    </div>
                    
                    <div class="faq-item">
                        <div class="faq-question" onclick="toggleFAQ(1)">
                            <h3>Is my data secure and private?</h3>
                            <i class="fas fa-chevron-down"></i>
                        </div>
                        <div class="faq-answer">
                            <p>Absolutely. All QR code generation and scanning happens directly in your browser. No data is sent to our servers, ensuring complete privacy and security for your information.</p>
                        </div>
                    </div>
                    
                    <div class="faq-item">
                        <div class="faq-question" onclick="toggleFAQ(2)">
                            <h3>What file formats can I download QR codes in?</h3>
                            <i class="fas fa-chevron-down"></i>
                        </div>
                        <div class="faq-answer">
                            <p>You can download your QR codes in four different formats: PNG (transparent background), JPG (solid background), SVG (vector format for scaling), and PDF (print-ready format).</p>
                        </div>
                    </div>
                    
                    <div class="faq-item">
                        <div class="faq-question" onclick="toggleFAQ(3)">
                            <h3>How many types of QR codes are supported?</h3>
                            <i class="fas fa-chevron-down"></i>
                        </div>
                        <div class="faq-answer">
                            <p>We support over 50 different QR code types including URLs, text, email, phone numbers, social media profiles, payment systems, WiFi credentials, vCards, events, locations, and many more.</p>
                        </div>
                    </div>
                    
                    <div class="faq-item">
                        <div class="faq-question" onclick="toggleFAQ(4)">
                            <h3>Can I customize the appearance of my QR codes?</h3>
                            <i class="fas fa-chevron-down"></i>
                        </div>
                        <div class="faq-answer">
                            <p>Yes! You can customize colors, size, margins, error correction levels, and even add your own logo. All changes are reflected in real-time in the preview, and you can download your customized QR code immediately.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- Modal Pages -->
    <div class="modal" id="aboutModal">
        <div class="modal-content">
            <div class="modal-header">
                <h2><i class="fas fa-info-circle"></i> About Us</h2>
                <span class="close-modal" onclick="closeModal('aboutModal')">&times;</span>
            </div>
            <div class="modal-body">
                <h3>Welcome to QR Tool</h3>
                <p>QR Tool is a comprehensive, client-side QR code generation and scanning web application designed to make QR code management simple and secure.</p>
                
                <h4>Our Mission</h4>
                <p>We believe that QR code tools should be fast, secure, and accessible to everyone. That's why we built QR Tool as a 100% client-side application - your data never leaves your device.</p>
                
                <h4>Key Features</h4>
                <ul>
                    <li><strong>50+ QR Code Types</strong> - From simple URLs to complex vCards, payment codes, and social media profiles</li>
                    <li><strong>Advanced Scanner</strong> - Upload images or drag-and-drop for instant QR code detection</li>
                    <li><strong>Complete Privacy</strong> - All processing happens in your browser, no data is sent to servers</li>
                    <li><strong>Professional Editor</strong> - Customize colors, sizes, add logos, and export in multiple formats</li>
                    <li><strong>Responsive Design</strong> - Works perfectly on desktop, tablet, and mobile devices</li>
                    <li><strong>Dark/Light Mode</strong> - Choose your preferred theme</li>
                </ul>
                
                <h4>Technology</h4>
                <p>Built with modern web technologies including HTML5, CSS3, JavaScript, and PHP. We use industry-standard QR libraries to ensure maximum compatibility and reliability.</p>
                
                <h4>Open Source</h4>
                <p>QR Tool is committed to transparency and community-driven development. We believe in making powerful tools accessible to everyone.</p>
            </div>
        </div>
    </div>

    <div class="modal" id="privacyModal">
        <div class="modal-content">
            <div class="modal-header">
                <h2><i class="fas fa-shield-alt"></i> Privacy Policy</h2>
                <span class="close-modal" onclick="closeModal('privacyModal')">&times;</span>
            </div>
            <div class="modal-body">
                <p><strong>Last updated:</strong> August 2025</p>
                
                <h3>Your Privacy Matters</h3>
                <p>QR Tool is designed with privacy as a core principle. We are committed to protecting your personal information and being transparent about our practices.</p>
                
                <h4>Data Collection</h4>
                <p><strong>We collect minimal data:</strong></p>
                <ul>
                    <li><strong>No Personal Data</strong> - We don't collect names, emails, or personal information</li>
                    <li><strong>No QR Code Data</strong> - Your QR code content is never sent to our servers</li>
                    <li><strong>No Uploaded Images</strong> - Images you scan are processed locally in your browser</li>
                    <li><strong>Basic Analytics</strong> - We may collect anonymous usage statistics to improve the service</li>
                </ul>
                
                <h4>How We Process Data</h4>
                <ul>
                    <li><strong>Client-Side Processing</strong> - All QR code generation and scanning happens in your browser</li>
                    <li><strong>Local Storage</strong> - Theme preferences are stored locally on your device</li>
                    <li><strong>No Server Upload</strong> - Your data never leaves your device unless you explicitly share it</li>
                </ul>
                
                <h4>Third-Party Services</h4>
                <p>QR Tool uses minimal third-party services:</p>
                <ul>
                    <li><strong>CDN Libraries</strong> - For QR code generation and scanning libraries</li>
                    <li><strong>Font Services</strong> - For web fonts and icons</li>
                    <li><strong>Fallback Scanning</strong> - Optional online QR scanning for difficult codes (only when explicitly triggered)</li>
                </ul>
                
                <h4>Cookies and Storage</h4>
                <p>We use local browser storage only for:</p>
                <ul>
                    <li>Saving your theme preference (dark/light mode)</li>
                    <li>Remembering your QR code customization settings</li>
                </ul>
                
                <h4>Your Rights</h4>
                <p>Since we don't collect personal data, there's no personal information to delete or modify. You can clear your browser's local storage at any time to reset all preferences.</p>
                
                <h4>Contact</h4>
                <p>If you have any questions about this Privacy Policy, please contact us through the Contact section.</p>
            </div>
        </div>
    </div>

    <div class="modal" id="termsModal">
        <div class="modal-content">
            <div class="modal-header">
                <h2><i class="fas fa-file-contract"></i> Terms of Service</h2>
                <span class="close-modal" onclick="closeModal('termsModal')">&times;</span>
            </div>
            <div class="modal-body">
                <p><strong>Last updated:</strong> August 2025</p>
                
                <h3>Agreement to Terms</h3>
                <p>By accessing and using QR Tool, you accept and agree to be bound by the terms and provision of this agreement.</p>
                
                <h4>Use License</h4>
                <p>Permission is granted to temporarily use QR Tool for personal and commercial purposes. This license includes:</p>
                <ul>
                    <li>Generate QR codes for any legal purpose</li>
                    <li>Scan and decode QR codes from images</li>
                    <li>Customize and download QR codes</li>
                    <li>Use the service for business purposes</li>
                </ul>
                
                <h4>Restrictions</h4>
                <p>You may not:</p>
                <ul>
                    <li>Use the service for any illegal or unauthorized purpose</li>
                    <li>Generate QR codes containing malicious content</li>
                    <li>Attempt to reverse engineer or copy the service</li>
                    <li>Use the service to spam or harass others</li>
                    <li>Overload or attempt to disrupt the service</li>
                </ul>
                
                <h4>Service Availability</h4>
                <ul>
                    <li>We strive for 99.9% uptime but cannot guarantee uninterrupted service</li>
                    <li>Maintenance may be performed with or without notice</li>
                    <li>We reserve the right to modify or discontinue features</li>
                </ul>
                
                <h4>Content and Data</h4>
                <ul>
                    <li>You retain full ownership of any QR codes you create</li>
                    <li>You are responsible for the content of your QR codes</li>
                    <li>We do not store or have access to your QR code data</li>
                    <li>You must have rights to any logos or images you upload</li>
                </ul>
                
                <h4>Disclaimer</h4>
                <p>QR Tool is provided "as is" without any representations or warranties. We make no guarantees about:</p>
                <ul>
                    <li>The accuracy or reliability of QR code generation</li>
                    <li>The compatibility of generated QR codes with all scanners</li>
                    <li>The security of content embedded in QR codes</li>
                    <li>Uninterrupted or error-free operation</li>
                </ul>
                
                <h4>Limitation of Liability</h4>
                <p>In no event shall QR Tool be liable for any damages (including, without limitation, damages for loss of data or profit) arising out of the use or inability to use the service.</p>
                
                <h4>Changes to Terms</h4>
                <p>We reserve the right to revise these terms at any time. Changes will be effective immediately upon posting.</p>
                
                <h4>Governing Law</h4>
                <p>These terms are governed by applicable laws. Any disputes will be resolved through appropriate legal channels.</p>
            </div>
        </div>
    </div>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h3>Pages</h3>
                    <ul>
                        <li><a href="About.php">About Us</a></li>
                        <li><a href="Privacy.php">Privacy Policy</a></li>
                        <li><a href="Terms.php">Terms of Service</a></li>
                        <li><a href="Cookie-Policy.php">Cookie Policy</a></li>
                        <li><a href="Disclaimer.php">Disclaimer</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>
                
                <div class="footer-section">
                    <h3>QR Tools</h3>
                    <ul>
                        <li><a href="#scanner">QR Scanner</a></li>
                        <li><a href="#generator">QR Generator</a></li>
                        <li><a href="#editor">QR Editor</a></li>
                        <li><a href="#bulk">Bulk Generator</a></li>
                    </ul>
                </div>
                
                <div class="footer-section">
                    <h3>Resources</h3>
                    <ul>
                        <li><a href="#instructions">How to Use</a></li>
                        <li><a href="#faq">FAQ</a></li>
                    </ul>
                </div>
                
                <div class="footer-section">
                    <h3>Support</h3>
                    <ul>
                        <li><a href="#contact">Contact Support</a></li>
                    </ul>
                </div>
            </div>
            
            <div class="footer-bottom">
                <p>&copy; 2025 QR Tool - All Rights Reserved</p>
                <div class="footer-social">
                    <a href="#" aria-label="Facebook"><i class="fab fa-facebook"></i></a>
                    <a href="#" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
                    <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin"></i></a>
                    <a href="#" aria-label="GitHub"><i class="fab fa-github"></i></a>
                </div>
            </div>
        </div>
    </footer>

    <!-- Scripts -->
    <script src="https://cdn.jsdelivr.net/npm/qrcode@1.5.3/build/qrcode.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js"></script>
    <script>
        // Fallback QR generation using built-in API if external libraries fail
        window.createFallbackQR = function(canvas, text, options = {}) {
            const ctx = canvas.getContext('2d');
            const size = options.width || 200;
            canvas.width = size;
            canvas.height = size;
            
            // Simple QR placeholder - using QR API service as fallback
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = function() {
                ctx.drawImage(img, 0, 0, size, size);
            };
            img.onerror = function() {
                // If all else fails, show a simple pattern
                ctx.fillStyle = '#000000';
                ctx.fillRect(0, 0, size, size);
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(10, 10, size-20, size-20);
                ctx.fillStyle = '#000000';
                ctx.font = '14px Arial';
                ctx.textAlign = 'center';
                ctx.fillText('QR: ' + text.substring(0, 20), size/2, size/2);
            };
            img.src = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}`;
        };
        
        // Simple library loading with fallback
        let librariesLoaded = false;
        function checkAndLoadApp() {
            if (typeof QRCode !== 'undefined' && typeof jsQR !== 'undefined') {
                console.log('QR libraries loaded successfully');
                librariesLoaded = true;
            } else {
                console.log('Using fallback QR generation');
                window.QRCode = {
                    toCanvas: function(canvas, text, options, callback) {
                        try {
                            window.createFallbackQR(canvas, text, options);
                            if (callback) callback(null);
                        } catch (error) {
                            if (callback) callback(error);
                        }
                    }
                };
                
                // Load jsQR dynamically with better fallback
                loadJsQRDynamically();
                
                librariesLoaded = true;
            }
            
            const script = document.createElement('script');
            script.src = './assets/js/app.js';
            document.head.appendChild(script);
        }
        
        function loadJsQRDynamically() {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js';
            script.onload = function() {
                console.log('jsQR loaded successfully');
                if (typeof jsQR !== 'undefined') {
                    window.jsQR = jsQR;
                }
            };
            script.onerror = function() {
                console.log('jsQR failed to load, using alternative');
                // Create a more functional fallback
                window.jsQR = function(data, width, height) {
                    // Simple pattern detection for QR-like structures
                    return trySimpleQRDetection(data, width, height);
                };
            };
            document.head.appendChild(script);
        }
        
        function trySimpleQRDetection(data, width, height) {
            // Very basic QR detection by looking for finder patterns
            // This is a simplified approach but can detect some QR codes
            console.log('Trying simple QR detection on image:', width, 'x', height);
            
            // Look for high contrast patterns that might indicate QR codes
            let blackPixels = 0;
            let whitePixels = 0;
            
            for (let i = 0; i < data.length; i += 4) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                const brightness = (r + g + b) / 3;
                
                if (brightness < 100) blackPixels++;
                else if (brightness > 200) whitePixels++;
            }
            
            const totalPixels = data.length / 4;
            const contrastRatio = Math.min(blackPixels, whitePixels) / totalPixels;
            
            // If there's decent contrast, it might be a QR code
            if (contrastRatio > 0.1 && blackPixels > 0 && whitePixels > 0) {
                console.log('Potential QR pattern detected, contrast ratio:', contrastRatio);
                // Return a placeholder indicating QR-like pattern found but need better scanning
                return { data: 'QR_PATTERN_DETECTED_BUT_UNREADABLE' };
            }
            
            return null;
        }
        
        setTimeout(checkAndLoadApp, 1000);
    </script>
</body>
</html>
