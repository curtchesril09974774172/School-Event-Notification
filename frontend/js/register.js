// Register page functionality
import { register, saveToken } from './api';
const registerForm = document.getElementById('registerForm');
const errorMessage = document.getElementById('errorMessage');
const successMessage = document.getElementById('successMessage');
function clearMessages() {
    errorMessage.textContent = '';
    successMessage.textContent = '';
    errorMessage.style.display = 'none';
    successMessage.style.display = 'none';
}
function showError(message) {
    clearMessages();
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
}
function showSuccess(message) {
    clearMessages();
    successMessage.textContent = message;
    successMessage.style.display = 'block';
}
registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearMessages();
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    if (password.length < 6) {
        showError('Password must be at least 6 characters long.');
        return;
    }
    try {
        const response = await register(email, password, firstName, lastName);
        showSuccess('Registration successful! Redirecting to login...');
        saveToken(response.token, response.user);
        setTimeout(() => {
            window.location.href = '/events.html';
        }, 1000);
    }
    catch (error) {
        showError(error.message || 'Registration failed. Please try again.');
    }
});
