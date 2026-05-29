export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const validateSignUp = ({ fullName, email, password, confirmPassword, agreeTerms }) => {
    const newErrors = {};

    if (!fullName.trim()) {
        newErrors.fullName = 'Full name is required';
    } else if (fullName.trim().length < 2) {
        newErrors.fullName = 'Name must be at least 2 characters';
    } else if (/\d/.test(fullName)) {          // Check if any digit exists
        newErrors.fullName = 'Name must not contain numbers';
    }

    if (!email.trim()) {
        newErrors.email = 'Email is required';
    } else if (!validateEmail(email)) {
        newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
        newErrors.password = 'Password is required';
    } else if (password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters';
    }

    if (!confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!agreeTerms) {
        newErrors.agreeTerms = 'You must agree to the Terms & Conditions';
    }

    return { isValid: Object.keys(newErrors).length === 0, errors: newErrors };
};

export const validateSignIn = ({ email, password }) => {
    const newErrors = {};

    if (!email.trim()) {
        newErrors.email = 'Email is required';
    } else if (!validateEmail(email)) {
        newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
        newErrors.password = 'Password is required';
    } else if (password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters';
    }

    return { isValid: Object.keys(newErrors).length === 0, errors: newErrors };
};