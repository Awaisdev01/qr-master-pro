<?php
$page_title = 'Privacy Policy';
$page_description = 'QR Tool Privacy Policy - Learn how we protect your privacy and handle data with our 100% client-side QR code tool.';
include 'header.php';
?>

    <main>
        <section class="section">
            <div class="container">
                <div class="page-header">
                    <h1><i class="fas fa-shield-alt"></i> Privacy Policy</h1>
                    <p class="page-subtitle">Your privacy matters to us. Learn how we protect your data.</p>
                    <div class="last-updated">
                        <strong>Last updated:</strong> August 2025
                    </div>
                </div>
                
                <div class="page-content">
                    <div class="content-section">
                        <h2>Your Privacy Matters</h2>
                        <p>QR Tool is designed with privacy as a core principle. We are committed to protecting your personal information and being transparent about our practices.</p>
                    </div>
                    
                    <div class="content-section">
                        <h2>Data Collection</h2>
                        <p><strong>We collect minimal data:</strong></p>
                        <ul class="privacy-list">
                            <li><i class="fas fa-check text-success"></i> <strong>No Personal Data</strong> - We don't collect names, emails, or personal information</li>
                            <li><i class="fas fa-check text-success"></i> <strong>No QR Code Data</strong> - Your QR code content is never sent to our servers</li>
                            <li><i class="fas fa-check text-success"></i> <strong>No Uploaded Images</strong> - Images you scan are processed locally in your browser</li>
                            <li><i class="fas fa-info-circle text-info"></i> <strong>Basic Analytics</strong> - We may collect anonymous usage statistics to improve the service</li>
                        </ul>
                    </div>
                    
                    <div class="content-section">
                        <h2>How We Process Data</h2>
                        <ul class="privacy-list">
                            <li><i class="fas fa-laptop text-primary"></i> <strong>Client-Side Processing</strong> - All QR code generation and scanning happens in your browser</li>
                            <li><i class="fas fa-database text-primary"></i> <strong>Local Storage</strong> - Theme preferences are stored locally on your device</li>
                            <li><i class="fas fa-shield-alt text-success"></i> <strong>No Server Upload</strong> - Your data never leaves your device unless you explicitly share it</li>
                        </ul>
                    </div>
                    
                    <div class="content-section">
                        <h2>Third-Party Services</h2>
                        <p>QR Tool uses minimal third-party services:</p>
                        <ul class="privacy-list">
                            <li><i class="fas fa-cloud text-info"></i> <strong>CDN Libraries</strong> - For QR code generation and scanning libraries</li>
                            <li><i class="fas fa-font text-info"></i> <strong>Font Services</strong> - For web fonts and icons</li>
                            <li><i class="fas fa-search text-warning"></i> <strong>Fallback Scanning</strong> - Optional online QR scanning for difficult codes (only when explicitly triggered)</li>
                        </ul>
                    </div>
                    
                    <div class="content-section">
                        <h2>Cookies and Storage</h2>
                        <p>We use local browser storage only for:</p>
                        <div class="storage-info">
                            <div class="storage-item">
                                <i class="fas fa-palette"></i>
                                <div>
                                    <strong>Theme Preferences</strong>
                                    <p>Saving your dark/light mode preference</p>
                                </div>
                            </div>
                            <div class="storage-item">
                                <i class="fas fa-cog"></i>
                                <div>
                                    <strong>QR Customization Settings</strong>
                                    <p>Remembering your preferred QR code colors and sizes</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="content-section">
                        <h2>Your Rights</h2>
                        <p>Since we don't collect personal data, there's no personal information to delete or modify. You can clear your browser's local storage at any time to reset all preferences.</p>
                        
                        <div class="rights-actions">
                            <button class="btn-secondary" onclick="clearBrowserData()">
                                <i class="fas fa-trash"></i> Clear Browser Data
                            </button>
                            <button class="btn-secondary" onclick="downloadDataReport()">
                                <i class="fas fa-download"></i> Download Data Report
                            </button>
                        </div>
                    </div>
                    
                    <div class="content-section">
                        <h2>Contact</h2>
                        <p>If you have any questions about this Privacy Policy, please contact us through the <a href="index.php#contact">Contact section</a>.</p>
                    </div>
                </div>
            </div>
        </section>
    </main>

<script>
    function clearBrowserData() {
        if (confirm('This will clear all your saved preferences. Continue?')) {
            localStorage.clear();
            showAlert('Browser data cleared successfully!', 'success');
        }
    }
    
    function downloadDataReport() {
        const data = {
            theme: localStorage.getItem('theme') || 'light',
            timestamp: new Date().toISOString(),
            message: 'QR Tool stores minimal data locally in your browser.'
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'qr-tool-data-report.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showAlert('Data report downloaded!', 'success');
    }
</script>

<?php include 'footer.php'; ?>