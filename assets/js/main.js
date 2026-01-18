// Python Learning Playground - Main JavaScript

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeCopyButtons();
    initializeProgressTracking();
    initializeMobileMenu();
    initializeSmoothScroll();
});

// Copy code functionality
function initializeCopyButtons() {
    // Add copy buttons to all code blocks
    const codeBlocks = document.querySelectorAll('pre[class*="language-"]');

    codeBlocks.forEach(block => {
        // Create wrapper if not exists
        if (!block.parentElement.classList.contains('code-block-wrapper')) {
            const wrapper = document.createElement('div');
            wrapper.className = 'code-block-wrapper';
            block.parentNode.insertBefore(wrapper, block);
            wrapper.appendChild(block);
        }

        // Create copy button
        const button = document.createElement('button');
        button.className = 'copy-button';
        button.textContent = 'Copy';
        button.setAttribute('aria-label', 'Copy code to clipboard');

        // Insert button
        block.parentElement.insertBefore(button, block);

        // Add click handler
        button.addEventListener('click', async function() {
            const code = block.querySelector('code').textContent;

            try {
                await navigator.clipboard.writeText(code);

                // Visual feedback
                button.textContent = 'Copied!';
                button.classList.add('copied');

                // Reset after 2 seconds
                setTimeout(() => {
                    button.textContent = 'Copy';
                    button.classList.remove('copied');
                }, 2000);
            } catch (err) {
                console.error('Failed to copy code:', err);
                button.textContent = 'Error';
                setTimeout(() => {
                    button.textContent = 'Copy';
                }, 2000);
            }
        });
    });
}

// Progress tracking with localStorage
function initializeProgressTracking() {
    const checkboxes = document.querySelectorAll('.progress-checkbox');
    const storageKey = 'python-playground-progress';

    // Load saved progress
    const savedProgress = JSON.parse(localStorage.getItem(storageKey) || '{}');

    checkboxes.forEach(checkbox => {
        const itemId = checkbox.dataset.itemId;

        // Restore saved state
        if (savedProgress[itemId]) {
            checkbox.checked = true;
        }

        // Save on change
        checkbox.addEventListener('change', function() {
            savedProgress[itemId] = this.checked;
            localStorage.setItem(storageKey, JSON.stringify(savedProgress));

            // Update progress indicator if exists
            updateProgressIndicator();
        });
    });

    // Initial progress update
    updateProgressIndicator();
}

// Update progress indicator
function updateProgressIndicator() {
    const progressBar = document.getElementById('progress-bar');
    if (!progressBar) return;

    const checkboxes = document.querySelectorAll('.progress-checkbox');
    const total = checkboxes.length;
    const checked = document.querySelectorAll('.progress-checkbox:checked').length;

    if (total > 0) {
        const percentage = Math.round((checked / total) * 100);
        progressBar.style.width = percentage + '%';
        progressBar.textContent = percentage + '%';
    }
}

// Mobile menu toggle
function initializeMobileMenu() {
    const menuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');

            // Update button icon/text
            const isActive = mobileMenu.classList.contains('active');
            this.textContent = isActive ? '✕ Close' : '☰ Menu';
        });

        // Close menu when clicking a link
        const menuLinks = mobileMenu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.remove('active');
                menuButton.textContent = '☰ Menu';
            });
        });
    }
}

// Smooth scroll for anchor links
function initializeSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // Skip if href is just "#"
            if (href === '#') return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Search functionality (for future enhancement)
function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    if (!searchInput || !searchResults) return;

    let debounceTimer;

    searchInput.addEventListener('input', function() {
        clearTimeout(debounceTimer);

        debounceTimer = setTimeout(() => {
            const query = this.value.trim().toLowerCase();

            if (query.length < 2) {
                searchResults.innerHTML = '';
                searchResults.classList.add('hidden');
                return;
            }

            // Perform search (implement based on your needs)
            performSearch(query);
        }, 300);
    });
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K to focus search (if implemented)
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.focus();
        }
    }
});

// Utility: Get current module number from URL
function getCurrentModuleNumber() {
    const path = window.location.pathname;
    const match = path.match(/module-(\d+)/);
    return match ? parseInt(match[1]) : null;
}

// Utility: Format code with syntax highlighting
function highlightCode() {
    if (typeof Prism !== 'undefined') {
        Prism.highlightAll();
    }
}

// Call highlight on load
highlightCode();
