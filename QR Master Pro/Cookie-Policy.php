<?php
$page_title = 'Cookie Policy';
$page_description = 'QR Tool Cookie Policy - Learn about how we use cookies and similar technologies on our website.';
include 'header.php';
?>

    <main>
        <section class="section">
            <div class="container">
                <div class="page-header">
                    <h1><i class="fas fa-cookie-bite"></i> Cookie Policy</h1>
                    <p class="page-subtitle">Learn about how we use cookies and similar technologies</p>
                    <div class="last-updated">
                        <strong>Last updated:</strong> August 2025
                    </div>
                </div>
                
                <div class="page-content">
                    <div class="content-section">
                        <h2>What Are Cookies</h2>
                        <p>Cookies are small text files that are stored on your device when you visit our website. They help us provide you with a better browsing experience by remembering your preferences and analyzing how you use our site.</p>
                    </div>
                    
                    <div class="content-section">
                        <h2>How We Use Cookies</h2>
                        <div class="cookie-categories">
                            <div class="cookie-category">
                                <div class="cookie-icon">
                                    <i class="fas fa-cog text-primary"></i>
                                </div>
                                <div class="cookie-info">
                                    <h3>Essential Cookies</h3>
                                    <p><strong>Purpose:</strong> These cookies are necessary for the website to function properly.</p>
                                    <p><strong>Examples:</strong> Theme preferences, session management</p>
                                    <p><strong>Duration:</strong> Session or until manually cleared</p>
                                </div>
                            </div>
                            
                            <div class="cookie-category">
                                <div class="cookie-icon">
                                    <i class="fas fa-chart-line text-info"></i>
                                </div>
                                <div class="cookie-info">
                                    <h3>Analytics Cookies</h3>
                                    <p><strong>Purpose:</strong> Help us understand how visitors use our website to improve user experience.</p>
                                    <p><strong>Examples:</strong> Google Analytics (if implemented)</p>
                                    <p><strong>Duration:</strong> Up to 2 years</p>
                                </div>
                            </div>
                            
                            <div class="cookie-category">
                                <div class="cookie-icon">
                                    <i class="fas fa-palette text-success"></i>
                                </div>
                                <div class="cookie-info">
                                    <h3>Preference Cookies</h3>
                                    <p><strong>Purpose:</strong> Remember your preferences and settings for a personalized experience.</p>
                                    <p><strong>Examples:</strong> Dark/light mode preference, language settings</p>
                                    <p><strong>Duration:</strong> Up to 1 year</p>
                                </div>
                            </div>
                            
                            <div class="cookie-category">
                                <div class="cookie-icon">
                                    <i class="fas fa-ad text-warning"></i>
                                </div>
                                <div class="cookie-info">
                                    <h3>Advertising Cookies</h3>
                                    <p><strong>Purpose:</strong> Used by advertising partners to serve relevant ads.</p>
                                    <p><strong>Examples:</strong> Google AdSense (if implemented)</p>
                                    <p><strong>Duration:</strong> Up to 2 years</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="content-section">
                        <h2>Third-Party Cookies</h2>
                        <p>We may use third-party services that set their own cookies:</p>
                        <ul class="third-party-list">
                            <li><i class="fab fa-google text-primary"></i> <strong>Google Analytics:</strong> For website analytics and performance monitoring</li>
                            <li><i class="fab fa-google text-success"></i> <strong>Google AdSense:</strong> For displaying relevant advertisements</li>
                            <li><i class="fas fa-font text-info"></i> <strong>Font Services:</strong> For loading web fonts and icons</li>
                            <li><i class="fas fa-cloud text-secondary"></i> <strong>CDN Services:</strong> For faster content delivery</li>
                        </ul>
                    </div>
                    
                    <div class="content-section">
                        <h2>Managing Cookies</h2>
                        <p>You have several options to manage cookies on our website:</p>
                        
                        <div class="cookie-controls">
                            <div class="control-section">
                                <h3><i class="fas fa-sliders-h"></i> Browser Settings</h3>
                                <p>You can control cookies through your browser settings:</p>
                                <ul>
                                    <li>Block all cookies</li>
                                    <li>Allow only essential cookies</li>
                                    <li>Delete existing cookies</li>
                                    <li>Set cookie preferences by website</li>
                                </ul>
                            </div>
                            
                            <div class="control-section">
                                <h3><i class="fas fa-tools"></i> Website Controls</h3>
                                <p>Use our built-in tools to manage your data:</p>
                                <div class="cookie-actions">
                                    <button class="btn-secondary" onclick="clearAllCookies()">
                                        <i class="fas fa-trash"></i> Clear All Cookies
                                    </button>
                                    <button class="btn-secondary" onclick="showCookieInfo()">
                                        <i class="fas fa-info"></i> View Stored Data
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="content-section">
                        <h2>Cookie Consent</h2>
                        <p>By continuing to use our website, you consent to our use of cookies in accordance with this policy. You can withdraw your consent at any time by:</p>
                        <ul>
                            <li>Clearing your browser cookies</li>
                            <li>Using the controls provided on this page</li>
                            <li>Adjusting your browser settings</li>
                            <li>Contacting us directly</li>
                        </ul>
                    </div>
                    
                    <div class="content-section">
                        <h2>Updates to This Policy</h2>
                        <p>We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated "Last updated" date.</p>
                    </div>
                    
                    <div class="content-section">
                        <h2>Contact Information</h2>
                        <p>If you have any questions about our use of cookies, please contact us through our <a href="index.php#contact">Contact section</a>.</p>
                    </div>
                </div>
            </div>
        </section>
    </main>

<script>
    function clearAllCookies() {
        // Clear localStorage
        localStorage.clear();
        
        // Clear sessionStorage
        sessionStorage.clear();
        
        // Clear cookies (client-side accessible ones)
        document.cookie.split(";").forEach(function(c) {
            document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
        });
        
        showAlert('All cookies and stored data have been cleared!', 'success');
        
        // Reload page to reset any stored preferences
        setTimeout(() => {
            location.reload();
        }, 1500);
    }
    
    function showCookieInfo() {
        const data = {
            localStorage: Object.keys(localStorage).length,
            sessionStorage: Object.keys(sessionStorage).length,
            cookies: document.cookie.split(';').filter(c => c.trim()).length,
            theme: localStorage.getItem('theme') || 'default',
            storedKeys: Object.keys(localStorage)
        };
        
        const infoHTML = `
            <div style="text-align: left; padding: 1rem;">
                <h4>Stored Data Information</h4>
                <p><strong>LocalStorage items:</strong> ${data.localStorage}</p>
                <p><strong>SessionStorage items:</strong> ${data.sessionStorage}</p>
                <p><strong>Cookies:</strong> ${data.cookies}</p>
                <p><strong>Current theme:</strong> ${data.theme}</p>
                ${data.storedKeys.length > 0 ? `<p><strong>Stored keys:</strong> ${data.storedKeys.join(', ')}</p>` : ''}
            </div>
        `;
        
        // Create and show info modal
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.5); z-index: 1000; display: flex;
            align-items: center; justify-content: center; padding: 2rem;
        `;
        modal.innerHTML = `
            <div style="background: var(--surface-color); border-radius: 12px; max-width: 500px; width: 100%;">
                <div style="padding: 1rem 2rem; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
                    <h3 style="margin: 0; color: var(--primary-color);">Cookie Information</h3>
                    <button onclick="this.closest('div').parentElement.remove()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--text-secondary);">&times;</button>
                </div>
                ${infoHTML}
            </div>
        `;
        document.body.appendChild(modal);
        
        // Close on background click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }
</script>

<?php include 'footer.php'; ?>