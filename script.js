// Enhanced Language switcher functionality with persistence
document.addEventListener('DOMContentLoaded', function() {
    // Initialize theme and language from localStorage
    initializeTheme();
    initializeLanguage();
    initializeAuth();
    initializeSearch();
    initializeFavorites();
    initializePriceFilter();
});

function initializeLanguage() {
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'ar';
    const savedDirection = localStorage.getItem('selectedDirection') || 'rtl';
    
    const html = document.documentElement;
    html.setAttribute('lang', savedLanguage);
    html.setAttribute('dir', savedDirection);
    
    const languageSwitcher = document.getElementById('languageSwitcher');
    if (languageSwitcher) {
        const buttonText = languageSwitcher.querySelector('span');
        buttonText.textContent = savedLanguage === 'ar' ? 'العربية' : 'English';
        
        languageSwitcher.addEventListener('click', function() {
            const currentDir = html.getAttribute('dir');
            const currentLang = html.getAttribute('lang');
            
            if (currentDir === 'rtl') {
                html.setAttribute('dir', 'ltr');
                html.setAttribute('lang', 'en');
                buttonText.textContent = 'English';
                localStorage.setItem('selectedLanguage', 'en');
                localStorage.setItem('selectedDirection', 'ltr');
                updateContentToEnglish();
            } else {
                html.setAttribute('dir', 'rtl');
                html.setAttribute('lang', 'ar');
                buttonText.textContent = 'العربية';
                localStorage.setItem('selectedLanguage', 'ar');
                localStorage.setItem('selectedDirection', 'rtl');
                updateContentToArabic();
            }
        });
    }
    
    // Apply initial content translation
    if (savedLanguage === 'en') {
        updateContentToEnglish();
    } else {
        updateContentToArabic();
    }
}

// Dark Mode functionality
function initializeTheme() {
    const savedTheme = localStorage.getItem('selectedTheme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const themeIcon = themeToggle.querySelector('i');
        const themeText = themeToggle.querySelector('span');
        
        updateThemeButton(savedTheme, themeIcon, themeText);
        
        themeToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('selectedTheme', newTheme);
            updateThemeButton(newTheme, themeIcon, themeText);
        });
    }
}

function updateThemeButton(theme, icon, text) {
    if (theme === 'dark') {
        icon.className = 'fas fa-sun';
        text.textContent = document.documentElement.getAttribute('lang') === 'ar' ? 'الوضع النهاري' : 'Light Mode';
    } else {
        icon.className = 'fas fa-moon';
        text.textContent = document.documentElement.getAttribute('lang') === 'ar' ? 'الوضع الليلي' : 'Dark Mode';
    }
}

// Content translation functions
function updateContentToEnglish() {
    // Update navigation
    const navLinks = document.querySelectorAll('.nav-link');
    const navTexts = ['Home', 'Cars', 'Real Estate', 'Electronics', 'Jobs', 'Services'];
    navLinks.forEach((link, index) => {
        if (index < navTexts.length) {
            link.textContent = navTexts[index];
        }
    });

    // Update search section
    document.querySelector('.search-title').textContent = 'Search for anything in Libya';
    document.querySelector('.search-subtitle').textContent = 'Libya\'s #1 classified ads platform - Buy and sell easily';
    document.querySelector('.search-input').placeholder = 'Search for cars, real estate, electronics...';
    document.querySelector('.search-button').innerHTML = '<i class="fas fa-search"></i> Search';

    // Update categories
    const categoryTitles = document.querySelectorAll('.category-title');
    const categoryNames = ['Cars', 'Real Estate', 'Electronics', 'Jobs', 'Services', 'Clothing'];
    categoryTitles.forEach((title, index) => {
        if (index < categoryNames.length) {
            title.textContent = categoryNames[index];
        }
    });

    // Update section titles
    document.querySelectorAll('.section-title').forEach((title, index) => {
        if (index === 0) title.textContent = 'Browse Categories';
        if (index === 1) title.textContent = 'Featured Listings';
    });

    // Update listing content
    const listingTitles = document.querySelectorAll('.listing-title');
    const listingNames = ['Toyota Camry 2020', 'Apartment for Rent in Benghazi', 'iPhone 13 Pro - New', 'Civil Engineer Needed'];
    listingTitles.forEach((title, index) => {
        if (index < listingNames.length) {
            title.textContent = listingNames[index];
        }
    });

    // Update footer
    const footerSections = document.querySelectorAll('.footer-section h3');
    const footerTitles = ['OpenSooq Libya', 'Categories', 'Help', 'Follow Us'];
    footerSections.forEach((title, index) => {
        if (index < footerTitles.length) {
            title.textContent = footerTitles[index];
        }
    });
}

function updateContentToArabic() {
    // Update navigation
    const navLinks = document.querySelectorAll('.nav-link');
    const navTexts = ['الرئيسية', 'السيارات', 'العقارات', 'الإلكترونيات', 'الوظائف', 'الخدمات'];
    navLinks.forEach((link, index) => {
        if (index < navTexts.length) {
            link.textContent = navTexts[index];
        }
    });

    // Update search section
    document.querySelector('.search-title').textContent = 'ابحث عن أي شيء في ليبيا';
    document.querySelector('.search-subtitle').textContent = 'منصة الإعلانات المبوبة الأولى في ليبيا - اشتري وبيع بسهولة';
    document.querySelector('.search-input').placeholder = 'ابحث عن سيارات، عقارات، إلكترونيات...';
    document.querySelector('.search-button').innerHTML = '<i class="fas fa-search"></i> بحث';

    // Update categories
    const categoryTitles = document.querySelectorAll('.category-title');
    const categoryNames = ['السيارات', 'العقارات', 'الإلكترونيات', 'الوظائف', 'الخدمات', 'الملابس'];
    categoryTitles.forEach((title, index) => {
        if (index < categoryNames.length) {
            title.textContent = categoryNames[index];
        }
    });

    // Update section titles
    document.querySelectorAll('.section-title').forEach((title, index) => {
        if (index === 0) title.textContent = 'تصفح الفئات';
        if (index === 1) title.textContent = 'إعلانات مميزة';
    });

    // Update listing content
    const listingTitles = document.querySelectorAll('.listing-title');
    const listingNames = ['سيارة تويوتا كامري 2020', 'شقة للإيجار في بنغازي', 'آيفون 13 برو - جديد', 'مطلوب مهندس مدني'];
    listingTitles.forEach((title, index) => {
        if (index < listingNames.length) {
            title.textContent = listingNames[index];
        }
    });

    // Update footer
    const footerSections = document.querySelectorAll('.footer-section h3');
    const footerTitles = ['OpenSooq Libya', 'الفئات', 'المساعدة', 'تابعنا'];
    footerSections.forEach((title, index) => {
        if (index < footerTitles.length) {
            title.textContent = footerTitles[index];
        }
    });
}

// Mobile menu toggle
document.querySelector('.mobile-menu-toggle').addEventListener('click', function() {
    const nav = document.querySelector('.nav');
    nav.classList.toggle('show');
    
    // Update aria-expanded for accessibility
    const isExpanded = nav.classList.contains('show');
    this.setAttribute('aria-expanded', isExpanded);
});

// Search form submission
document.querySelector('.search-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const searchInput = this.querySelector('input[type="text"]');
    const categorySelect = this.querySelector('select');
    
    // Show loading state
    const searchButton = this.querySelector('.search-button');
    const originalText = searchButton.innerHTML;
    searchButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
    searchButton.disabled = true;
    
    // Simulate search (replace with actual search functionality)
    setTimeout(() => {
        searchButton.innerHTML = originalText;
        searchButton.disabled = false;
        
        // Show search results (you can implement actual search logic here)
        console.log('Search submitted:', {
            query: searchInput.value,
            category: categorySelect.value
        });
        
        // Optional: Show a success message
        showNotification('Search completed!', 'success');
    }, 1500);
});

// Floating post button
document.querySelector('.floating-post-button').addEventListener('click', function() {
    // Add post ad functionality here
    console.log('Post ad clicked');
    
    // Show a modal or navigate to post page
    showNotification('Opening post ad form...', 'info');
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe all cards for animation
document.querySelectorAll('.category-card, .listing-card').forEach(card => {
    observer.observe(card);
});

// Accessibility improvements
document.addEventListener('keydown', function(e) {
    // Escape key to close mobile menu
    if (e.key === 'Escape') {
        const nav = document.querySelector('.nav');
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        
        if (nav.classList.contains('show')) {
            nav.classList.remove('show');
            mobileToggle.setAttribute('aria-expanded', 'false');
        }
    }
    
    // Enter key on search form
    if (e.key === 'Enter' && e.target.closest('.search-form')) {
        e.preventDefault();
        document.querySelector('.search-form').dispatchEvent(new Event('submit'));
    }
});

// Add loading states
function showLoading(element) {
    element.classList.add('loading');
}

function hideLoading(element) {
    element.classList.remove('loading');
}

// Notification system
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close" aria-label="Close notification">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);
        z-index: 10000;
        max-width: 400px;
        animation: slideIn 0.3s ease-out;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    });
}

// Add notification animations to CSS
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0.25rem;
        border-radius: 0.25rem;
        transition: background-color 0.2s ease;
    }
    
    .notification-close:hover {
        background: rgba(255, 255, 255, 0.2);
    }
`;
document.head.appendChild(notificationStyles);

// Responsive navigation
function handleResize() {
    const nav = document.querySelector('.nav');
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    
    if (window.innerWidth > 768) {
        nav.classList.remove('show');
        mobileToggle.setAttribute('aria-expanded', 'false');
    }
}

window.addEventListener('resize', handleResize);
handleResize(); // Initial call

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

// Add hover effects for better UX
document.querySelectorAll('.category-card, .listing-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = this.classList.contains('category-card') ? 'translateY(-4px)' : 'translateY(-2px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Performance optimization: Debounce resize handler
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

const debouncedResize = debounce(handleResize, 250);
window.addEventListener('resize', debouncedResize);

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Add any initialization code here
    console.log('OpenSooq Libya redesign loaded successfully!');
    
    // Set initial aria-expanded for mobile menu
    document.querySelector('.mobile-menu-toggle').setAttribute('aria-expanded', 'false');
    
    // Add focus management for mobile menu
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');
    
    mobileToggle.addEventListener('click', function() {
        if (nav.classList.contains('show')) {
            // Focus first nav link when menu opens
            const firstNavLink = nav.querySelector('.nav-link');
            if (firstNavLink) {
                setTimeout(() => firstNavLink.focus(), 100);
            }
        }
    });
});

// Authentication Management
function initializeAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userName = localStorage.getItem('userName');
    
    const loginLink = document.getElementById('loginLink');
    const signupLink = document.getElementById('signupLink');
    const userMenu = document.getElementById('userMenu');
    const userNameSpan = document.getElementById('userName');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (isLoggedIn && userName) {
        if (loginLink) loginLink.style.display = 'none';
        if (signupLink) signupLink.style.display = 'none';
        if (userMenu) userMenu.style.display = 'flex';
        if (userNameSpan) userNameSpan.textContent = userName;
    } else {
        if (loginLink) loginLink.style.display = 'flex';
        if (signupLink) signupLink.style.display = 'flex';
        if (userMenu) userMenu.style.display = 'none';
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('userName');
            localStorage.removeItem('userFavorites');
            location.reload();
        });
    }
}

// Enhanced Search Functionality
function initializeSearch() {
    const searchForm = document.getElementById('searchForm');
    const searchInput = document.getElementById('searchInput');
    const categorySelect = document.getElementById('categorySelect');
    const searchButton = document.getElementById('searchButton');
    
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            performSearch();
        });
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                performSearch();
            }
        });
    }
    
    if (searchButton) {
        searchButton.addEventListener('click', function(e) {
            e.preventDefault();
            performSearch();
        });
    }
}

function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const categorySelect = document.getElementById('categorySelect');
    const minPrice = document.getElementById('minPrice');
    const maxPrice = document.getElementById('maxPrice');
    
    const searchQuery = searchInput ? searchInput.value.trim() : '';
    const category = categorySelect ? categorySelect.value : '';
    const minPriceValue = minPrice ? minPrice.value : '';
    const maxPriceValue = maxPrice ? maxPrice.value : '';
    
    // Store search parameters
    const searchParams = {
        query: searchQuery,
        category: category,
        minPrice: minPriceValue,
        maxPrice: maxPriceValue,
        timestamp: Date.now()
    };
    
    localStorage.setItem('lastSearch', JSON.stringify(searchParams));
    
    // Simulate search results (in a real app, this would make an API call)
    filterListings(searchParams);
    
    // Show search feedback
    showSearchFeedback(searchQuery, category);
}

function filterListings(params) {
    const listings = document.querySelectorAll('.listing-card');
    let visibleCount = 0;
    
    listings.forEach(listing => {
        const title = listing.querySelector('.listing-title')?.textContent.toLowerCase() || '';
        const price = parseFloat(listing.querySelector('.listing-price')?.textContent.replace(/[^\d.]/g, '') || '0');
        
        let shouldShow = true;
        
        // Filter by search query
        if (params.query && !title.includes(params.query.toLowerCase())) {
            shouldShow = false;
        }
        
        // Filter by price range
        if (params.minPrice && price < parseFloat(params.minPrice)) {
            shouldShow = false;
        }
        if (params.maxPrice && price > parseFloat(params.maxPrice)) {
            shouldShow = false;
        }
        
        // Filter by category (basic implementation)
        if (params.category) {
            const categoryMatch = {
                'cars': ['سيارة', 'car'],
                'real-estate': ['شقة', 'منزل', 'عقار', 'apartment', 'house'],
                'electronics': ['آيفون', 'هاتف', 'جهاز', 'phone', 'iphone'],
                'jobs': ['وظيفة', 'عمل', 'job', 'work'],
                'services': ['خدمة', 'service'],
                'family': ['طفل', 'أطفال', 'أمومة', 'baby', 'family']
            };
            
            const categoryKeywords = categoryMatch[params.category] || [];
            const hasMatch = categoryKeywords.some(keyword => title.includes(keyword));
            if (!hasMatch) {
                shouldShow = false;
            }
        }
        
        listing.style.display = shouldShow ? 'block' : 'none';
        if (shouldShow) visibleCount++;
    });
    
    // Update results count
    updateSearchResults(visibleCount);
}

function showSearchFeedback(query, category) {
    const currentLang = document.documentElement.getAttribute('lang');
    let message = '';
    
    if (currentLang === 'ar') {
        message = `البحث عن: "${query}"`;
        if (category) message += ` في فئة: ${getCategoryNameAr(category)}`;
    } else {
        message = `Searching for: "${query}"`;
        if (category) message += ` in category: ${getCategoryNameEn(category)}`;
    }
    
    // Create or update search feedback element
    let feedbackEl = document.getElementById('searchFeedback');
    if (!feedbackEl) {
        feedbackEl = document.createElement('div');
        feedbackEl.id = 'searchFeedback';
        feedbackEl.style.cssText = `
            background: var(--primary-color);
            color: white;
            padding: 1rem;
            border-radius: 0.5rem;
            margin: 1rem 0;
            text-align: center;
            font-weight: 500;
        `;
        const searchSection = document.querySelector('.search-section');
        if (searchSection) {
            searchSection.appendChild(feedbackEl);
        }
    }
    
    feedbackEl.textContent = message;
    
    // Auto-hide after 3 seconds
    setTimeout(() => {
        if (feedbackEl) {
            feedbackEl.style.display = 'none';
        }
    }, 3000);
}

function updateSearchResults(count) {
    const currentLang = document.documentElement.getAttribute('lang');
    let resultsText = '';
    
    if (currentLang === 'ar') {
        resultsText = count === 0 ? 'لا توجد نتائج' : `تم العثور على ${count} إعلان`;
    } else {
        resultsText = count === 0 ? 'No results found' : `Found ${count} listings`;
    }
    
    let resultsEl = document.getElementById('searchResults');
    if (!resultsEl) {
        resultsEl = document.createElement('div');
        resultsEl.id = 'searchResults';
        resultsEl.style.cssText = `
            color: var(--text-secondary);
            font-size: 0.9rem;
            margin: 1rem 0;
            text-align: center;
        `;
        const listingsSection = document.querySelector('.listings-section');
        if (listingsSection) {
            listingsSection.insertBefore(resultsEl, listingsSection.firstChild);
        }
    }
    
    resultsEl.textContent = resultsText;
}

// Price Filter Functionality
function initializePriceFilter() {
    const applyPriceFilter = document.getElementById('applyPriceFilter');
    const minPrice = document.getElementById('minPrice');
    const maxPrice = document.getElementById('maxPrice');
    
    if (applyPriceFilter) {
        applyPriceFilter.addEventListener('click', function() {
            performSearch(); // This will include price filtering
        });
    }
    
    // Auto-apply on Enter key
    if (minPrice) {
        minPrice.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    if (maxPrice) {
        maxPrice.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

// Favorites/Wishlist Functionality
function initializeFavorites() {
    const favoriteButtons = document.querySelectorAll('.favorite-button');
    const userFavorites = JSON.parse(localStorage.getItem('userFavorites') || '[]');
    
    favoriteButtons.forEach(button => {
        const listingId = button.getAttribute('data-listing-id');
        const icon = button.querySelector('i');
        
        // Set initial state
        if (userFavorites.includes(listingId)) {
            icon.className = 'fas fa-heart';
            button.classList.add('active');
        }
        
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(listingId, button, icon);
        });
    });
}

function toggleFavorite(listingId, button, icon) {
    let userFavorites = JSON.parse(localStorage.getItem('userFavorites') || '[]');
    const isCurrentlyFavorited = userFavorites.includes(listingId);
    
    if (isCurrentlyFavorited) {
        // Remove from favorites
        userFavorites = userFavorites.filter(id => id !== listingId);
        icon.className = 'far fa-heart';
        button.classList.remove('active');
    } else {
        // Add to favorites
        userFavorites.push(listingId);
        icon.className = 'fas fa-heart';
        button.classList.add('active');
    }
    
    localStorage.setItem('userFavorites', JSON.stringify(userFavorites));
    
    // Show feedback
    showFavoritesFeedback(isCurrentlyFavorited);
}

function showFavoritesFeedback(wasRemoved) {
    const currentLang = document.documentElement.getAttribute('lang');
    const message = wasRemoved 
        ? (currentLang === 'ar' ? 'تم إزالة الإعلان من المفضلة' : 'Removed from favorites')
        : (currentLang === 'ar' ? 'تم إضافة الإعلان للمفضلة' : 'Added to favorites');
    
    // Create temporary feedback
    const feedback = document.createElement('div');
    feedback.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${wasRemoved ? '#ef4444' : '#10b981'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        z-index: 10000;
        font-weight: 500;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    `;
    feedback.textContent = message;
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        document.body.removeChild(feedback);
    }, 2000);
}

// Helper functions for category names
function getCategoryNameAr(category) {
    const names = {
        'cars': 'السيارات',
        'real-estate': 'العقارات',
        'electronics': 'الإلكترونيات',
        'jobs': 'الوظائف',
        'services': 'الخدمات',
        'family': 'الأسرة والأمومة'
    };
    return names[category] || category;
}

function getCategoryNameEn(category) {
    const names = {
        'cars': 'Cars',
        'real-estate': 'Real Estate',
        'electronics': 'Electronics',
        'jobs': 'Jobs',
        'services': 'Services',
        'family': 'Family & Motherhood'
    };
    return names[category] || category;
} 