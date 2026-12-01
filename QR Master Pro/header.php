<?php
// Set default values
$default_title = 'QR Master Pro - Free QR Code Generator & Scanner';
$default_description = 'Free online QR code generator and scanner. Create custom QR codes for URLs, text, emails, WiFi, and more. Scan QR codes from images with our secure, client-side tool.';

// Use page-specific values or defaults
$full_title = isset($page_title) && $page_title ? $page_title . ' - QR Tool' : $default_title;
$meta_description = isset($page_description) && $page_description ? $page_description : $default_description;
$current_url = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? 'https' : 'http') . '://' . $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI'];
?>
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $full_title; ?></title>
    <meta name="description" content="<?php echo $meta_description; ?>">
    <meta name="keywords" content="QR code generator, QR scanner, free QR codes, barcode generator, QR code maker">
    <meta name="author" content="QR Master Pro">
    
    <!-- Open Graph Meta Tags -->
    <meta property="og:title" content="<?php echo $full_title; ?>">
    <meta property="og:description" content="<?php echo $meta_description; ?>">
    <meta property="og:type" content="website">
    <meta property="og:url" content="<?php echo $current_url; ?>">
    
    <!-- Twitter Card Meta Tags -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="<?php echo $full_title; ?>">
    <meta name="twitter:description" content="<?php echo $meta_description; ?>">
    
    <!-- Stylesheets -->
    <link rel="stylesheet" href="assets/css/style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    
    <!-- Canonical URL -->
    <link rel="canonical" href="<?php echo $current_url; ?>">
    
    <!-- Favicon (placeholder) -->
    <!-- <link rel="icon" type="image/x-icon" href="/favicon.ico"> -->
    
    <!-- Structured Data -->
    <script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "name": "QR Master Pro",
        "description": "Free online QR code generator and scanner",
        "url": "<?php echo (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? 'https' : 'http') . '://' . $_SERVER['HTTP_HOST']; ?>",
        "applicationCategory": "UtilityApplication",
        "operatingSystem": "Web Browser",
        "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
        }
    }
    </script>
</head>
<body>
    <header class="header">
        <div class="container">
            <div class="header-content">
                <div class="logo">
                    <a href="index.php" style="display: flex; align-items: center; text-decoration: none; color: inherit;">
                        <svg viewBox="0 0 40 40" class="logo-icon">
                            <rect x="2" y="2" width="36" height="36" fill="none" stroke="var(--primary-color)" stroke-width="2"/>
                            <rect x="6" y="6" width="6" height="6" fill="var(--primary-color)"/>
                            <rect x="28" y="6" width="6" height="6" fill="var(--primary-color)"/>
                            <rect x="6" y="28" width="6" height="6" fill="var(--primary-color)"/>
                            <rect x="16" y="16" width="8" height="8" fill="var(--primary-color)"/>
                            <rect x="8" y="8" width="6" height="6" fill="white"/>
                            <rect x="26" y="8" width="6" height="6" fill="white"/>
                            <rect x="8" y="26" width="6" height="6" fill="white"/>
                            <rect x="16" y="16" width="8" height="8" fill="white"/>
                            <rect x="18" y="18" width="4" height="4" fill="var(--primary-color)"/>
                        </svg>
                        <span class="logo-text">Super QR Tool</span>
                    </a>
                </div>
                <nav class="header-nav">
                    <a href="admin.php" class="admin-panel-btn" title="Admin Panel">
                        <i class="fas fa-cog"></i>
                        <span>Admin</span>
                    </a>
                    <?php if (basename($_SERVER['PHP_SELF']) !== 'index.php'): ?>
                        <a href="index.php" class="btn-secondary">
                            <i class="fas fa-home"></i> Back to Home
                        </a>
                    <?php endif; ?>
                    <button class="theme-toggle" id="themeToggle" aria-label="Toggle theme">
                        <i class="fas fa-sun"></i>
                        <i class="fas fa-moon"></i>
                    </button>
                </nav>
            </div>
        </div>
    </header>