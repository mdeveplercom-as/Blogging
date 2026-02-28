// ===================== Document Ready =====================
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initBackToTop();
    initFormValidation();
    initTableSorting();
    initImageLazyLoading();
    initToastNotifications();
});

// ===================== Mobile Menu Toggle =====================
function initMobileMenu() {
    const menuToggle = document.createElement('button');
    menuToggle.className = 'mobile-menu-toggle d-md-none btn btn-primary';
    menuToggle.innerHTML = '<i class="bi bi-list"></i> Menu';
    menuToggle.style.cssText = `
        position: fixed;
        top: 10px;
        left: 10px;
        z-index: 1000;
        border-radius: 25px;
        padding: 8px 15px;
    `;
    
    document.body.appendChild(menuToggle);
    
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.style.transition = 'all 0.3s ease';
        
        menuToggle.addEventListener('click', function() {
            if (sidebar.style.display === 'block') {
                sidebar.style.display = 'none';
                menuToggle.innerHTML = '<i class="bi bi-list"></i> Menu';
            } else {
                sidebar.style.display = 'block';
                sidebar.style.position = 'fixed';
                sidebar.style.top = '60px';
                sidebar.style.left = '10px';
                sidebar.style.right = '10px';
                sidebar.style.zIndex = '999';
                sidebar.style.borderRadius = '10px';
                sidebar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
                menuToggle.innerHTML = '<i class="bi bi-x"></i> Close';
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
                sidebar.style.display = 'none';
                menuToggle.innerHTML = '<i class="bi bi-list"></i> Menu';
            }
        });
        
        // Initially hide on mobile
        if (window.innerWidth < 768) {
            sidebar.style.display = 'none';
        }
    }
}

// ===================== Back to Top Button =====================
function initBackToTop() {
    const backToTopBtn = document.createElement('div');
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.innerHTML = '<i class="bi bi-chevron-up"></i>';
    document.body.appendChild(backToTopBtn);
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===================== Form Validation =====================
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    showToast('Please fill in all required fields', 'error');
                    field.style.borderColor = '#dc3545';
                    isValid = false;
                    
                    field.addEventListener('input', function() {
                        this.style.borderColor = '#ddd';
                    });
                }
            });
            
            if (!isValid) {
                e.preventDefault();
            } else {
                // Show loading spinner
                const submitBtn = form.querySelector('button[type="submit"]');
                if (submitBtn) {
                    const originalText = submitBtn.innerHTML;
                    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Processing...';
                    submitBtn.disabled = true;
                    
                    // Revert after 3 seconds (in case of error)
                    setTimeout(() => {
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                    }, 3000);
                }
            }
        });
    });
}

// ===================== Table Sorting =====================
function initTableSorting() {
    const tables = document.querySelectorAll('table.table');
    
    tables.forEach(table => {
        const headers = table.querySelectorAll('th');
        headers.forEach((header, index) => {
            if (!header.classList.contains('no-sort')) {
                header.style.cursor = 'pointer';
                header.title = 'Click to sort';
                
                header.addEventListener('click', function() {
                    sortTable(table, index);
                });
            }
        });
    });
}

function sortTable(table, column) {
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    const isAscending = table.dataset.sortOrder === 'asc';
    
    rows.sort((a, b) => {
        const aText = a.children[column].textContent.trim();
        const bText = b.children[column].textContent.trim();
        
        // Try to compare as numbers
        const aNum = parseFloat(aText);
        const bNum = parseFloat(bText);
        
        if (!isNaN(aNum) && !isNaN(bNum)) {
            return isAscending ? aNum - bNum : bNum - aNum;
        }
        
        // Otherwise compare as strings
        return isAscending ? 
            aText.localeCompare(bText) : 
            bText.localeCompare(aText);
    });
    
    // Remove existing rows
    while (tbody.firstChild) {
        tbody.removeChild(tbody.firstChild);
    }
    
    // Add sorted rows
    rows.forEach(row => tbody.appendChild(row));
    
    // Toggle sort order
    table.dataset.sortOrder = isAscending ? 'desc' : 'asc';
    
    // Update header indicators
    updateSortIndicators(table, column);
}

function updateSortIndicators(table, sortedColumn) {
    const headers = table.querySelectorAll('th');
    headers.forEach(header => {
        header.innerHTML = header.innerHTML.replace(/ [↑↓]$/, '');
    });
    
    const sortedHeader = headers[sortedColumn];
    const indicator = table.dataset.sortOrder === 'asc' ? ' ↑' : ' ↓';
    sortedHeader.innerHTML += indicator;
}

// ===================== Image Lazy Loading =====================
function initImageLazyLoading() {
    const images = document.querySelectorAll('img:not([loading="lazy"])');
    
    images.forEach(img => {
        img.loading = 'lazy';
        
        // Add fade-in effect
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
        
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
    });
}

// ===================== Toast Notifications =====================
function initToastNotifications() {
    // Check for Django messages
    const messages = document.querySelectorAll('.alert');
    messages.forEach(msg => {
        const type = msg.classList.contains('alert-success') ? 'success' :
                     msg.classList.contains('alert-danger') ? 'error' :
                     msg.classList.contains('alert-warning') ? 'warning' : 'info';
        
        showToast(msg.textContent, type, 5000);
    });
}

function showToast(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `alert-message alert-${type}`;
    
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        warning: '#ffc107',
        info: '#17a2b8'
    };
    
    toast.style.cssText = `
        background: ${colors[type]};
        color: white;
        font-weight: 500;
    `;
    
    const icon = type === 'success' ? '✓' :
                 type === 'error' ? '✗' :
                 type === 'warning' ? '⚠' : 'ℹ';
    
    toast.innerHTML = `
        <div style="display: flex; align-items: center;">
            <span style="margin-right: 10px; font-size: 1.2rem;">${icon}</span>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Auto remove after duration
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, duration);
    
    // Click to dismiss
    toast.addEventListener('click', function() {
        document.body.removeChild(this);
    });
}

// ===================== Responsive Table =====================
function makeTableResponsive() {
    const tables = document.querySelectorAll('.table-responsive table');
    
    tables.forEach(table => {
        const headers = [];
        table.querySelectorAll('th').forEach(th => {
            headers.push(th.textContent);
        });
        
        table.querySelectorAll('tbody tr').forEach(row => {
            row.querySelectorAll('td').forEach((td, index) => {
                if (window.innerWidth < 768) {
                    td.setAttribute('data-label', headers[index]);
                } else {
                    td.removeAttribute('data-label');
                }
            });
        });
    });
}

// ===================== Window Resize Handler =====================
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        makeTableResponsive();
    }, 250);
});

// ===================== Utility Functions =====================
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

function copyToClipboard(text) {
    navigator.clipboard.writeText(text)
        .then(() => showToast('Copied to clipboard!', 'success'))
        .catch(() => showToast('Failed to copy', 'error'));
}

// ===================== Export Functions =====================
window.BloggingApp = {
    showToast,
    copyToClipboard,
    makeTableResponsive
};

// Initialize on load
makeTableResponsive();