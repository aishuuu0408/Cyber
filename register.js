// Validation functions
function validateUsername(value) {
    if (value.trim() === '') {
        return 'Username is required';
    } else if (value.trim().length < 3) {
        return 'Username must be at least 3 characters';
    } else if (!/^[a-zA-Z0-9_]+$/.test(value.trim())) {
        return 'Username can only contain letters, numbers, and underscores';
    }
    return '';
}

function validateEmail(value) {
    if (value.trim() === '') {
        return 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        return 'Please enter a valid email address';
    }
    return '';
}

function validatePassword(value) {
    if (value === '') {
        return 'Password is required';
    } else if (value.length < 8) {
        return 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) {
        return 'Password must contain uppercase, lowercase, and number';
    }
    return '';
}

function validateConfirmPassword(password, confirmPassword) {
    if (confirmPassword === '') {
        return 'Please confirm your password';
    } else if (password !== confirmPassword) {
        return 'Passwords do not match';
    }
    return '';
}

function showError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + 'Error');
    
    input.classList.add('invalid');
    errorElement.textContent = message;
}

function clearError(fieldId) {
    const input = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + 'Error');
    
    input.classList.remove('invalid');
    errorElement.textContent = '';
}

// Field validation on blur (when leaving field)
document.getElementById('username').addEventListener('blur', function() {
    const error = validateUsername(this.value);
    if (error) {
        showError('username', error);
    } else {
        clearError('username');
    }
});

document.getElementById('email').addEventListener('blur', function() {
    const error = validateEmail(this.value);
    if (error) {
        showError('email', error);
    } else {
        clearError('email');
    }
});

document.getElementById('password').addEventListener('blur', function() {
    const error = validatePassword(this.value);
    if (error) {
        showError('password', error);
    } else {
        clearError('password');
    }
});

document.getElementById('confirmPassword').addEventListener('blur', function() {
    const password = document.getElementById('password').value;
    const error = validateConfirmPassword(password, this.value);
    if (error) {
        showError('confirmPassword', error);
    } else {
        clearError('confirmPassword');
    }
});

// Validate on Tab key press
document.querySelectorAll('#registerForm input').forEach(input => {
    input.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            // Validate current field before moving to next
            setTimeout(() => {
                const fieldId = this.id;
                let error = '';
                
                if (fieldId === 'username') {
                    error = validateUsername(this.value);
                } else if (fieldId === 'email') {
                    error = validateEmail(this.value);
                } else if (fieldId === 'password') {
                    error = validatePassword(this.value);
                } else if (fieldId === 'confirmPassword') {
                    const password = document.getElementById('password').value;
                    error = validateConfirmPassword(password, this.value);
                }
                
                if (error) {
                    showError(fieldId, error);
                } else {
                    clearError(fieldId);
                }
            }, 0);
        }
    });
});

// Form submission
document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    
    let isValid = true;
    
    // Validate all fields
    const usernameError = validateUsername(username.value);
    if (usernameError) {
        showError('username', usernameError);
        isValid = false;
    } else {
        clearError('username');
    }
    
    const emailError = validateEmail(email.value);
    if (emailError) {
        showError('email', emailError);
        isValid = false;
    } else {
        clearError('email');
    }
    
    const passwordError = validatePassword(password.value);
    if (passwordError) {
        showError('password', passwordError);
        isValid = false;
    } else {
        clearError('password');
    }
    
    const confirmPasswordError = validateConfirmPassword(password.value, confirmPassword.value);
    if (confirmPasswordError) {
        showError('confirmPassword', confirmPasswordError);
        isValid = false;
    } else {
        clearError('confirmPassword');
    }
    
    // If all validations pass
    if (isValid) {
        alert('Registration successful! Redirecting to Home page...');
        window.location.href = 'home.html';
    }
});

// Real-time validation on input
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', function() {
        if (this.classList.contains('invalid')) {
            const fieldId = this.id;
            let error = '';
            
            if (fieldId === 'username') {
                error = validateUsername(this.value);
            } else if (fieldId === 'email') {
                error = validateEmail(this.value);
            } else if (fieldId === 'password') {
                error = validatePassword(this.value);
            } else if (fieldId === 'confirmPassword') {
                const password = document.getElementById('password').value;
                error = validateConfirmPassword(password, this.value);
            }
            
            if (!error) {
                clearError(fieldId);
            }
        }
    });
});