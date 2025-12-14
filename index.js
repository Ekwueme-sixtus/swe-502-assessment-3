// Form and input elements
const form = document.getElementById('registrationForm');
const fullNameInput = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const ageInput = document.getElementById('age');

// Error message elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');
const ageError = document.getElementById('ageError');

// Validation functions
function validateFullName() {
    const name = fullNameInput.value.trim();
    const words = name.split(' ').filter(word => word.length > 0);
    
    if (!name) {
        return { isValid: false, message: "Full Name is required" };
    }
    
    if (words.length < 2) {
        return { isValid: false, message: "Must contain at least 2 words" };
    }
    
    return { isValid: true, message: "" };
}

function validateEmail() {
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
        return { isValid: false, message: "Email is required" };
    }
    
    if (!emailRegex.test(email)) {
        return { isValid: false, message: "Please enter a valid email (e.g., example@domain.com)" };
    }
    
    return { isValid: true, message: "" };
}

function validatePassword() {
    const password = passwordInput.value;
    
    if (password.length < 8) {
        return { isValid: false, message: "Password must be at least 8 characters" };
    }
    
    if (!/[A-Z]/.test(password)) {
        return { isValid: false, message: "Password must contain at least one uppercase letter" };
    }
    
    if (!/[0-9]/.test(password)) {
        return { isValid: false, message: "Password must contain at least one number" };
    }
    
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        return { isValid: false, message: "Password must contain at least one special character" };
    }
    
    return { isValid: true, message: "" };
}

function validateConfirmPassword() {
    const confirmPassword = confirmPasswordInput.value;
    const password = passwordInput.value;
    
    if (!confirmPassword) {
        return { isValid: false, message: "Please confirm your password" };
    }
    
    if (confirmPassword !== password) {
        return { isValid: false, message: "Passwords do not match" };
    }
    
    return { isValid: true, message: "" };
}

function validateAge() {
    const age = ageInput.value;
    const ageNum = parseInt(age);
    
    if (!age) {
        return { isValid: false, message: "Age is required" };
    }
    
    if (isNaN(ageNum)) {
        return { isValid: false, message: "Age must be a number" };
    }
    
    if (ageNum < 18) {
        return { isValid: false, message: "You must be 18 years or older" };
    }
    
    return { isValid: true, message: "" };
}

// Display error messages
function showError(inputElement, errorElement, message) {
    errorElement.textContent = message;
    errorElement.style.display = 'block';
    inputElement.classList.remove('success');
    inputElement.classList.add('error');
}

function clearError(inputElement, errorElement) {
    errorElement.textContent = '';
    errorElement.style.display = 'none';
    inputElement.classList.remove('error');
    inputElement.classList.add('success');
}

// Real-time validation (Bonus feature)
function setupRealTimeValidation() {
    // Full Name validation
    fullNameInput.addEventListener('blur', function() {
        const result = validateFullName();
        if (result.isValid) {
            clearError(fullNameInput, nameError);
        } else {
            showError(fullNameInput, nameError, result.message);
        }
    });
    
    // Email validation
    emailInput.addEventListener('blur', function() {
        const result = validateEmail();
        if (result.isValid) {
            clearError(emailInput, emailError);
        } else {
            showError(emailInput, emailError, result.message);
        }
    });
    
    // Password validation
    passwordInput.addEventListener('blur', function() {
        const result = validatePassword();
        if (result.isValid) {
            clearError(passwordInput, passwordError);
        } else {
            showError(passwordInput, passwordError, result.message);
        }
        
        // Also validate confirm password if it has value
        if (confirmPasswordInput.value) {
            const confirmResult = validateConfirmPassword();
            if (confirmResult.isValid) {
                clearError(confirmPasswordInput, confirmPasswordError);
            } else {
                showError(confirmPasswordInput, confirmPasswordError, confirmResult.message);
            }
        }
    });
    
    // Confirm Password validation
    confirmPasswordInput.addEventListener('blur', function() {
        const result = validateConfirmPassword();
        if (result.isValid) {
            clearError(confirmPasswordInput, confirmPasswordError);
        } else {
            showError(confirmPasswordInput, confirmPasswordError, result.message);
        }
    });
    
    // Age validation
    ageInput.addEventListener('blur', function() {
        const result = validateAge();
        if (result.isValid) {
            clearError(ageInput, ageError);
        } else {
            showError(ageInput, ageError, result.message);
        }
    });
}

// Form submission handler
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent form submission
    
    // Validate all fields
    const nameResult = validateFullName();
    const emailResult = validateEmail();
    const passwordResult = validatePassword();
    const confirmPasswordResult = validateConfirmPassword();
    const ageResult = validateAge();
    
    // Collect all errors
    const errors = [];
    
    if (!nameResult.isValid) {
        errors.push("Full Name: " + nameResult.message);
        showError(fullNameInput, nameError, nameResult.message);
    } else {
        clearError(fullNameInput, nameError);
    }
    
    if (!emailResult.isValid) {
        errors.push("Email: " + emailResult.message);
        showError(emailInput, emailError, emailResult.message);
    } else {
        clearError(emailInput, emailError);
    }
    
    if (!passwordResult.isValid) {
        errors.push("Password: " + passwordResult.message);
        showError(passwordInput, passwordError, passwordResult.message);
    } else {
        clearError(passwordInput, passwordError);
    }
    
    if (!confirmPasswordResult.isValid) {
        errors.push("Confirm Password: " + confirmPasswordResult.message);
        showError(confirmPasswordInput, confirmPasswordError, confirmPasswordResult.message);
    } else {
        clearError(confirmPasswordInput, confirmPasswordError);
    }
    
    if (!ageResult.isValid) {
        errors.push("Age: " + ageResult.message);
        showError(ageInput, ageError, ageResult.message);
    } else {
        clearError(ageInput, ageError);
    }
    
    // Check if there are any errors
    if (errors.length > 0) {
        // Show alert with all errors
        alert("❌ Please fix the following errors:\n\n" + errors.join("\n"));
    } else {
        // All validations passed - show success message
        alert("✅ Registration Successful!\n\nAll inputs are valid.\n\nWelcome!");
        
        // Optional: Submit the form (uncomment in real application)
        // form.submit();
        
        // Reset form after success
        form.reset();
        
        // Clear all visual feedback
        const inputs = [fullNameInput, emailInput, passwordInput, confirmPasswordInput, ageInput];
        const errorElements = [nameError, emailError, passwordError, confirmPasswordError, ageError];
        
        inputs.forEach(input => {
            input.classList.remove('error', 'success');
        });
        
        errorElements.forEach(error => {
            error.textContent = '';
            error.style.display = 'none';
        });
    }
});

// Initialize real-time validation
setupRealTimeValidation();

// Welcome message
window.addEventListener('load', function() {
    alert("Welcome to User Registration\n\nPlease fill in all required fields.");
});