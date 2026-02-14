// Form Validation
document.addEventListener('DOMContentLoaded', function() {
    const registrationForm = document.querySelector('form[action="/submit-form"]');
    const contactForm = document.querySelector('form[action="/contact"]');
    const searchForm = document.querySelector('form[action="/search"]');

    // Registration Form Validation
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            validateRegistrationForm(this);
        });
    }

    // Contact Form Validation
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            validateContactForm(this);
        });
    }

    // Search Form
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            performSearch(this);
        });
    }

    // Add smooth scroll for navigation links
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Add hover effects to image maps
    addImageMapHoverEffects();
});

function validateRegistrationForm(form) {
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmpass').value;
    const email = document.getElementById('email').value;
    const username = document.getElementById('username').value;

    // Validate passwords match
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return false;
    }

    // Validate password strength
    if (password.length < 8) {
        alert('Password must be at least 8 characters long!');
        return false;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address!');
        return false;
    }

    // Validate username length
    if (username.length < 4) {
        alert('Username must be at least 4 characters long!');
        return false;
    }

    // Check if terms are accepted
    if (!document.getElementById('terms').checked) {
        alert('You must agree to the terms and conditions!');
        return false;
    }

    // If all validations pass
    alert('Registration form is valid! Data would be submitted to server.');
    console.log('Form data:', new FormData(form));
    // form.submit(); // Uncomment to actually submit
}

function validateContactForm(form) {
    const email = document.getElementById('contact-email').value;
    const message = document.getElementById('message').value;

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address!');
        return false;
    }

    // Validate message length
    if (message.length < 10) {
        alert('Message must be at least 10 characters long!');
        return false;
    }

    alert('Contact form is valid! Your message would be sent.');
    console.log('Form data:', new FormData(form));
    // form.submit(); // Uncomment to actually submit
}

function performSearch(form) {
    const searchQuery = form.querySelector('input[name="q"]').value;
    if (searchQuery.trim() === '') {
        alert('Please enter a search term!');
        return false;
    }
    alert('Searching for: ' + searchQuery);
    console.log('Search query:', searchQuery);
    // window.location.href = '/search?q=' + encodeURIComponent(searchQuery); // Uncomment for actual search
}

function addImageMapHoverEffects() {
    const mapAreas = document.querySelectorAll('map area');
    
    mapAreas.forEach(area => {
        area.addEventListener('mouseenter', function() {
            const title = this.getAttribute('title');
            console.log('Hovering over:', title);
        });

        area.addEventListener('click', function(e) {
            const alt = this.getAttribute('alt');
            console.log('Clicked on:', alt);
        });
    });
}

// Add real-time form field validation
document.addEventListener('DOMContentLoaded', function() {
    // Email validation in real-time
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (this.value && !emailRegex.test(this.value)) {
                this.style.borderColor = '#e74c3c';
                this.title = 'Invalid email format';
            } else {
                this.style.borderColor = '#ddd';
                this.title = '';
            }
        });
    });

    // Phone validation
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', function() {
            this.value = this.value.replace(/[^\d-]/g, '');
        });
    });

    // Count characters in textarea
    const textareas = document.querySelectorAll('textarea');
    textareas.forEach(textarea => {
        textarea.addEventListener('input', function() {
            console.log('Character count:', this.value.length);
        });
    });
});

// Display selected options
document.addEventListener('DOMContentLoaded', function() {
    const selects = document.querySelectorAll('select');
    selects.forEach(select => {
        select.addEventListener('change', function() {
            console.log(this.name + ' changed to: ' + this.value);
        });
    });

    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            console.log(this.name + ': ' + (this.checked ? 'checked' : 'unchecked'));
        });
    });

    const radios = document.querySelectorAll('input[type="radio"]');
    radios.forEach(radio => {
        radio.addEventListener('change', function() {
            console.log(this.name + ' selected: ' + this.value);
        });
    });
});

// Table sorting functionality
document.addEventListener('DOMContentLoaded', function() {
    const tables = document.querySelectorAll('table');
    
    tables.forEach(table => {
        const headers = table.querySelectorAll('thead th');
        headers.forEach((header, index) => {
            header.style.cursor = 'pointer';
            header.addEventListener('click', function() {
                sortTable(table, index);
            });
        });
    });
});

function sortTable(table, columnIndex) {
    const rows = Array.from(table.querySelectorAll('tbody tr'));
    const isAscending = table.dataset.sortAscending !== 'true';
    
    rows.sort((a, b) => {
        const aValue = a.cells[columnIndex].textContent.trim();
        const bValue = b.cells[columnIndex].textContent.trim();
        
        // Try to parse as number
        const aNum = parseFloat(aValue);
        const bNum = parseFloat(bValue);
        
        if (!isNaN(aNum) && !isNaN(bNum)) {
            return isAscending ? aNum - bNum : bNum - aNum;
        }
        
        // String comparison
        return isAscending ? 
            aValue.localeCompare(bValue) : 
            bValue.localeCompare(aValue);
    });
    
    // Re-append sorted rows
    const tbody = table.querySelector('tbody');
    rows.forEach(row => tbody.appendChild(row));
    
    // Update sort direction
    table.dataset.sortAscending = isAscending;
    
    console.log('Table sorted by column ' + (columnIndex + 1) + ' ' + (isAscending ? 'ascending' : 'descending'));
}

// Highlight table rows on hover
document.addEventListener('DOMContentLoaded', function() {
    const tableRows = document.querySelectorAll('table tbody tr');
    
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#e8f0fe';
        });
        
        row.addEventListener('mouseleave', function() {
            // Reset to original style based on row index
            if (this.parentElement.querySelector('table').classList.contains('data-table')) {
                if (this.rowIndex % 2 === 0) {
                    this.style.backgroundColor = '#f5f5f5';
                } else {
                    this.style.backgroundColor = 'white';
                }
            }
        });
    });
});
